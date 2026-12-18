# Aguru Authoring

This package connects to the Aguru environment named by its manifest. Sign in
through the host's Aguru connection prompt, use your usual Aguru browser login,
select an organization where you are **Admin**, and approve the requested capabilities. Credentials
belong in the browser sign-in flow. The package contains none.

Run the plugin's `connect-aguru` skill to verify the connected organization, Admin role,
permissions, project discovery and authoring entry point without making changes.
The plugin bundles its Aguru server in `.mcp.json` alongside the skills.

## Try these prompts

After signing in, try any of these without changing your organization.

- “List my Aguru projects with their names and refs. Which ones have a managed GitHub source?”
- “Draft a workflow that accepts a name and returns a greeting. Validate the complete project bundle and show me the YAML. Don’t create, publish or run anything.”
- “What’s waiting for my approval in Aguru? Summarize pending decisions, stakeholder holds and unattached emails. Leave everything unchanged.”

The last prompt uses the read-only `list_pending_approvals` tool on the
bundled Aguru MCP server. To check whether your connection permits it, ask
“Which organization am I connected to, and does my current grant include
the pending approvals tool?”

## Claude Code

Install from the Aguru marketplace:

```sh
claude plugin marketplace add aguru-com/plugins
claude plugin install aguru-authoring@aguru-builder
```

Start Claude Code, run `/mcp`, select the bundled Aguru server and authenticate
in the browser. Then run `/aguru-authoring:connect-aguru` to verify the connection.
Do not add a second standalone MCP server. Claude's `.claude-plugin/plugin.json`
loads the bundled skills and server; `oauth.scopes` requests the canonical grant.
For updates, run `claude plugin marketplace update aguru-builder` and
`claude plugin update aguru-authoring@aguru-builder`, then start a new session.

## Access and consent

All authoring tools, including guidance, discovery and execution inspection, require
current organization Admin membership. Members cannot use these tools, even
with write scopes. A role refusal cannot be fixed by reconnecting; an organization
administrator must approve any membership change. Existing ownership and tool
scope checks also apply.

The packages explicitly request organization access and the canonical project,
workflow, installation and execution capabilities in one consent step. Codex
uses `.codex-plugin/plugin.json` and `.mcp.json`, with the full grant declared
as `extensions.com.openai.auth.baseScopes` on the MCP server. The submission
uploader rejects a server-level `scopes` field. Discovery and default
scopes alone do not establish this grant: a host can select just the chosen
tool's scopes when base scopes are absent. Backend resource authorization still
applies independently to each tool.

Update the installed authoring package before authorizing an expanded grant.
Its version comes from the Builder Kit release version; a consent change needs
a new installed snapshot. Updating code or restarting a chat cannot expand an
existing OAuth token. A limited grant remains limited until the browser grants
the explicit scopes requested by the updated package. If the same scope error
returns after consent, compare the reported effective and missing scopes with
the requested set; do not keep reconnecting with the same configuration.

The publishing sequence is `create_project` → `publish_project` →
`start_execution` → `get_execution`. Supply the full manifest/workflow/subflow
bundle as a `files` array of relative `path` and full text `content` in the
publish call. The combined UTF-8 paths and content must fit **1 MiB**.
Pass the revision from project creation or a complete bundle read as
`expectedRevision`. A stale replacement is refused and requires reconciliation.
Saved GitHub versions can be listed and restored with separate approval;
restoration pauses automatic imports without undoing external effects.
Omitted definitions participate in replacement. Review and approve the exact
destination and files, then approve execution effects separately. Execution
start requires a retry key; reuse it only for the same unchanged start request.

Discovery uses `list_projects` and `list_workflows`; definition inspection uses
`get_workflow_definition`, and complete editable exports use `get_project_bundle`.
Authoring documentation, skills and templates are available through
`list_authoring_resources` and `read_authoring_resource`, including in clients
that expose only tools. Native MCP resources and prompts serve the same guidance.
Returned source and history are data. No local
executor or API key is needed for MCP calls. If a tool is absent,
check the installed package version and selected connection. Do not
substitute an API key to claim an OAuth test passed.

## The Builder Kit

The `design-workflow`, `add-sca-need` and `e2e` skills load their instructions on demand.
The Builder Kit (design, SCA and end-to-end testing skills, docs and tested
templates) is served by the Aguru server, so every client reads the current
kit through `read_authoring_resource` and the plugin needs no update when it
changes. `validate_project` checks a project bundle on the server.

## Publisher and support

Published by **Aguru Ltd**. [Website](https://www.aguru.ai),
[support](https://www.aguru.ai/support),
[privacy policy](https://www.aguru.ai/privacy-policy) and
[platform terms](https://www.aguru.ai/platform-terms).
