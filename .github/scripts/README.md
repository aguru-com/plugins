# Plugin releases

The public checkout is the release source. Codex ZIPs contain only the generated
production submission tree, with fixed archive metadata so retries compare bytes
rather than checkout timestamps. The shared Builder Kit owns package generation.

A release is published only after main's validation succeeds. Its tag targets the
tested commit. Drafts can recover from partial uploads; published assets are
verified and never overwritten. A changed package needs a new shared version.
The built-in GitHub token needs Contents write only in the release job.
