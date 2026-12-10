# Aguru Authoring

Build, deploy, and run Aguru workflows through Aguru's MCP connection. Both
packages use browser OAuth and require an Aguru account with Admin membership in
the organization you connect.

## Claude Code

```sh
claude plugin marketplace add aguru-com/plugins
claude plugin install aguru-authoring@aguru-builder
```

Run `/mcp` to connect Aguru in your browser, then run
`/aguru-authoring:setup-aguru` to verify access. See the [Claude Code package and
connection guide](plugins/aguru-authoring/README.md).

## Codex

Download `aguru-authoring-codex.zip` from the
[latest release](https://github.com/aguru-com/plugins/releases/latest) and import
it into the Codex app. Connect Aguru in your browser, then run the plugin's setup
skill to verify access. The release includes a SHA-256 checksum. See the
[Codex package](plugins/aguru-authoring-codex).
