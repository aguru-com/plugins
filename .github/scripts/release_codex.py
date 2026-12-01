"""Package the reviewed Codex tree and publish it without replacing released bytes."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import tempfile
import zipfile

PACKAGE = Path('plugins/aguru-authoring-codex')
ARCHIVE = 'aguru-authoring-codex.zip'
CHECKSUM = ARCHIVE + '.sha256'
ROOTS = {'.codex-plugin', '.mcp.json', 'skills', 'assets', 'LICENSE', 'README.md'}
REPOSITORY = 'aguru-com/plugins'


def run(*args, cwd=None):
    return subprocess.run(args, cwd=cwd, check=True, text=True, capture_output=True).stdout.strip()


def gh(*args):
    return run('gh', *args)


def version_parts(version):
    if not isinstance(version, str) or not re.fullmatch(r'(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)', version):
        raise ValueError('Expected a stable semantic version')
    return tuple(map(int, version.split('.')))


def package(root, output):
    source = root / PACKAGE
    for parent in (root / 'plugins', source):
        if parent.is_symlink():
            raise ValueError('Package parents must not be symlinks')
    if {entry.name for entry in source.iterdir()} != ROOTS:
        raise ValueError('Codex package has missing or unexpected top-level files')
    files = []
    for directory, folders, names in os.walk(source, followlinks=False):
        for name in folders + names:
            entry = Path(directory) / name
            mode = entry.lstat().st_mode
            if stat.S_ISREG(mode):
                files.append(entry)
            elif not stat.S_ISDIR(mode):
                raise ValueError('Only regular files and directories may be packaged')
    manifest = json.loads((source / '.codex-plugin/plugin.json').read_text())
    version = manifest['version']
    version_parts(version)
    for relative in ('.claude-plugin/plugin.json', '.codex-plugin/plugin.json',
                     'plugins/aguru-authoring/.claude-plugin/plugin.json'):
        if json.loads((root / relative).read_text())['version'] != version:
            raise ValueError('Plugin versions disagree')
    for field in ('mcpServers', 'skills'):
        if manifest[field] != {'mcpServers': './.mcp.json', 'skills': './skills/'}[field]:
            raise ValueError('Unexpected Codex entry point')
    if not any(file.relative_to(source).as_posix().startswith('skills/') for file in files):
        raise ValueError('Codex skills are empty')
    output.mkdir(parents=True, exist_ok=True)
    archive = output / ARCHIVE
    # Stored entries and fixed metadata give identical bytes across runners and reruns.
    with zipfile.ZipFile(archive, 'w', compression=zipfile.ZIP_STORED) as bundle:
        for file in sorted(files):
            entry = zipfile.ZipInfo(file.relative_to(source).as_posix(), (1980, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = (stat.S_IFREG | 0o644) << 16
            bundle.writestr(entry, file.read_bytes())
    digest = hashlib.sha256(archive.read_bytes()).hexdigest()
    (output / CHECKSUM).write_text(f'{digest}  {ARCHIVE}\n')
    return version


def verify_assets(tag, output, names=(ARCHIVE, CHECKSUM)):
    with tempfile.TemporaryDirectory() as download:
        patterns = [argument for name in names for argument in ('--pattern', name)]
        gh('release', 'download', tag, '--repo', REPOSITORY, '--dir', download, *patterns)
        for name in names:
            if (Path(download) / name).read_bytes() != (output / name).read_bytes():
                raise ValueError(f'Release {tag} has different {name}; bump the version')


def verify_tag(root, tag, commit):
    lookup = subprocess.run(['git', 'ls-remote', '--exit-code', '--tags', 'origin',
                             f'refs/tags/{tag}'], cwd=root, text=True, capture_output=True)
    if lookup.returncode == 2:
        return
    lookup.check_returncode()
    run('git', 'fetch', '--no-tags', 'origin', f'refs/tags/{tag}', cwd=root)
    if run('git', 'rev-parse', 'FETCH_HEAD^{commit}', cwd=root) != commit:
        raise ValueError(f'Tag {tag} points at another commit')


def publish(root, output, version):
    tag = 'v' + version
    pages = json.loads(gh('api', '--paginate', '--slurp',
                          f'repos/{REPOSITORY}/releases?per_page=100'))
    releases = [release for page in pages for release in page]
    existing = next((release for release in releases if release['tag_name'] == tag), None)
    if existing and not existing['draft']:
        verify_assets(tag, output)
        print(f'{tag} already published with identical assets')
        return
    for release in releases:
        if not release['draft'] and re.fullmatch(r'v\d+\.\d+\.\d+', release['tag_name']):
            if version_parts(release['tag_name'][1:]) >= version_parts(version):
                raise ValueError('Refusing to publish an older version as latest')
    commit = run('git', 'rev-parse', 'HEAD', cwd=root)
    verify_tag(root, tag, commit)
    if existing and existing['target_commitish'] != commit:
        raise ValueError('Draft release belongs to another commit')
    if not existing:
        gh('release', 'create', tag, '--repo', REPOSITORY, '--target', commit,
           '--title', f'Aguru plugins {version}', '--draft', '--notes',
           'Import aguru-authoring-codex.zip in Codex. Verify the download with its SHA-256 file. '
           'Claude Code users install from the aguru-com/plugins marketplace. '
           f'Built from reviewed commit {commit}.')
    # Retry partial uploads by adding only missing assets, never replacing bytes.
    present = {asset['name'] for asset in existing.get('assets', [])} if existing else set()
    retained = [name for name in (ARCHIVE, CHECKSUM) if name in present]
    if retained:
        verify_assets(tag, output, retained)
    missing = [str(output / name) for name in (ARCHIVE, CHECKSUM) if name not in present]
    if missing:
        gh('release', 'upload', tag, *missing, '--repo', REPOSITORY)
    verify_assets(tag, output)
    gh('release', 'edit', tag, '--repo', REPOSITORY, '--draft=false', '--latest')
    print(f'Published {tag}')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('mode', choices=('check', 'publish'))
    args = parser.parse_args()
    root = Path.cwd()
    if not (root / PACKAGE).exists():
        print('Codex package is not synced yet; no release to publish')
        return
    with tempfile.TemporaryDirectory() as temporary:
        output = Path(temporary)
        version = package(root, output)
        if args.mode == 'publish':
            publish(root, output, version)
        else:
            print(f'Codex {version}: ZIP and checksum validated')


if __name__ == '__main__':
    main()
