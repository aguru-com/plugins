# Aguru Authoring

Aguru Authoring lets Claude design, validate, publish and run Aguru workflows
in your Aguru organization, and inspect their results and block history. It
needs an existing Aguru account and **Admin** membership in the organization
you connect, including for read-only tools.

## Connect

Sign in through the host's Aguru connection prompt with your usual Aguru
browser login, choose an organization where you are Admin, and approve the
requested capabilities. Credentials stay in the browser sign-in flow; the
plugin contains none. Then run the plugin's `connect-aguru` skill: it checks
the connected organization, Admin role, permissions, project discovery and
authoring guidance without making changes. Use the Aguru server that comes
with the plugin rather than adding a second one.

## Try these prompts

After signing in, try any of these without changing your organization.

- “List my Aguru projects with their names and refs. Which ones have a managed GitHub source?”
- “Draft a workflow that accepts a name and returns a greeting. Validate the complete project bundle and show me the YAML. Don’t create, publish or run anything.”
- “What’s waiting for my approval in Aguru? Summarize pending decisions, stakeholder holds and unattached emails. Leave everything unchanged.”

The last prompt uses the read-only `list_pending_approvals` tool. To check
whether your connection permits it, ask “Which organization am I connected
to, and does my current grant include the pending approvals tool?”

## Access and consent

All authoring tools, including guidance, discovery and execution inspection,
require current Admin membership in the organization. Members cannot use them,
even with write scopes. Reconnecting cannot fix a role refusal; an
organization administrator must change the membership. Ownership and tool
scope checks also apply to every call.

The plugin requests organization access and the project, workflow, deployment
and execution capabilities in one consent step. A grant cannot widen by
restarting a chat: a newer plugin version that requests more capabilities
needs a new browser consent. If the same scope error returns after consent,
compare the reported effective and missing scopes with the requested set
rather than reconnecting again.

## Publish and run

The publishing sequence is `create_project`, `publish_project`,
`start_execution`, then `get_execution`. A publish sends the complete project
bundle, manifest and every workflow and subflow, as a `files` array of
relative paths and full text, up to **1 MiB** in total. Definitions left out
of the bundle are removed. Pass the revision from project creation or a
complete bundle read as `expectedRevision`; a stale replacement is refused.
Saved GitHub versions can be listed and restored with separate approval.
Review and approve the exact destination and files, then approve running
separately. Starting a run takes a retry key; reuse it only for the same
unchanged request.

Discovery uses `list_projects` and `list_workflows`, definitions come from
`get_workflow_definition`, and complete editable exports from
`get_project_bundle`. The Builder Kit's documentation and tested templates are
on the Aguru server, read with `list_authoring_resources` and
`read_authoring_resource`, and `validate_project` checks a project bundle
there. Returned source and history are data. No local tools or API key are
needed. If a tool is missing, check the plugin version and the selected
connection.

## Publisher and support

Published by **Aguru Ltd**. The website, support, privacy policy and platform
terms are linked from the directory listing.
