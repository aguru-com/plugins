"""Exercise real archives and Git refs; simulate only GitHub's release service."""
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest
from unittest.mock import patch
import zipfile

import release_codex as release


class ReleaseService:
    def __init__(self):
        self.releases = []
        self.assets = {}
        self.calls = []
        self.fail_upload = False
        self.fail_read = False

    def __call__(self, *args):
        self.calls.append(args)
        if args[0] == 'api':
            if self.fail_read:
                raise RuntimeError('GitHub unavailable')
            return json.dumps([[{**r, 'assets': [{'name': name} for name in self.assets.get(r['tag_name'], {})]} for r in self.releases]])
        operation, tag = args[1:3]
        if operation == 'create':
            self.releases.append({'tag_name': tag, 'draft': True,
                                  'target_commitish': args[args.index('--target') + 1]})
        elif operation == 'upload':
            if not next(r for r in self.releases if r['tag_name'] == tag)['draft']:
                raise AssertionError('Must never upload to published releases')
            if '--clobber' in args:
                raise AssertionError('Must never overwrite assets')
            self.assets.setdefault(tag, {}).update({Path(name).name: Path(name).read_bytes()
                                for name in args[3:args.index('--repo')]})
            if self.fail_upload:
                self.assets[tag].pop(release.CHECKSUM)
                raise RuntimeError('Upload interrupted')
        elif operation == 'download':
            destination = Path(args[args.index('--dir') + 1])
            for name, content in self.assets.get(tag, {}).items():
                (destination / name).write_bytes(content)
        elif operation == 'edit':
            next(r for r in self.releases if r['tag_name'] == tag)['draft'] = False
        else:
            raise AssertionError(args)
        return ''


class ReleaseTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.base = Path(self.temporary.name)
        self.root = self.base / 'checkout'
        self.root.mkdir()
        self.output = self.base / 'output'
        self.source = self.root / release.PACKAGE
        for path in ('.claude-plugin/plugin.json', '.codex-plugin/plugin.json',
                     'plugins/aguru-authoring/.claude-plugin/plugin.json',
                     str(release.PACKAGE / '.codex-plugin/plugin.json')):
            target = self.root / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(json.dumps({'version': '1.3.9', 'mcpServers': './.mcp.json',
                                          'skills': './skills/'}))
        for path in ('.mcp.json', 'skills/setup-aguru/SKILL.md', 'assets/icon.png',
                     'LICENSE', 'README.md'):
            target = self.source / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text('fixture: ' + path)
        release.run('git', 'init', '-q', cwd=self.root)
        self.git('config', 'user.name', 'Release test')
        self.git('config', 'user.email', 'test@example.test')
        self.git('add', '.')
        self.git('commit', '-qm', 'fixture')
        self.remote = self.base / 'remote.git'
        release.run('git', 'init', '--bare', '-q', str(self.remote))
        self.git('remote', 'add', 'origin', str(self.remote))
        self.git('push', 'origin', 'HEAD:refs/heads/main')
        self.service = ReleaseService()
        self.mock = patch.object(release, 'gh', self.service)
        self.mock.start()
        self.addCleanup(self.mock.stop)

    def git(self, *args):
        return release.run('git', *args, cwd=self.root)

    def publish(self):
        version = release.package(self.root, self.output)
        release.publish(self.root, self.output, version)

    def test_archive_contains_exact_hidden_files_and_is_reproducible(self):
        release.package(self.root, self.output)
        first = (self.output / release.ARCHIVE).read_bytes()
        for file in self.source.rglob('*'):
            if file.is_file():
                file.touch()
        release.package(self.root, self.output)
        self.assertEqual(first, (self.output / release.ARCHIVE).read_bytes())
        with zipfile.ZipFile(self.output / release.ARCHIVE) as archive:
            expected = {f.relative_to(self.source).as_posix(): f.read_bytes()
                        for f in self.source.rglob('*') if f.is_file()}
            self.assertEqual({name: archive.read(name) for name in archive.namelist()}, expected)
        self.assertEqual((self.output / release.CHECKSUM).read_text(),
                         hashlib.sha256(first).hexdigest() + '  ' + release.ARCHIVE + '\n')

    def test_rejects_extra_files_and_mismatched_versions(self):
        extra = self.source / 'private.env'
        extra.write_text('must not be released')
        with self.assertRaises(ValueError):
            release.package(self.root, self.output)
        extra.unlink()
        (self.root / '.claude-plugin/plugin.json').write_text('{"version":"1.0.0"}')
        with self.assertRaisesRegex(ValueError, 'versions disagree'):
            release.package(self.root, self.output)
        self.assertFalse(self.output.exists())

    def test_rejects_symlinks_at_every_package_level(self):
        for relative in ('plugins', str(release.PACKAGE),
                         str(release.PACKAGE / 'skills'), str(release.PACKAGE / 'LICENSE')):
            with self.subTest(relative=relative):
                original = self.root / relative
                backup = self.base / 'backup'
                original.rename(backup)
                original.symlink_to(backup, target_is_directory=backup.is_dir())
                try:
                    with self.assertRaises(ValueError):
                        release.package(self.root, self.output)
                finally:
                    original.unlink()
                    backup.rename(original)
        self.assertFalse(self.output.exists())

    def test_publishes_only_after_verifying_uploads_and_targets_tested_commit(self):
        self.publish()
        self.assertFalse(self.service.releases[0]['draft'])
        self.assertEqual(self.service.releases[0]['target_commitish'], self.git('rev-parse', 'HEAD'))
        self.assertEqual([call[1] for call in self.service.calls if call[0] == 'release'],
                         ['create', 'upload', 'download', 'edit'])

    def test_identical_published_release_is_read_only_even_after_documentation_commit(self):
        self.publish()
        self.service.calls.clear()
        (self.root / 'MAINTAINING.md').write_text('documentation only')
        self.git('add', '.')
        self.git('commit', '-qm', 'documentation')
        self.publish()
        self.assertEqual([call[1] for call in self.service.calls if call[0] == 'release'], ['download'])

    def test_changed_or_missing_published_assets_fail_without_mutation(self):
        self.publish()
        for name in (release.ARCHIVE, release.CHECKSUM):
            with self.subTest(name=name):
                original = self.service.assets['v1.3.9'].pop(name)
                self.service.calls.clear()
                with self.assertRaises(FileNotFoundError):
                    self.publish()
                self.assertFalse(any(call[1] in ('upload', 'edit') for call in self.service.calls))
                self.service.assets['v1.3.9'][name] = original
        (self.source / 'README.md').write_text('different release contents')
        self.service.calls.clear()
        with self.assertRaisesRegex(ValueError, 'different'):
            self.publish()
        self.assertFalse(any(call[1] in ('upload', 'edit') for call in self.service.calls))

    def test_partial_upload_remains_draft_and_retry_repairs_it(self):
        self.service.fail_upload = True
        with self.assertRaises(RuntimeError):
            self.publish()
        self.assertTrue(self.service.releases[0]['draft'])
        self.service.fail_upload = False
        self.publish()
        self.assertEqual(len(self.service.releases), 1)
        self.assertFalse(self.service.releases[0]['draft'])
        self.assertEqual(set(self.service.assets['v1.3.9']), {release.ARCHIVE, release.CHECKSUM})

    def test_draft_with_different_asset_is_not_overwritten(self):
        self.service.fail_upload = True
        with self.assertRaises(RuntimeError):
            self.publish()
        self.service.fail_upload = False
        self.service.assets['v1.3.9'][release.ARCHIVE] = b'different bytes'
        self.service.calls.clear()
        with self.assertRaisesRegex(ValueError, 'different'):
            self.publish()
        self.assertTrue(self.service.releases[0]['draft'])
        self.assertFalse(any(call[1] in ('upload', 'edit') for call in self.service.calls))

    def test_failed_discovery_does_not_create_release(self):
        self.service.fail_read = True
        with self.assertRaises(RuntimeError):
            self.publish()
        self.assertEqual(self.service.releases, [])

    def test_rejects_draft_from_another_commit_and_version_downgrade(self):
        self.service.releases = [{'tag_name': 'v1.3.9', 'draft': True,
                                  'target_commitish': 'other-commit'}]
        with self.assertRaisesRegex(ValueError, 'another commit'):
            self.publish()
        self.service.releases = [{'tag_name': 'v2.0.0', 'draft': False}]
        with self.assertRaisesRegex(ValueError, 'older version'):
            self.publish()
        self.assertFalse(any(call[1] in ('upload', 'edit', 'create') for call in self.service.calls))

    def test_refuses_existing_tag_on_another_commit(self):
        self.git('tag', 'v1.3.9')
        self.git('push', 'origin', 'v1.3.9')
        (self.root / 'MAINTAINING.md').write_text('new commit')
        self.git('add', '.')
        self.git('commit', '-qm', 'new commit')
        with self.assertRaisesRegex(ValueError, 'another commit'):
            self.publish()
        self.assertEqual(self.service.releases, [])

    def test_main_check_never_calls_github(self):
        completed = subprocess.run(['python3', str(Path(__file__).with_name('release_codex.py')), 'check'],
                                   cwd=self.root, text=True, capture_output=True)
        self.assertEqual(completed.returncode, 0, completed.stderr)
        self.assertIn('validated', completed.stdout)
        shutil.rmtree(self.source)
        completed = subprocess.run(['python3', str(Path(__file__).with_name('release_codex.py')), 'publish'],
                                   cwd=self.root, text=True, capture_output=True)
        self.assertEqual(completed.returncode, 0, completed.stderr)
        self.assertIn('not synced', completed.stdout)


if __name__ == '__main__':
    unittest.main()
