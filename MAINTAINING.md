# Maintain the marketplace

This repository distributes two generated plugins under the stable `aguru-builder`
marketplace name. **Aguru Workflow Builder** stays at the root for Claude Code and
Codex; **Aguru Authoring** is the Claude Code MCP/OAuth package in
`plugins/aguru-authoring`. Submit that nested folder to Anthropic's directory.
The Codex submission package is generated into `plugins/aguru-authoring-codex`.
The publisher is Aguru Ltd.

## Release source

The Aguru Builder Kit generates both plugins, their skills and the marketplace
catalogs. Its package version is the only release version. Change content in the
source repository, bump the kit version, and rebuild; do not edit generated skills
or manifests here. Generated docs and templates follow the same source as the
platform and MCP resource catalog.

After successful source `main` CI, `Sync public plugins` opens or refreshes
`automation/builder-kit` here. It needs the source repository's dedicated
`PLUGINS_PUBLISH_TOKEN`, restricted to this repository with Contents and Pull
requests read/write. It preserves repository policy files and other plugin folders,
removes obsolete generated files, and refuses changed output with an unchanged
or older version. Missing credentials or invalid builds fail the workflow.

Review the generated PR, confirm advertised MCP features are deployed, and merge
to release the repository version. After both validation jobs pass on main, the
release job creates `v<version>` at that tested commit and publishes
`aguru-authoring-codex.zip` plus its SHA-256 checksum. This uses the repository's
built-in GitHub token, with Contents write scoped to the release job. No extra
PAT or private source checkout is required. That does not publish npm, deploy Aguru, alter
Clerk, or submit a directory listing. Anthropic's tracked branch is updated only
when the PR merges and remains subject to its validation and review.

## Validate a release

1. Build and test the Builder Kit in its source checkout. The pinned Claude Code
   runtime validates and installs the package with isolated settings in CI.
2. Validate this marketplace with `claude plugin validate --strict .` and the
   authoring plugin with `claude plugin validate --strict ./plugins/aguru-authoring`.
3. Test installation from a separate configuration. Verify the authoring plugin
   exposes the bundled Aguru MCP connection and four skills, with publisher
   Aguru Ltd and the kit release version.
4. For authentication or capability changes, test fresh browser OAuth in Claude
   Code, verify the organization and full grant, and run approved acceptance cases.
   The packaging test does not authenticate or execute workflows.
5. The release job packages the reviewed Codex folder, preserving hidden manifests
   at the ZIP root. It verifies uploaded assets before publishing. Anthropic
   directory submissions read the GitHub folder, not the Codex ZIP.

Retries repair incomplete draft uploads. An existing published version is a no-op
only when both assets match; differing contents require a new Builder Kit version.
Tags and published assets are never replaced. A failed read or upload stops the
job. Rerun the failed release job to retry the same tested commit. Until the first
Codex package is synced, validation tests run but release publication is skipped.

Download the current Codex package from
[the latest release](https://github.com/aguru-com/plugins/releases/latest).

For manual recovery, clone this repository on a new branch and run the source
checkout's `sync-plugin-marketplace.ts` against the generated `aguru-plugin` tree
and this checkout. Use the same validation and PR review before merging.
