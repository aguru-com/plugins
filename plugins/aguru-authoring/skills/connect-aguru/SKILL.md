---
name: connect-aguru
description: Connect Aguru Authoring and verify the organization, permissions and authoring guidance. Use after adding the plugin, or when the Aguru tools are missing or refused.
---

Use the Aguru server bundled with this plugin. Follow the user's chosen environment;
do not substitute another connection. An existing Aguru account and current Admin
membership in the chosen organization are required, including for read-only tools.

1. Call `get_connection_context`. If authentication is required, use the host's
   connection prompt and let the user sign in, select their organization and approve
   access in the browser. Never request pasted credentials or change Clerk settings.
   If the tools or connection prompt are unavailable, report that and stop.
2. Report the returned organization, resource URL, role and effective permissions.
   Confirm these match the user's intended destination before proceeding. An Admin
   refusal needs an organization administrator; reconnecting cannot change the role.
   On another authentication failure, report its diagnostics and stop rather than
   repeatedly reconnecting or using API-key credentials.
3. Call `list_projects` and report the visible projects; an empty list is valid.
   Follow continuation cursors when needed. Check that the authoring guidance is
   reachable: find the authoring start page with `list_authoring_resources`, read
   it with `read_authoring_resource` and report whether it loaded. For a paged document, retrieve all `page.text`
   fragments using `page.nextCursor` and parse the concatenated JSON.

Summarize what was verified and any missing permissions or guidance. Connecting creates
nothing on the platform, and publishes and executes nothing. Offer the relevant authoring, publish or execution
workflow next; connecting does not authorize those effects. Respect explicit user
instructions about scope and reuse authorization only when it covers the next task.
