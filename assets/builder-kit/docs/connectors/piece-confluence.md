# Confluence

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-confluence'
```

Categories: CONTENT_AND_FILES. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> Please refer to this guide to get your api credentials: https://support.atlassian.com/atlassian-account/docs/manage-api-tokens-for-your-atlassian-account

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `username` | string | yes |  | Account Email. Account email for basic auth. |
| `password` | string | yes |  | API token. API token for basic auth. |
| `confluenceDomain` | string | yes |  | Confluence Domain. Example value - https://your-domain.atlassian.net (without trailing slash) |

## Actions

### `getPageContent`

**Get Page Content.** Fetches a single Confluence page (title and storage-format body) by its page ID; when "include descendants" is enabled it additionally walks the page tree and returns child pages recursively up to a configurable max depth. Use to read the full content of a known page, optionally including its sub-pages. Requires the numeric page ID (from the page URL); read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Get this from the page URL of your Confluence Cloud. |
| `includeDescendants` | boolean | no | `false` | Include Descendants ?. If checked, will fetch all child pages recursively. |
| `dynamic` | object | yes |  | Dynamic Properties. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `authorId`: Author ID
- `parentType`: Parent Type
- `parentId`: Parent ID
- `createdAt`: Created At (datetime)
- `ownerId`: Owner ID
- `lastOwnerId`: Last Owner ID
- `position`: Position (number)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `spaceId`: Space ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `status`: Status
- `title`: Title
- `id`: ID
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)
- `children`: Children
- `children[].authorId`: Author ID
- `children[].parentType`: Parent Type
- `children[].parentId`: Parent ID
- `children[].ownerId`: Owner ID
- `children[].createdAt`: Created At (datetime)
- `children[].lastOwnerId`: Last Owner ID
- `children[].position`: Position (number)
- `children[].version`: Version
- `children[].version.number`: Number (number)
- `children[].version.message`: Message
- `children[].version.minorEdit`: Minor Edit (boolean)
- `children[].version.authorId`: Author ID
- `children[].version.createdAt`: Created At (datetime)
- `children[].spaceId`: Space ID
- `children[].body`: Body
- `children[].body.storage`: Storage
- `children[].body.storage.representation`: Representation
- `children[].body.storage.value`: Value
- `children[].status`: Status
- `children[].title`: Title
- `children[].id`: ID
- `children[]._links`: Links
- `children[]._links.editui`: Edit UI Path
- `children[]._links.webui`: Web UI Path
- `children[]._links.edituiv2`: Edit UI Path (v2)
- `children[]._links.tinyui`: Short Link Path
- `children[]._links.base`: Site Base URL (url)
- `children[].children`: Children

### `get-page-by-url`

**Get Page by URL.** Fetches a single Confluence page when you have its web URL rather than its numeric ID, parsing the page ID out of the URL automatically. Use instead of Get Page Content when the agent only has a copy-pasted page link. The body representation (storage, view, atlas doc, or none) is selectable. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | string | yes |  | Page URL. Paste any Confluence page URL, e.g. https://your-domain.atlassian.net/wiki/spaces/DOCS/pages/12345/My+Page. |
| `bodyFormat` | string | yes | `"storage"` | Body Format. One of `"storage"`, `"view"`, `"atlas_doc_format"`, `""`. |

Output fields:

- `authorId`: Author ID
- `parentType`: Parent Type
- `parentId`: Parent ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `lastOwnerId`: Last Owner ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `position`: Position (number)
- `id`: ID
- `spaceId`: Space ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `body.atlas_doc_format`: Atlas Document Format
- `body.atlas_doc_format.representation`: Representation
- `body.atlas_doc_format.value`: Value
- `body.view`: View
- `body.view.representation`: Representation
- `body.view.value`: Value
- `status`: Status
- `title`: Title
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `find-page-by-title`

**Find Page by Title.** Looks up Confluence pages by exact title, optionally restricted to one space, returning matches plus a found flag and count. Use to resolve a page title to its ID before reading or updating it. Match is exact (not fuzzy); for keyword or broader queries use Search Content (CQL) instead. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | no |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. Exact title to match. |

Output fields:

- `found`: Found (boolean)
- `count`: Count (number)
- `results`: Results
- `results[].authorId`: Author ID
- `results[].parentType`: Parent Type
- `results[].parentId`: Parent ID
- `results[].ownerId`: Owner ID
- `results[].createdAt`: Created At (datetime)
- `results[].lastOwnerId`: Last Owner ID
- `results[].position`: Position (number)
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].spaceId`: Space ID
- `results[].body`: Body
- `results[].status`: Status
- `results[].title`: Title
- `results[].id`: ID
- `results[]._links`: Links
- `results[]._links.editui`: Edit UI Path
- `results[]._links.webui`: Web UI Path
- `results[]._links.edituiv2`: Edit UI Path (v2)
- `results[]._links.tinyui`: Short Link Path

### `search-pages`

**Search Content (CQL).** Searches Confluence content using a CQL (Confluence Query Language) expression, paginating until the max-results cap is reached. Use for flexible, multi-criteria or keyword search across pages/blogposts/comments (by type, space, title, label, date, text); use Find Page by Title for exact-title lookups instead. Requires a valid CQL string. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cql` | string | yes | `"type = \"page\" ORDER BY lastmodified DESC"` | CQL. Confluence Query Language expression. See https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/. |
| `maxResults` | number | yes | `25` | Max Results. |
| `expand` | string | no |  | Expand. Comma-separated list of properties to expand (e.g. `body.storage,version,space,history`). |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].type`: Type
- `results[].ari`: ARI
- `results[].base64EncodedAri`: Base64 Encoded Ari
- `results[].status`: Status
- `results[].title`: Title
- `results[].version`: Version
- `results[].version.by`: By
- `results[].version.by.type`: Type
- `results[].version.by.accountId`: Account ID
- `results[].version.by.accountType`: Account Type
- `results[].version.by.email`: Email (email)
- `results[].version.by.publicName`: Public Name
- `results[].version.by.profilePicture`: Profile Picture
- `results[].version.by.profilePicture.path`: Path
- `results[].version.by.profilePicture.width`: Width (number)
- `results[].version.by.profilePicture.height`: Height (number)
- `results[].version.by.profilePicture.isDefault`: Is Default (boolean)
- `results[].version.by.displayName`: Display Name
- `results[].version.by.isExternalCollaborator`: Is External Collaborator (boolean)
- `results[].version.by.isGuest`: Is Guest (boolean)
- `results[].version.by.locale`: Locale
- `results[].version.by.accountStatus`: Account Status
- `results[].version.by._links`: Links
- `results[].version.by._links.self`: API URL
- `results[].version.when`: When (datetime)
- `results[].version.friendlyWhen`: Friendly When
- `results[].version.message`: Message
- `results[].version.number`: Number (number)
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.confRev`: Conf Rev
- `results[].version.contentTypeModified`: Content Type Modified (boolean)
- `results[].version._links`: Links
- `results[].version._links.self`: API URL
- `results[].macroRenderedOutput`: Macro Rendered Output
- `results[].extensions`: Extensions
- `results[].extensions.position`: Position (number)
- `results[].extensions.mediaType`: Media Type
- `results[].extensions.fileSize`: File Size (number)
- `results[].extensions.comment`: Comment
- `results[].extensions.mediaTypeDescription`: Media Type Description
- `results[].extensions.fileId`: File ID
- `results[].extensions.collectionName`: Collection Name
- `results[]._links`: Links
- `results[]._links.self`: API URL
- `results[]._links.tinyui`: Short Link Path
- `results[]._links.editui`: Edit UI Path
- `results[]._links.webui`: Web UI Path
- `results[]._links.edituiv2`: Edit UI Path (v2)
- `results[]._links.download`: Download Path
- `results[].space`: Space
- `results[].space.id`: ID (number)
- `results[].space.ari`: ARI
- `results[].space.key`: Key
- `results[].space.alias`: Alias
- `results[].space.name`: Name
- `results[].space.type`: Type
- `results[].space.status`: Status
- `results[].space._links`: Links
- `results[].space._links.webui`: Web UI Path
- `results[].space._links.self`: API URL
- `results[].history`: History
- `results[].history.latest`: Latest (boolean)
- `results[].history.createdBy`: Created By
- `results[].history.createdBy.type`: Type
- `results[].history.createdBy.accountId`: Account ID
- `results[].history.createdBy.accountType`: Account Type
- `results[].history.createdBy.email`: Email (email)
- `results[].history.createdBy.publicName`: Public Name
- `results[].history.createdBy.profilePicture`: Profile Picture
- `results[].history.createdBy.profilePicture.path`: Path
- `results[].history.createdBy.profilePicture.width`: Width (number)
- `results[].history.createdBy.profilePicture.height`: Height (number)
- `results[].history.createdBy.profilePicture.isDefault`: Is Default (boolean)
- `results[].history.createdBy.displayName`: Display Name
- `results[].history.createdBy.isExternalCollaborator`: Is External Collaborator (boolean)
- `results[].history.createdBy.isGuest`: Is Guest (boolean)
- `results[].history.createdBy.locale`: Locale
- `results[].history.createdBy.accountStatus`: Account Status
- `results[].history.createdBy._links`: Links
- `results[].history.createdBy._links.self`: API URL
- `results[].history.createdDate`: Created Date (datetime)
- `results[].history._links`: Links
- `results[].history._links.self`: API URL
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.value`: Value
- `results[].body.storage.representation`: Representation
- `results[].body.storage.embeddedContent`: Embedded Content
- `results[].metadata`: Metadata
- `results[].metadata.mediaType`: Media Type
- `results[].childTypes`: Child Types
- `results[].restrictions`: Restrictions
- `count`: Count (number)

### `create-page`

**Create Page.** Creates a new Confluence page in the given space with a title and body, optionally nested under a parent page, and either published (current) or saved as a draft. The body is interpreted in the chosen format (storage XHTML, wiki markup, or atlas doc format). Use to author a brand-new page. Not idempotent: each call creates another page even with identical input. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `parentId` | string | no |  | Parent Page. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. |
| `bodyFormat` | string | yes | `"storage"` | Body Format. One of `"storage"`, `"wiki"`, `"atlas_doc_format"`. |
| `body` | string | no |  | Body. Page content in the selected format. |
| `status` | string | yes | `"current"` | Status. One of `"current"`, `"draft"`. |

Output fields:

- `authorId`: Author ID
- `parentType`: Parent Type
- `parentId`: Parent ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `lastOwnerId`: Last Owner ID
- `position`: Position (number)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `spaceId`: Space ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `status`: Status
- `title`: Title
- `id`: ID
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `create-page-from-template`

**Create Page from Template.** Creates a new Confluence page by fetching a template, substituting its declared variables with the provided values, and posting the rendered content as a page (published or draft) in the given space. Use when a page should follow a predefined template rather than free-form body. Requires the template ID and matching variable names. Not idempotent: each call creates another page. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `templateId` | string | yes |  | Template. A value the product loads from the provider, such as an id; write the value itself. |
| `folderId` | string | no |  | Parent Folder. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. |
| `status` | string | yes | `"draft"` | Status. One of `"current"`, `"draft"`. |
| `templateVariables` | object | no |  | Template Variables. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `authorId`: Author ID
- `parentType`: Parent Type
- `parentId`: Parent ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `lastOwnerId`: Last Owner ID
- `position`: Position (number)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `spaceId`: Space ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `status`: Status
- `title`: Title
- `id`: ID
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `update-page`

**Update Page.** Updates an existing Confluence page identified by page ID, changing its title, body, and/or status; blank title or body fields keep the current values. Reads the current version first and bumps the version number on save. Use to edit a known page. Not strictly idempotent: each call increments the page version even when content is unchanged. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `pageId` | string | yes |  | Page. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | no |  | Title. Leave blank to keep the current title. |
| `bodyFormat` | string | yes | `"storage"` | Body Format. One of `"storage"`, `"wiki"`, `"atlas_doc_format"`. |
| `body` | string | no |  | Body. New page content. Leave blank to keep existing body. |
| `status` | string | no |  | Status. One of `"current"`, `"draft"`. |

Output fields:

- `parentType`: Parent Type
- `authorId`: Author ID
- `parentId`: Parent ID
- `spaceId`: Space ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `lastOwnerId`: Last Owner ID
- `position`: Position (number)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `id`: ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `status`: Status
- `title`: Title
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `delete-page`

**Delete Page.** Deletes a Confluence page by ID; by default it is moved to the trash, or when "purge permanently" is enabled it is removed from the trash for good. Use to remove a page. Not idempotent in practice: it mutates page state and re-running after deletion errors rather than returning the same result, and a purge is irreversible. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `pageId` | string | yes |  | Page. A value the product loads from the provider, such as an id; write the value itself. |
| `purge` | boolean | no | `false` | Purge Permanently. If enabled, the page is removed from the trash permanently. Otherwise it is moved to trash. |

Output fields:

- `success`: Success (boolean)
- `pageId`: Page ID

### `move-page`

**Move Page.** Repositions a Confluence page in the content tree relative to a target page: append/insert it as a child of the target, or place it as a sibling after the target. Use to re-parent or reorder a page. Requires the page ID and the target page ID. Effectively idempotent — re-running with the same position and target leaves the page in the same place. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `pageId` | string | yes |  | Page. A value the product loads from the provider, such as an id; write the value itself. |
| `position` | string | yes | `"append"` | Position Relative to Target. One of `"append"`, `"before"`, `"after"`. |
| `targetPageId` | string | yes |  | Target Page ID. The page to move relative to. Use "append" or "before" to nest under it, "after" to place as sibling. |

Output fields:

- `success`: Success (boolean)
- `pageId`: Page ID
- `position`: Position
- `targetPageId`: Target Page ID

### `publish-draft`

**Publish Draft.** Publishes an existing draft Confluence page by ID, flipping its status from draft to current while preserving its title and body. Use to make a previously created draft live. Requires the draft page ID. Effectively idempotent once published — re-running on an already-current page leaves it published. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Draft Page ID. ID of the draft page to publish. |

Output fields:

- `authorId`: Author ID
- `parentType`: Parent Type
- `parentId`: Parent ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `lastOwnerId`: Last Owner ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `position`: Position (number)
- `id`: ID
- `spaceId`: Space ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `status`: Status
- `title`: Title
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `add-comment`

**Add Comment to Page.** Posts a new footer comment on a Confluence page, with the comment body given in storage (XHTML) format (plain text is accepted). Use to leave a top-level comment on a page; to respond to an existing comment use Reply to Comment instead. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `pageId` | string | yes |  | Page. A value the product loads from the provider, such as an id; write the value itself. |
| `body` | string | yes |  | Comment. Comment body in storage (XHTML) format. Plain text works too. |

Output fields:

- `id`: ID
- `status`: Status
- `title`: Title
- `pageId`: Page ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `version.contributorIds`: Contributor IDs
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `_links`: Links
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)

### `reply-to-comment`

**Reply to Comment.** Posts a reply nested under an existing footer comment, identified by the parent comment ID, with the reply body in storage (XHTML) format. Use to respond in a comment thread; to start a new top-level comment use Add Comment to Page instead. Not idempotent: each call adds another reply. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `parentCommentId` | string | yes |  | Parent Comment ID. The ID of the comment to reply to. |
| `body` | string | yes |  | Reply. Reply body in storage (XHTML) format. |

Output fields:

- `id`: ID
- `status`: Status
- `title`: Title
- `pageId`: Page ID
- `parentCommentId`: Parent Comment ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `version.contributorIds`: Contributor IDs
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `_links`: Links
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)

### `list-comments`

**List Comments.** Lists comments on a Confluence page; a comment-type selector controls whether it returns footer comments, inline comments, or both (fetched separately and returned under footer/inline keys). Body representation (storage or atlas doc) is selectable. Use to read or enumerate a page's comments. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `pageId` | string | yes |  | Page. A value the product loads from the provider, such as an id; write the value itself. |
| `commentType` | string | yes | `"footer"` | Comment Type. One of `"footer"`, `"inline"`, `"both"`. |
| `bodyFormat` | string | yes | `"storage"` | Body Format. One of `"storage"`, `"atlas_doc_format"`. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].pageId`: Page ID
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].version.contributorIds`: Contributor IDs
- `results[].resolutionStatus`: Resolution Status
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `footer`: Footer
- `footer[].id`: ID
- `footer[].status`: Status
- `footer[].title`: Title
- `footer[].pageId`: Page ID
- `footer[].version`: Version
- `footer[].version.number`: Number (number)
- `footer[].version.message`: Message
- `footer[].version.minorEdit`: Minor Edit (boolean)
- `footer[].version.authorId`: Author ID
- `footer[].version.createdAt`: Created At (datetime)
- `footer[].version.contributorIds`: Contributor IDs
- `footer[].resolutionStatus`: Resolution Status
- `footer[].body`: Body
- `footer[].body.storage`: Storage
- `footer[].body.storage.representation`: Representation
- `footer[].body.storage.value`: Value
- `footer[].body.atlas_doc_format`: Atlas Document Format
- `footer[].body.atlas_doc_format.representation`: Representation
- `footer[].body.atlas_doc_format.value`: Value
- `footer[]._links`: Links
- `footer[]._links.webui`: Web UI Path
- `inline`: Inline
- `inline[].id`: ID
- `inline[].status`: Status
- `inline[].title`: Title
- `inline[].pageId`: Page ID
- `inline[].version`: Version
- `inline[].version.number`: Number (number)
- `inline[].version.message`: Message
- `inline[].version.minorEdit`: Minor Edit (boolean)
- `inline[].version.authorId`: Author ID
- `inline[].version.createdAt`: Created At (datetime)
- `inline[].version.contributorIds`: Contributor IDs
- `inline[].resolutionStatus`: Resolution Status
- `inline[].body`: Body
- `inline[].body.storage`: Storage
- `inline[].body.storage.representation`: Representation
- `inline[].body.storage.value`: Value
- `inline[].body.atlas_doc_format`: Atlas Document Format
- `inline[].body.atlas_doc_format.representation`: Representation
- `inline[].body.atlas_doc_format.value`: Value
- `inline[].properties`: Properties
- `inline[].properties.inlineMarkerRef`: Inline Marker Ref
- `inline[].properties.inlineOriginalSelection`: Inline Original Selection
- `inline[].properties.inline-original-selection`: Inline Original Selection
- `inline[].properties.inline-marker-ref`: Inline Marker Ref
- `inline[]._links`: Links
- `inline[]._links.webui`: Web UI Path
- `inline[].resolutionLastModifierId`: Resolution Last Modifier ID
- `inline[].resolutionLastModifiedAt`: Resolution Last Modified At (datetime)

### `upload-attachment`

**Upload Attachment.** Uploads a file as an attachment on a Confluence page via multipart form upload, with an optional version comment and a minor-edit flag to suppress watcher notifications. Use to attach a document or image to a page. Requires the page ID and the file. Uploading the same filename again creates a new version rather than a duplicate, but each call still mutates state, so treat as not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `pageId` | string | yes |  | Page. A value the product loads from the provider, such as an id; write the value itself. |
| `file` | file | yes |  | File. Files are not supported; an action that needs one fails. |
| `comment` | string | no |  | Version Comment. Optional comment associated with this attachment version. |
| `minorEdit` | boolean | no | `true` | Minor Edit. If enabled, no notifications are sent to page watchers. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].type`: Type
- `results[].ari`: ARI
- `results[].base64EncodedAri`: Base64 Encoded ARI
- `results[].status`: Status
- `results[].title`: Title
- `results[].version`: Version
- `results[].version.by`: By
- `results[].version.by.type`: Type
- `results[].version.by.accountId`: Account ID
- `results[].version.by.accountType`: Account Type
- `results[].version.by.email`: Email (email)
- `results[].version.by.publicName`: Public Name
- `results[].version.by.profilePicture`: Profile Picture
- `results[].version.by.profilePicture.path`: Path
- `results[].version.by.profilePicture.width`: Width (number)
- `results[].version.by.profilePicture.height`: Height (number)
- `results[].version.by.profilePicture.isDefault`: Is Default (boolean)
- `results[].version.by.displayName`: Display Name
- `results[].version.by.isExternalCollaborator`: Is External Collaborator (boolean)
- `results[].version.by.isGuest`: Is Guest (boolean)
- `results[].version.by.locale`: Locale
- `results[].version.by.accountStatus`: Account Status
- `results[].version.by._links`: Links
- `results[].version.by._links.self`: API URL
- `results[].version.when`: When (datetime)
- `results[].version.friendlyWhen`: Friendly When
- `results[].version.message`: Message
- `results[].version.number`: Number (number)
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.contentTypeModified`: Content Type Modified (boolean)
- `results[].version._links`: Links
- `results[].version._links.self`: API URL
- `results[].container`: Container
- `results[].container.id`: ID
- `results[].container.type`: Type
- `results[].container.ari`: ARI
- `results[].container.base64EncodedAri`: Base64 Encoded ARI
- `results[].container.status`: Status
- `results[].container.title`: Title
- `results[].container.macroRenderedOutput`: Macro Rendered Output
- `results[].container.extensions`: Extensions
- `results[].container.extensions.position`: Position (number)
- `results[].container._links`: Links
- `results[].container._links.self`: API URL
- `results[].container._links.tinyui`: Short Link Path
- `results[].container._links.editui`: Edit UI Path
- `results[].container._links.webui`: Web UI Path
- `results[].container._links.edituiv2`: Edit UI Path (v2)
- `results[].macroRenderedOutput`: Macro Rendered Output
- `results[].metadata`: Metadata
- `results[].metadata.comment`: Comment
- `results[].metadata.mediaType`: Media Type
- `results[].metadata.labels`: Labels
- `results[].metadata.labels.results`: Results
- `results[].metadata.labels.start`: Start (number)
- `results[].metadata.labels.limit`: Limit (number)
- `results[].metadata.labels.size`: Size (number)
- `results[].metadata.labels._links`: Links
- `results[].metadata.labels._links.next`: Next Page Path
- `results[].metadata.labels._links.self`: API URL
- `results[].extensions`: Extensions
- `results[].extensions.mediaType`: Media Type
- `results[].extensions.fileSize`: File Size (filesize)
- `results[].extensions.comment`: Comment
- `results[].extensions.mediaTypeDescription`: Media Type Description
- `results[].extensions.fileId`: File ID
- `results[].extensions.collectionName`: Collection Name
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `results[]._links.self`: API URL
- `results[]._links.download`: Download Path
- `size`: Size (number)
- `_links`: Links
- `_links.base`: Site Base URL (url)
- `_links.context`: Context

### `download-attachment`

**Download Attachment.** Downloads a Confluence attachment by its attachment ID, resolving the download link from the attachment metadata and returning the binary as a file plus the attachment details. Use to retrieve the actual file contents of an attachment (use List Attachments first to discover IDs). Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `attachmentId` | string | yes |  | Attachment ID. ID of the attachment to download. Use "List Attachments" to look up IDs. |

Output fields:

- `file`: File (url)
- `attachment`: Attachment
- `attachment.mediaTypeDescription`: Media Type Description
- `attachment.webuiLink`: Web UI Link
- `attachment.downloadLink`: Download Link
- `attachment.createdAt`: Created At (datetime)
- `attachment.version`: Version
- `attachment.version.number`: Number (number)
- `attachment.version.message`: Message
- `attachment.version.minorEdit`: Minor Edit (boolean)
- `attachment.version.authorId`: Author ID
- `attachment.version.createdAt`: Created At (datetime)
- `attachment.comment`: Comment
- `attachment.id`: ID
- `attachment.pageId`: Page ID
- `attachment.mediaType`: Media Type
- `attachment.fileId`: File ID
- `attachment.status`: Status
- `attachment.title`: Title
- `attachment.fileSize`: File Size (filesize)
- `attachment._links`: Links
- `attachment._links.download`: Download Path
- `attachment._links.webui`: Web UI Path
- `attachment._links.base`: Site Base URL (url)

### `list-attachments`

**List Attachments.** Lists the attachments on a Confluence page, returning their metadata including IDs. Use to enumerate a page's files or to find an attachment ID to feed into Download Attachment. Requires the page ID. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `pageId` | string | yes |  | Page. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `results`: Results
- `results[].webuiLink`: Web UI Link
- `results[].mediaTypeDescription`: Media Type Description
- `results[].downloadLink`: Download Link
- `results[].createdAt`: Created At (datetime)
- `results[].comment`: Comment
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].id`: ID
- `results[].pageId`: Page ID
- `results[].mediaType`: Media Type
- `results[].fileId`: File ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].fileSize`: File Size (filesize)
- `results[]._links`: Links
- `results[]._links.download`: Download Path
- `results[]._links.webui`: Web UI Path

### `add-label`

**Add Label to Page.** Adds one or more labels to a Confluence page, with a selectable prefix (global, personal/my, or team) applied to all labels in the call. Use to tag or categorize a page. Requires the page ID and at least one label name. Effectively idempotent — re-adding an existing label leaves the page's label set unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `pageId` | string | yes |  | Page. A value the product loads from the provider, such as an id; write the value itself. |
| `labels` | array | yes |  | Labels. Label names to add (one per row). |
| `prefix` | string | yes | `"global"` | Prefix. One of `"global"`, `"my"`, `"team"`. |

Output fields:

- `results`: Results
- `results[].prefix`: Prefix
- `results[].name`: Name
- `results[].id`: ID
- `results[].label`: Label
- `start`: Start (number)
- `limit`: Limit (number)
- `size`: Size (number)

### `remove-label`

**Remove Label from Page.** Removes a single label, by name, from a Confluence page. Use to untag a page. Requires the page ID and the label name. Effectively idempotent — re-running after the label is gone leaves the page's label set unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. A value the product loads from the provider, such as an id; write the value itself. |
| `pageId` | string | yes |  | Page. A value the product loads from the provider, such as an id; write the value itself. |
| `label` | string | yes |  | Label. Label name to remove. |

Output fields:

- `success`: Success (boolean)
- `pageId`: Page ID
- `label`: Label

### `find-user`

**Find User.** Searches Confluence users by a keyword matched against full name and username (via CQL), returning matching user records plus a found flag and count. Use to resolve a person's name or email to a Confluence user/account ID. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `keyword` | string | yes |  | Keyword. Username, email, or display name to search for. |
| `limit` | number | no | `25` | Limit. |

Output fields:

- `found`: Found (boolean)
- `count`: Count (number)
- `results`: Results
- `results[].type`: Type
- `results[].accountId`: Account ID
- `results[].accountType`: Account Type
- `results[].email`: Email (email)
- `results[].publicName`: Public Name
- `results[].profilePicture`: Profile Picture
- `results[].profilePicture.path`: Path
- `results[].profilePicture.width`: Width (number)
- `results[].profilePicture.height`: Height (number)
- `results[].profilePicture.isDefault`: Is Default (boolean)
- `results[].displayName`: Display Name
- `results[].isExternalCollaborator`: Is External Collaborator (boolean)
- `results[]._links`: Links
- `results[]._links.self`: API URL

### `list-spaces`

**List Spaces.** Lists the Confluence spaces the authenticated user can access (paginated through all results), optionally filtered by space type (global, personal, collaboration, knowledge base) and status (current or archived). Use to discover available spaces or resolve a space to its ID. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | no |  | Type. One of `"global"`, `"personal"`, `"collaboration"`, `"knowledge_base"`. |
| `status` | string | no | `"current"` | Status. One of `"current"`, `"archived"`. |

Output fields:

- `count`: Count (number)
- `results`: Results
- `results[].spaceOwnerId`: Space Owner ID
- `results[].authorId`: Author ID
- `results[].homepageId`: Homepage ID
- `results[].createdAt`: Created At (datetime)
- `results[].icon`: Icon
- `results[].description`: Description
- `results[].status`: Status
- `results[].name`: Name
- `results[].key`: Key
- `results[].id`: ID
- `results[].type`: Type
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `results[].currentActiveAlias`: Current Active Alias

### `confluence_add_labels`

**Add Labels.** Adds one or more labels, all with the same prefix, to a Confluence page, blog post or attachment. Idempotent: adding a label that is already there leaves the labels unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contentId` | string | yes |  | Content ID. ID of the page, blog post or attachment, from List Pages, List Blog Posts or List Page Attachments. |
| `labels` | array | yes |  | Labels. Label names to add, lowercase without spaces, e.g. "release-notes". |
| `prefix` | string | no |  | Prefix. Label prefix. Defaults to global. One of `"global"`, `"my"`, `"team"`. |

Output fields:

- `results`: Results
- `results[].prefix`: Prefix
- `results[].name`: Name
- `results[].id`: ID
- `results[].label`: Label
- `start`: Start (number)
- `limit`: Limit (number)
- `size`: Size (number)

### `confluence_add_space_labels`

**Add Space Labels.** Adds one or more labels (space categories), all with the same prefix, to a Confluence space identified by its key. Idempotent: adding a label that is already there leaves the labels unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceKey` | string | yes |  | Space Key. Space key such as "DOCS" (not the numeric ID), from List Spaces or Get Space. |
| `labels` | array | yes |  | Labels. Label names to add, lowercase without spaces, e.g. "release-notes". |
| `prefix` | string | no |  | Prefix. Label prefix. Defaults to global. One of `"global"`, `"my"`, `"team"`. |

Output fields:

- `results`: Results
- `results[].prefix`: Prefix
- `results[].name`: Name
- `results[].id`: ID
- `results[].label`: Label
- `size`: Size (number)

### `confluence_archive_pages`

**Archive Pages.** Starts archiving one or more Confluence pages (recoverable from the space archive) and returns a long task ID; poll it with Get Long Task Status. Needs the Archive permission and a paid plan. Idempotent in effect, but archiving an already archived page fails. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageIds` | array | yes |  | Page IDs. Numeric IDs of the pages to archive, from List Pages. |

Output fields:

- `id`: ID
- `links`: Links
- `links.status`: Status

### `confluence_copy_page`

**Copy Page.** Copies a single Confluence page (not its children) to the root of a space (by space key), under a parent page, or over an existing page (replacing its content). Optionally copies attachments, labels, permissions and properties. Not idempotent: each call creates another copy. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `destinationType` | string | yes |  | Destination Type. One of `"parent_page"`, `"space"`, `"existing_page"`. |
| `destinationValue` | string | yes |  | Destination. Parent or existing page ID for page destinations; space key (e.g. "DOCS") for a space. |
| `pageTitle` | string | no |  | New Title. Title of the copy. Needed when copying into the same space, where titles must be unique. |
| `copyAttachments` | boolean | no |  | Copy Attachments. |
| `copyLabels` | boolean | no |  | Copy Labels. |
| `copyPermissions` | boolean | no |  | Copy Permissions. |
| `copyProperties` | boolean | no |  | Copy Properties. |

Output fields:

- `id`: ID
- `type`: Type
- `ari`: ARI
- `base64EncodedAri`: Base64 Encoded ARI
- `status`: Status
- `title`: Title
- `space`: Space
- `space.id`: ID (number)
- `space.ari`: ARI
- `space.key`: Key
- `space.alias`: Alias
- `space.name`: Name
- `space.type`: Type
- `space.status`: Status
- `space._links`: Links
- `space._links.webui`: Web UI Path
- `space._links.self`: API URL
- `history`: History
- `history.latest`: Latest (boolean)
- `history.createdBy`: Created By
- `history.createdBy.type`: Type
- `history.createdBy.accountId`: Account ID
- `history.createdBy.accountType`: Account Type
- `history.createdBy.email`: Email (email)
- `history.createdBy.publicName`: Public Name
- `history.createdBy.profilePicture`: Profile Picture
- `history.createdBy.profilePicture.path`: Path
- `history.createdBy.profilePicture.width`: Width (number)
- `history.createdBy.profilePicture.height`: Height (number)
- `history.createdBy.profilePicture.isDefault`: Is Default (boolean)
- `history.createdBy.displayName`: Display Name
- `history.createdBy.isExternalCollaborator`: Is External Collaborator (boolean)
- `history.createdBy.isGuest`: Is Guest (boolean)
- `history.createdBy.locale`: Locale
- `history.createdBy.accountStatus`: Account Status
- `history.createdBy._links`: Links
- `history.createdBy._links.self`: API URL
- `history.createdDate`: Created Date (datetime)
- `history._links`: Links
- `history._links.self`: API URL
- `version`: Version
- `version.by`: By
- `version.by.type`: Type
- `version.by.accountId`: Account ID
- `version.by.accountType`: Account Type
- `version.by.email`: Email (email)
- `version.by.publicName`: Public Name
- `version.by.profilePicture`: Profile Picture
- `version.by.profilePicture.path`: Path
- `version.by.profilePicture.width`: Width (number)
- `version.by.profilePicture.height`: Height (number)
- `version.by.profilePicture.isDefault`: Is Default (boolean)
- `version.by.displayName`: Display Name
- `version.by.isExternalCollaborator`: Is External Collaborator (boolean)
- `version.by.isGuest`: Is Guest (boolean)
- `version.by.locale`: Locale
- `version.by.accountStatus`: Account Status
- `version.by._links`: Links
- `version.by._links.self`: API URL
- `version.when`: When (datetime)
- `version.friendlyWhen`: Friendly When
- `version.message`: Message
- `version.number`: Number (number)
- `version.minorEdit`: Minor Edit (boolean)
- `version.confRev`: Confluence Revision
- `version.contentTypeModified`: Content Type Modified (boolean)
- `version._links`: Links
- `version._links.self`: API URL
- `macroRenderedOutput`: Macro Rendered Output
- `extensions`: Extensions
- `extensions.position`: Position (number)
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.context`: Context
- `_links.self`: API URL
- `_links.tinyui`: Short Link Path
- `_links.collection`: Collection
- `_links.base`: Site Base URL (url)

### `confluence_create_blog_post_property`

**Create Blog Post Property.** Stores a new content property (a key with a JSON value) on a Confluence blog post. Fails if the key already exists there; use Update Blog Post Property to change it. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `key` | string | yes |  | Property Key. Key of the content property. |
| `value` | JSON | yes |  | Property Value. JSON object or array to store under the key. |

Output fields:

- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `value`: Value
- `key`: Key
- `id`: ID

### `confluence_create_blog_post`

**Create Blog Post.** Creates a Confluence blog post in a space, published or as a draft. Get the space ID from List Spaces. Not idempotent: each call creates another blog post. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. Numeric space ID (not the space key), from List Spaces or Get Space. |
| `title` | string | yes |  | Title. |
| `body` | string | no |  | Body. Content in the selected body format. Storage format is Confluence XHTML, e.g. "<p>Hello</p>". |
| `bodyFormat` | string | no | `"storage"` | Body Format. Format of Body. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"wiki"`. |
| `status` | string | no |  | Status. Published (current) or draft. Defaults to published. One of `"current"`, `"draft"`. |
| `isPrivate` | boolean | no |  | Private. Restrict the blog post so only you can view and edit it. |

Output fields:

- `authorId`: Author ID
- `createdAt`: Created At (datetime)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `spaceId`: Space ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `status`: Status
- `title`: Title
- `id`: ID
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `confluence_create_folder`

**Create Folder.** Creates a Confluence folder in a space, optionally under a parent page or folder, to group pages. Not idempotent: each call creates another folder. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. Numeric space ID (not the space key), from List Spaces or Get Space. |
| `title` | string | no |  | Title. |
| `parentId` | string | no |  | Parent ID. ID of the page, folder or whiteboard to create it under. Leave empty for the space root. |

Output fields:

- `id`: ID
- `type`: Type
- `parentId`: Parent ID
- `title`: Title
- `parentType`: Parent Type
- `position`: Position (number)
- `authorId`: Author ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `status`: Status
- `spaceId`: Space ID
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `confluence_create_footer_comment`

**Create Footer Comment.** Adds a top-level footer comment to a Confluence page, blog post or attachment; set exactly one of their IDs. To reply to an existing footer comment use Reply to Comment, and for comments on highlighted text use Create Inline Comment. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | no |  | Page ID. Page to comment on, from List Pages. |
| `blogPostId` | string | no |  | Blog Post ID. Blog post to comment on, from List Blog Posts. |
| `attachmentId` | string | no |  | Attachment ID. Attachment to comment on. |
| `body` | string | yes |  | Body. Content in the selected body format. Storage format is Confluence XHTML, e.g. "<p>Hello</p>". |
| `bodyFormat` | string | no | `"storage"` | Body Format. Format of Body. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"wiki"`. |

Output fields:

- `id`: ID
- `status`: Status
- `title`: Title
- `attachmentId`: Attachment ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `version.contributorIds`: Contributor IDs
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `_links`: Links
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)
- `blogPostId`: Blog Post ID
- `pageId`: Page ID

### `confluence_create_inline_comment`

**Create Inline Comment.** Adds an inline comment that highlights text on a Confluence page or blog post, or replies to an existing inline comment. For a new comment set Page ID or Blog Post ID plus Text Selection (text that appears in the body); for a reply set only Parent Comment ID. Not idempotent: each call adds another comment. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | no |  | Page ID. Page to comment on, from List Pages. |
| `blogPostId` | string | no |  | Blog Post ID. Blog post to comment on, from List Blog Posts. |
| `parentCommentId` | string | no |  | Parent Comment ID. Inline comment to reply to, from List Page Inline Comments. Set only this for a reply. |
| `body` | string | yes |  | Body. Content in the selected body format. Storage format is Confluence XHTML, e.g. "<p>Hello</p>". |
| `bodyFormat` | string | no | `"storage"` | Body Format. Format of Body. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"wiki"`. |
| `textSelection` | string | no |  | Text Selection. Exact text in the page body to highlight. Required for a new (non-reply) comment. |
| `textSelectionMatchCount` | number | no |  | Match Count. How many times Text Selection appears in the body. Defaults to 1. |
| `textSelectionMatchIndex` | number | no |  | Match Index. Zero-based occurrence of Text Selection to highlight. Defaults to 0 (the first). |

Output fields:

- `id`: ID
- `status`: Status
- `title`: Title
- `blogPostId`: Blog Post ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `version.contributorIds`: Contributor IDs
- `resolutionStatus`: Resolution Status
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `properties`: Properties
- `properties.inlineMarkerRef`: Inline Marker Ref
- `properties.inlineOriginalSelection`: Inline Original Selection
- `properties.inline-marker-ref`: Inline Marker Ref
- `properties.inline-original-selection`: Inline Original Selection
- `_links`: Links
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)
- `pageId`: Page ID
- `parentCommentId`: Parent Comment ID

### `confluence_create_page_property`

**Create Page Property.** Stores a new content property (a key with a JSON value) on a Confluence page. Fails if the key already exists there; use Update Page Property to change it. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `key` | string | yes |  | Property Key. Key of the content property. |
| `value` | JSON | yes |  | Property Value. JSON object or array to store under the key. |

Output fields:

- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `value`: Value
- `key`: Key
- `id`: ID

### `confluence_create_page`

**Create Page.** Creates a Confluence page in a space, optionally under a parent page, published or as a draft. Get the space ID from List Spaces and a parent page ID from List Pages. Not idempotent: each call creates another page. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. Numeric space ID (not the space key), from List Spaces or Get Space. |
| `title` | string | yes |  | Title. Page title. Must be unique within the space for published pages. |
| `body` | string | no |  | Body. Content in the selected body format. Storage format is Confluence XHTML, e.g. "<p>Hello</p>". |
| `bodyFormat` | string | no | `"storage"` | Body Format. Format of Body. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"wiki"`. |
| `parentId` | string | no |  | Parent Page ID. Page to nest the new page under. Leave empty to create it under the space homepage. |
| `status` | string | no |  | Status. Published (current) or draft. Defaults to published. One of `"current"`, `"draft"`. |
| `isPrivate` | boolean | no |  | Private. Restrict the page so only you can view and edit it. |

Output fields:

- `authorId`: Author ID
- `parentType`: Parent Type
- `parentId`: Parent ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `lastOwnerId`: Last Owner ID
- `position`: Position (number)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `id`: ID
- `spaceId`: Space ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `status`: Status
- `title`: Title
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `confluence_create_space_property`

**Create Space Property.** Stores a new content property (a key with a JSON value) on a Confluence space. Fails if the key already exists there; use Update Space Property to change it. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. Numeric space ID (not the space key), from List Spaces or Get Space. |
| `key` | string | yes |  | Property Key. Key of the content property. |
| `value` | JSON | yes |  | Property Value. JSON object or array to store under the key. |

Output fields:

- `id`: ID
- `key`: Key
- `value`: Value
- `createdAt`: Created At (datetime)
- `authorId`: Author ID
- `version`: Version
- `version.createdAt`: Created At (datetime)
- `version.authorId`: Author ID
- `version.number`: Number (number)
- `version.message`: Message

### `confluence_create_space`

**Create Space.** Creates a Confluence space with a name and optional key and description; Private makes it visible only to you. Needs the create-space permission. Not idempotent: a second call with the same key fails because keys are unique. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `key` | string | no |  | Key. Unique space key, uppercase letters and digits, e.g. "ENG". Generated from the name if empty. |
| `description` | string | no |  | Description. Plain-text description. |
| `isPrivate` | boolean | no |  | Private. Create a private space visible only to you. |

Output fields:

- `authorId`: Author ID
- `homepageId`: Homepage ID
- `createdAt`: Created At (datetime)
- `icon`: Icon
- `name`: Name
- `key`: Key
- `id`: ID
- `type`: Type
- `description`: Description
- `description.plain`: Plain
- `description.plain.representation`: Representation
- `description.plain.value`: Value
- `status`: Status
- `_links`: Links
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)
- `currentActiveAlias`: Current Active Alias

### `confluence_create_whiteboard_property`

**Create Whiteboard Property.** Stores a new content property (a key with a JSON value) on a Confluence whiteboard. Fails if the key already exists there; use Update Whiteboard Property to change it. Not idempotent. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `whiteboardId` | string | yes |  | Whiteboard ID. Numeric whiteboard ID, from Create Whiteboard or List Child Content. |
| `key` | string | yes |  | Property Key. Key of the content property. |
| `value` | JSON | yes |  | Property Value. JSON object or array to store under the key. |

Output fields:

- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `value`: Value
- `key`: Key
- `id`: ID

### `confluence_create_whiteboard`

**Create Whiteboard.** Creates a Confluence whiteboard in a space, optionally under a parent page or folder and from a built-in template key. Not idempotent: each call creates another whiteboard. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. Numeric space ID (not the space key), from List Spaces or Get Space. |
| `title` | string | no |  | Title. |
| `parentId` | string | no |  | Parent ID. ID of the page, folder or whiteboard to create it under. Leave empty for the space root. |
| `templateKey` | string | no |  | Template Key. Built-in whiteboard template, e.g. "4ls-retro", "daily-sync" or "concept-map". Leave empty for a blank board. |
| `isPrivate` | boolean | no |  | Private. Restrict the whiteboard so only you can view and edit it. |

Output fields:

- `id`: ID
- `type`: Type
- `parentId`: Parent ID
- `title`: Title
- `parentType`: Parent Type
- `position`: Position (number)
- `authorId`: Author ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `status`: Status
- `spaceId`: Space ID
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `confluence_delete_attachment`

**Delete Attachment.** Deletes a Confluence attachment by ID. By default it moves it to the trash (recoverable); Purge permanently removes an attachment that is already in the trash. Not idempotent: deleting again returns an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID starting with "att", from List Page Attachments or Upload Attachment. |
| `purge` | boolean | no |  | Purge. Permanently delete an attachment that is already in the trash. Cannot be undone. |

Output fields:

- `deleted`: Deleted (boolean)
- `attachmentId`: Attachment ID

### `confluence_delete_blog_post_property`

**Delete Blog Post Property.** Permanently deletes a content property from a Confluence blog post. Get the property ID from List Blog Post Properties. Not idempotent: deleting again returns an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `propertyId` | string | yes |  | Property ID. Numeric content property ID, from the matching list or create property action. |

Output fields:

- `deleted`: Deleted (boolean)
- `propertyId`: Property ID

### `confluence_delete_blog_post`

**Delete Blog Post.** Deletes a Confluence blog post by ID. By default it moves it to the trash (recoverable); Purge permanently removes a blog post that is already in the trash, and Draft deletes an unpublished draft. Not idempotent: deleting again returns an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `purge` | boolean | no |  | Purge. Permanently delete a blog post that is already in the trash. Cannot be undone. |
| `draft` | boolean | no |  | Draft. Delete the unpublished draft of the blog post. |

Output fields:

- `deleted`: Deleted (boolean)
- `blogPostId`: Blog Post ID

### `confluence_delete_folder`

**Delete Folder.** Deletes a Confluence folder by ID, moving it to the trash. Content inside the folder moves up to its parent. Not idempotent: deleting again returns an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | string | yes |  | Folder ID. Numeric folder ID, from Create Folder or List Child Content. |

Output fields:

- `deleted`: Deleted (boolean)
- `folderId`: Folder ID

### `confluence_delete_footer_comment`

**Delete Footer Comment.** Permanently deletes a Confluence footer comment by ID. Cannot be undone. Not idempotent: deleting again returns an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. Numeric comment ID, from a comment list or create action. |

Output fields:

- `deleted`: Deleted (boolean)
- `commentId`: Comment ID

### `confluence_delete_inline_comment`

**Delete Inline Comment.** Permanently deletes a Confluence inline comment by ID. Cannot be undone. Not idempotent: deleting again returns an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. Numeric comment ID, from a comment list or create action. |

Output fields:

- `deleted`: Deleted (boolean)
- `commentId`: Comment ID

### `confluence_delete_page_property`

**Delete Page Property.** Permanently deletes a content property from a Confluence page. Get the property ID from List Page Properties. Not idempotent: deleting again returns an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `propertyId` | string | yes |  | Property ID. Numeric content property ID, from the matching list or create property action. |

Output fields:

- `deleted`: Deleted (boolean)
- `propertyId`: Property ID

### `confluence_delete_page`

**Delete Page.** Deletes a Confluence page by ID. By default it moves the page to the trash (recoverable); Purge permanently removes a page that is already in the trash, and Draft deletes an unpublished draft. Not idempotent: deleting again returns an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `purge` | boolean | no |  | Purge. Permanently delete a page that is already in the trash. Cannot be undone. |
| `draft` | boolean | no |  | Draft. Delete the unpublished draft of the page. |

Output fields:

- `deleted`: Deleted (boolean)
- `pageId`: Page ID

### `confluence_delete_space_property`

**Delete Space Property.** Permanently deletes a content property from a Confluence space. Get the property ID from List Space Properties. Not idempotent: deleting again returns an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. Numeric space ID (not the space key), from List Spaces or Get Space. |
| `propertyId` | string | yes |  | Property ID. Numeric content property ID, from the matching list or create property action. |

Output fields:

- `deleted`: Deleted (boolean)
- `propertyId`: Property ID

### `confluence_delete_space`

**Delete Space.** Starts permanently deleting a Confluence space, identified by its key, with all its content; this cannot be undone. Returns a long task ID; poll it with Get Long Task Status. Needs space admin. Not idempotent. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceKey` | string | yes |  | Space Key. Space key such as "DOCS" (not the numeric ID), from List Spaces or Get Space. |

Output fields:

- `id`: ID
- `ari`: ARI
- `links`: Links
- `links.status`: Status

### `confluence_delete_whiteboard_property`

**Delete Whiteboard Property.** Permanently deletes a content property from a Confluence whiteboard. Get the property ID from List Whiteboard Properties. Not idempotent: deleting again returns an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `whiteboardId` | string | yes |  | Whiteboard ID. Numeric whiteboard ID, from Create Whiteboard or List Child Content. |
| `propertyId` | string | yes |  | Property ID. Numeric content property ID, from the matching list or create property action. |

Output fields:

- `deleted`: Deleted (boolean)
- `propertyId`: Property ID

### `confluence_delete_whiteboard`

**Delete Whiteboard.** Deletes a Confluence whiteboard by ID, moving it to the trash. Not idempotent: deleting again returns an error. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `whiteboardId` | string | yes |  | Whiteboard ID. Numeric whiteboard ID, from Create Whiteboard or List Child Content. |

Output fields:

- `deleted`: Deleted (boolean)
- `whiteboardId`: Whiteboard ID

### `confluence_get_attachment`

**Get Attachment.** Gets the metadata of one Confluence attachment: title, media type, size, version, the page or blog post it belongs to, and its download link. Use Download Attachment to get the file itself. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID starting with "att", from List Page Attachments or Upload Attachment. |
| `includeLabels` | boolean | no |  | Include Labels. |
| `includeVersions` | boolean | no |  | Include Versions. |

Output fields:

- `mediaTypeDescription`: Media Type Description
- `webuiLink`: Web UI Link
- `downloadLink`: Download Link
- `createdAt`: Created At (datetime)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `comment`: Comment
- `id`: ID
- `pageId`: Page ID
- `fileId`: File ID
- `mediaType`: Media Type
- `status`: Status
- `title`: Title
- `fileSize`: File Size (filesize)
- `_links`: Links
- `_links.download`: Download Path
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)
- `labels`: Labels
- `labels.results`: Results
- `labels.meta`: Meta
- `labels.meta.hasMore`: Has More (boolean)
- `labels._links`: Links
- `labels._links.self`: API URL
- `versions`: Versions
- `versions.results`: Results
- `versions.results[].number`: Number (number)
- `versions.results[].message`: Message
- `versions.results[].minorEdit`: Minor Edit (boolean)
- `versions.results[].authorId`: Author ID
- `versions.results[].createdAt`: Created At (datetime)
- `versions.results[].attachment`: Attachment
- `versions.results[].attachment.body`: Body
- `versions.results[].attachment.title`: Title
- `versions.results[].attachment.id`: ID
- `versions.meta`: Meta
- `versions.meta.hasMore`: Has More (boolean)
- `versions._links`: Links
- `versions._links.self`: API URL

### `confluence_get_blog_post_like_count`

**Get Blog Post Like Count.** Returns the number of likes on a Confluence blog post. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |

Output fields:

- `count`: Count (number)

### `confluence_get_blog_post_version`

**Get Blog Post Version.** Gets the details of one version of a Confluence blog post: author, date, message, minor-edit flag and the neighbouring versions. Get version numbers from List Blog Post Versions. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `versionNumber` | number | yes |  | Version Number. Version number, from the matching list versions action. |

Output fields:

- `number`: Number (number)
- `authorId`: Author ID
- `message`: Message
- `createdAt`: Created At (datetime)
- `minorEdit`: Minor Edit (boolean)
- `contentTypeModified`: Content Type Modified (boolean)
- `collaborators`: Collaborators
- `prevVersion`: Previous Version
- `nextVersion`: Next Version (number)

### `confluence_get_blog_post`

**Get Blog Post.** Gets one Confluence blog post by its numeric ID, including the body in the chosen format and optionally its labels, properties and versions. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `bodyFormat` | string | no | `"storage"` | Body Format. Body representation to return. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"view"`, `"export_view"`, `"styled_view"`. |
| `getDraft` | boolean | no |  | Get Draft. Return the unpublished draft instead of the published version. |
| `version` | number | no |  | Version. Return this historical version number instead of the latest. |
| `includeLabels` | boolean | no |  | Include Labels. |
| `includeProperties` | boolean | no |  | Include Properties. |
| `includeVersions` | boolean | no |  | Include Versions. |

Output fields:

- `authorId`: Author ID
- `createdAt`: Created At (datetime)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `id`: ID
- `spaceId`: Space ID
- `status`: Status
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `body.atlas_doc_format`: Atlas Document Format
- `body.atlas_doc_format.representation`: Representation
- `body.atlas_doc_format.value`: Value
- `body.view`: View
- `body.view.representation`: Representation
- `body.view.value`: Value
- `body.export_view`: Export View
- `body.export_view.representation`: Representation
- `body.export_view.value`: Value
- `body.styled_view`: Styled View
- `body.styled_view.representation`: Representation
- `body.styled_view.value`: Value
- `title`: Title
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)
- `labels`: Labels
- `labels.results`: Results
- `labels.meta`: Meta
- `labels.meta.hasMore`: Has More (boolean)
- `labels._links`: Links
- `labels._links.self`: API URL
- `properties`: Properties
- `properties.results`: Results
- `properties.meta`: Meta
- `properties.meta.hasMore`: Has More (boolean)
- `properties._links`: Links
- `properties._links.self`: API URL
- `versions`: Versions
- `versions.results`: Results
- `versions.results[].number`: Number (number)
- `versions.results[].message`: Message
- `versions.results[].minorEdit`: Minor Edit (boolean)
- `versions.results[].authorId`: Author ID
- `versions.results[].createdAt`: Created At (datetime)
- `versions.results[].blogpost`: Blogpost
- `versions.results[].blogpost.id`: ID
- `versions.results[].blogpost.body`: Body
- `versions.results[].blogpost.title`: Title
- `versions.meta`: Meta
- `versions.meta.hasMore`: Has More (boolean)
- `versions._links`: Links
- `versions._links.self`: API URL

### `confluence_get_content_restrictions`

**Get Content Restrictions.** Returns the read and update restrictions on a Confluence page or blog post, including the users and groups each one allows. Empty restrictions mean the space permissions apply. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contentId` | string | yes |  | Content ID. Numeric ID of the page or blog post, from List Pages or List Blog Posts. |

Output fields:

- `results`: Results
- `results[].operation`: Operation
- `results[].restrictions`: Restrictions
- `results[].restrictions.user`: User
- `results[].restrictions.user.results`: Results
- `results[].restrictions.user.results[].type`: Type
- `results[].restrictions.user.results[].accountId`: Account ID
- `results[].restrictions.user.results[].accountType`: Account Type
- `results[].restrictions.user.results[].email`: Email (email)
- `results[].restrictions.user.results[].publicName`: Public Name
- `results[].restrictions.user.results[].profilePicture`: Profile Picture
- `results[].restrictions.user.results[].displayName`: Display Name
- `results[].restrictions.user.results[].isExternalCollaborator`: Is External Collaborator (boolean)
- `results[].restrictions.user.results[].isGuest`: Is Guest (boolean)
- `results[].restrictions.user.results[].locale`: Locale
- `results[].restrictions.user.results[].accountStatus`: Account Status
- `results[].restrictions.user.results[]._links`: Links
- `results[].restrictions.user.start`: Start (number)
- `results[].restrictions.user.limit`: Limit (number)
- `results[].restrictions.user.size`: Size (number)
- `results[].restrictions.group`: Group
- `results[].restrictions.group.results`: Results
- `results[].restrictions.group.start`: Start (number)
- `results[].restrictions.group.limit`: Limit (number)
- `results[].restrictions.group.size`: Size (number)
- `results[]._links`: Links
- `results[]._links.self`: API URL
- `start`: Start (number)
- `limit`: Limit (number)
- `size`: Size (number)
- `restrictionsHash`: Restrictions Hash
- `_links`: Links
- `_links.context`: Context
- `_links.self`: API URL
- `_links.base`: Site Base URL (url)
- `_links.byOperation`: By Operation (url)

### `confluence_get_current_user`

**Get Current User.** Returns the Confluence user the connection is signed in as, including their account ID, display name and email. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `type`: Type
- `accountId`: Account ID
- `accountType`: Account Type
- `email`: Email (email)
- `publicName`: Public Name
- `profilePicture`: Profile Picture
- `profilePicture.path`: Path
- `profilePicture.width`: Width (number)
- `profilePicture.height`: Height (number)
- `profilePicture.isDefault`: Is Default (boolean)
- `displayName`: Display Name
- `isExternalCollaborator`: Is External Collaborator (boolean)
- `isGuest`: Is Guest (boolean)
- `locale`: Locale
- `accountStatus`: Account Status
- `_links`: Links
- `_links.self`: API URL
- `_links.base`: Site Base URL (url)
- `_links.context`: Context

### `confluence_get_folder`

**Get Folder.** Gets one Confluence folder by ID, with its title, space, parent, owner and version. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | string | yes |  | Folder ID. Numeric folder ID, from Create Folder or List Child Content. |

Output fields:

- `id`: ID
- `type`: Type
- `parentId`: Parent ID
- `title`: Title
- `parentType`: Parent Type
- `position`: Position (number)
- `authorId`: Author ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `status`: Status
- `spaceId`: Space ID
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `confluence_get_footer_comment`

**Get Footer Comment.** Gets one Confluence footer comment by ID, with its body, version and the page, blog post or parent comment it belongs to. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. Numeric comment ID, from a comment list or create action. |
| `bodyFormat` | string | no | `"storage"` | Body Format. Body representation to return. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"view"`. |

Output fields:

- `id`: ID
- `status`: Status
- `title`: Title
- `pageId`: Page ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `version.contributorIds`: Contributor IDs
- `resolutionStatus`: Resolution Status
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `body.atlas_doc_format`: Atlas Document Format
- `body.atlas_doc_format.representation`: Representation
- `body.atlas_doc_format.value`: Value
- `body.view`: View
- `body.view.representation`: Representation
- `body.view.value`: Value
- `_links`: Links
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)

### `confluence_get_inline_comment`

**Get Inline Comment.** Gets one Confluence inline comment by ID, with its body, version and the page, blog post or parent comment it belongs to. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. Numeric comment ID, from a comment list or create action. |
| `bodyFormat` | string | no | `"storage"` | Body Format. Body representation to return. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"view"`. |

Output fields:

- `id`: ID
- `status`: Status
- `title`: Title
- `pageId`: Page ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `version.contributorIds`: Contributor IDs
- `resolutionStatus`: Resolution Status
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `body.atlas_doc_format`: Atlas Document Format
- `body.atlas_doc_format.representation`: Representation
- `body.atlas_doc_format.value`: Value
- `body.view`: View
- `body.view.representation`: Representation
- `body.view.value`: Value
- `properties`: Properties
- `properties.inlineMarkerRef`: Inline Marker Ref
- `properties.inlineOriginalSelection`: Inline Original Selection
- `properties.inline-original-selection`: Inline Original Selection
- `properties.inline-marker-ref`: Inline Marker Ref
- `_links`: Links
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)

### `confluence_get_label`

**Get Label.** Looks up a Confluence label by name and returns its ID plus a page of the content carrying it. Use the label ID with List Pages for Label or List Blog Posts for Label. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. Label name, e.g. "release-notes". |
| `type` | string | no |  | Content Type. Only return content of this type. One of `"page"`, `"blogpost"`, `"attachment"`, `"page_template"`. |
| `start` | number | no |  | Start. Offset into the associated content. Defaults to 0. |
| `limit` | number | no |  | Limit. Maximum associated content items to return (1-200). Defaults to 25. |

Output fields:

- `label`: Label
- `label.prefix`: Prefix
- `label.name`: Name
- `label.id`: ID
- `label.label`: Label
- `associatedContents`: Associated Contents
- `associatedContents.results`: Results
- `associatedContents.results[].contentType`: Content Type
- `associatedContents.results[].contentId`: Content ID (number)
- `associatedContents.results[].title`: Title
- `associatedContents.start`: Start (number)
- `associatedContents.limit`: Limit (number)
- `associatedContents.size`: Size (number)

### `confluence_get_long_task`

**Get Long Task Status.** Reads the status of a long-running Confluence task once: percent complete, finished and successful flags, and any messages or errors. Use it with the task ID returned by Archive Pages or Delete Space; call it again until finished is true. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. Long task ID returned by Archive Pages or Delete Space. |

Output fields:

- `ari`: ARI
- `id`: ID
- `name`: Name
- `name.key`: Key
- `name.args`: Args
- `elapsedTime`: Elapsed Time (duration)
- `percentageComplete`: Percentage Complete (number)
- `successful`: Successful (boolean)
- `finished`: Finished (boolean)
- `messages`: Messages
- `messages[].translation`: Translation
- `messages[].args`: Args
- `status`: Status
- `errors`: Errors
- `additionalDetails`: Additional Details
- `_links`: Links
- `_links.base`: Site Base URL (url)
- `_links.context`: Context

### `confluence_get_page_like_count`

**Get Page Like Count.** Returns the number of likes on a Confluence page. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |

Output fields:

- `count`: Count (number)

### `confluence_get_page_version`

**Get Page Version.** Gets the details of one version of a Confluence page: author, date, message, minor-edit flag and the neighbouring versions. Get version numbers from List Page Versions; use Get Page with Version to read that version body. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `versionNumber` | number | yes |  | Version Number. Version number, from the matching list versions action. |

Output fields:

- `number`: Number (number)
- `authorId`: Author ID
- `message`: Message
- `createdAt`: Created At (datetime)
- `minorEdit`: Minor Edit (boolean)
- `contentTypeModified`: Content Type Modified (boolean)
- `collaborators`: Collaborators
- `prevVersion`: Previous Version
- `nextVersion`: Next Version (number)

### `confluence_get_page_viewers`

**Get Page Viewers.** Returns the number of distinct viewers of a Confluence page or blog post, optionally counted from a start date. Needs a paid plan with analytics. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contentId` | string | yes |  | Content ID. Numeric ID of the page or blog post, from List Pages or List Blog Posts. |
| `fromDate` | string | no |  | From Date. Count from this date, in ISO 8601 format (e.g. 2026-01-01). Leave empty for all time. |

Output fields:

- `id`: ID (number)
- `count`: Count (number)

### `confluence_get_page_views`

**Get Page Views.** Returns the number of total views of a Confluence page or blog post, optionally counted from a start date. Needs a paid plan with analytics. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contentId` | string | yes |  | Content ID. Numeric ID of the page or blog post, from List Pages or List Blog Posts. |
| `fromDate` | string | no |  | From Date. Count from this date, in ISO 8601 format (e.g. 2026-01-01). Leave empty for all time. |

Output fields:

- `id`: ID (number)
- `count`: Count (number)

### `confluence_get_page`

**Get Page.** Gets one Confluence page by its numeric ID, including the body in the chosen format and optionally its labels, properties and versions. Use Get Page by URL when you only have a link, and List Page Descendants to read its sub-pages. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `bodyFormat` | string | no | `"storage"` | Body Format. Body representation to return. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"view"`, `"export_view"`, `"styled_view"`. |
| `getDraft` | boolean | no |  | Get Draft. Return the unpublished draft of the page instead of the published version. |
| `version` | number | no |  | Version. Return this historical version number instead of the latest. |
| `includeLabels` | boolean | no |  | Include Labels. |
| `includeProperties` | boolean | no |  | Include Properties. |
| `includeVersions` | boolean | no |  | Include Versions. |

Output fields:

- `authorId`: Author ID
- `parentType`: Parent Type
- `parentId`: Parent ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `lastOwnerId`: Last Owner ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `position`: Position (number)
- `spaceId`: Space ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `body.atlas_doc_format`: Atlas Document Format
- `body.atlas_doc_format.representation`: Representation
- `body.atlas_doc_format.value`: Value
- `body.view`: View
- `body.view.representation`: Representation
- `body.view.value`: Value
- `body.export_view`: Export View
- `body.export_view.representation`: Representation
- `body.export_view.value`: Value
- `body.styled_view`: Styled View
- `body.styled_view.representation`: Representation
- `body.styled_view.value`: Value
- `status`: Status
- `title`: Title
- `id`: ID
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)
- `labels`: Labels
- `labels.results`: Results
- `labels.meta`: Meta
- `labels.meta.hasMore`: Has More (boolean)
- `labels._links`: Links
- `labels._links.self`: API URL
- `versions`: Versions
- `versions.results`: Results
- `versions.results[].number`: Number (number)
- `versions.results[].message`: Message
- `versions.results[].minorEdit`: Minor Edit (boolean)
- `versions.results[].authorId`: Author ID
- `versions.results[].createdAt`: Created At (datetime)
- `versions.results[].page`: Page
- `versions.results[].page.body`: Body
- `versions.results[].page.title`: Title
- `versions.results[].page.id`: ID
- `versions.meta`: Meta
- `versions.meta.hasMore`: Has More (boolean)
- `versions._links`: Links
- `versions._links.self`: API URL
- `properties`: Properties
- `properties.results`: Results
- `properties.results[].version`: Version
- `properties.results[].version.number`: Number (number)
- `properties.results[].version.message`: Message
- `properties.results[].version.minorEdit`: Minor Edit (boolean)
- `properties.results[].version.authorId`: Author ID
- `properties.results[].version.createdAt`: Created At (datetime)
- `properties.results[].value`: Value
- `properties.results[].key`: Key
- `properties.results[].id`: ID
- `properties.meta`: Meta
- `properties.meta.hasMore`: Has More (boolean)
- `properties._links`: Links
- `properties._links.self`: API URL

### `confluence_get_space`

**Get Space.** Gets one Confluence space by its numeric ID, with its key, name, type, status, homepage ID and plain-text description. Use List Spaces with Space Keys to find a space by key. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. Numeric space ID (not the space key), from List Spaces or Get Space. |
| `includeLabels` | boolean | no |  | Include Labels. |
| `includeProperties` | boolean | no |  | Include Properties. |

Output fields:

- `spaceOwnerId`: Space Owner ID
- `authorId`: Author ID
- `homepageId`: Homepage ID
- `createdAt`: Created At (datetime)
- `icon`: Icon
- `name`: Name
- `key`: Key
- `id`: ID
- `type`: Type
- `description`: Description
- `description.plain`: Plain
- `description.plain.representation`: Representation
- `description.plain.value`: Value
- `status`: Status
- `_links`: Links
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)
- `currentActiveAlias`: Current Active Alias
- `labels`: Labels
- `labels.results`: Results
- `labels.meta`: Meta
- `labels.meta.hasMore`: Has More (boolean)
- `labels._links`: Links
- `labels._links.self`: API URL
- `properties`: Properties
- `properties.results`: Results
- `properties.meta`: Meta
- `properties.meta.hasMore`: Has More (boolean)
- `properties._links`: Links
- `properties._links.self`: API URL

### `confluence_get_task`

**Get Task.** Gets one Confluence inline task by ID: its status, body, page or blog post, assignee and dates. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. Numeric task ID, from List Tasks. |

Output fields:

- `pageId`: Page ID
- `assignedTo`: Assigned To
- `dueAt`: Due At (datetime)
- `updatedAt`: Updated At (datetime)
- `completedAt`: Completed At (datetime)
- `completedBy`: Completed By
- `localId`: Local ID
- `createdAt`: Created At (datetime)
- `id`: ID
- `spaceId`: Space ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `status`: Status
- `createdBy`: Created By

### `confluence_get_template`

**Get Template.** Gets one Confluence page template by ID, including its storage-format body with any template variables. Get template IDs from List Templates. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `templateId` | string | yes |  | Template ID. Template ID, from List Templates. |

Output fields:

- `templateId`: Template ID
- `name`: Name
- `description`: Description
- `space`: Space
- `space.id`: ID (number)
- `space.ari`: ARI
- `space.key`: Key
- `space.alias`: Alias
- `space.name`: Name
- `space.type`: Type
- `space.status`: Status
- `space._links`: Links
- `space._links.webui`: Web UI Path
- `space._links.self`: API URL
- `labels`: Labels
- `templateType`: Template Type
- `editorVersion`: Editor Version
- `body`: Body
- `body.storage`: Storage
- `body.storage.value`: Value
- `body.storage.representation`: Representation
- `body.storage.embeddedContent`: Embedded Content
- `_links`: Links
- `_links.self`: API URL
- `_links.base`: Site Base URL (url)
- `_links.context`: Context

### `confluence_get_user`

**Get User.** Gets one Confluence user by Atlassian account ID: display name, public name, email (when visible), time zone and account status. Use Find User to search by name or email. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `accountId` | string | yes |  | Account ID. Atlassian account ID, e.g. from a page authorId or Find User. |

Output fields:

- `type`: Type
- `accountId`: Account ID
- `accountType`: Account Type
- `email`: Email (email)
- `publicName`: Public Name
- `profilePicture`: Profile Picture
- `profilePicture.path`: Path
- `profilePicture.width`: Width (number)
- `profilePicture.height`: Height (number)
- `profilePicture.isDefault`: Is Default (boolean)
- `displayName`: Display Name
- `isExternalCollaborator`: Is External Collaborator (boolean)
- `isGuest`: Is Guest (boolean)
- `locale`: Locale
- `accountStatus`: Account Status
- `_links`: Links
- `_links.self`: API URL
- `_links.base`: Site Base URL (url)
- `_links.context`: Context

### `confluence_get_whiteboard`

**Get Whiteboard.** Gets one Confluence whiteboard by ID, with its title, space, parent, owner and version. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `whiteboardId` | string | yes |  | Whiteboard ID. Numeric whiteboard ID, from Create Whiteboard or List Child Content. |

Output fields:

- `id`: ID
- `type`: Type
- `parentId`: Parent ID
- `title`: Title
- `parentType`: Parent Type
- `position`: Position (number)
- `authorId`: Author ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `status`: Status
- `spaceId`: Space ID
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `confluence_list_attachment_comments`

**List Attachment Comments.** Lists the footer comments on a Confluence attachment, with their bodies. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID starting with "att", from List Page Attachments or Upload Attachment. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].attachmentId`: Attachment ID
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].version.contributorIds`: Contributor IDs
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_attachment_labels`

**List Attachment Labels.** Lists the labels on a Confluence attachment. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `attachmentId` | string | yes |  | Attachment ID. Attachment ID starting with "att", from List Page Attachments or Upload Attachment. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].prefix`: Prefix
- `results[].name`: Name
- `results[].id`: ID
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_audit_records`

**List Audit Records.** Lists Confluence audit log records (who changed what, and when), optionally within a date range or matching a search string. Needs Confluence admin and a paid plan. Page with Start and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. Earliest record, as epoch milliseconds or ISO 8601 (e.g. 2026-01-01T00:00:00Z). |
| `endDate` | string | no |  | End Date. Latest record, as epoch milliseconds or ISO 8601. |
| `searchString` | string | no |  | Search. Only records whose summary, author or affected object contains this text. |
| `start` | number | no |  | Start. Offset of the first item (0-based). Defaults to 0. |
| `limit` | number | no |  | Limit. Maximum number of items to return. Defaults to 25. |

Output fields:

- `results`: Results
- `results[].author`: Author
- `results[].author.type`: Type
- `results[].author.displayName`: Display Name
- `results[].author.operations`: Operations
- `results[].author.isExternalCollaborator`: Is External Collaborator (boolean)
- `results[].author.username`: Username
- `results[].author.userKey`: User Key
- `results[].author.accountId`: Account ID
- `results[].author.accountType`: Account Type
- `results[].author.publicName`: Public Name
- `results[].author.externalCollaborator`: External Collaborator (boolean)
- `results[].remoteAddress`: Remote Address
- `results[].creationDate`: Creation Date (datetime)
- `results[].summary`: Summary
- `results[].description`: Description
- `results[].category`: Category
- `results[].sysAdmin`: System Admin (boolean)
- `results[].superAdmin`: Super Admin (boolean)
- `results[].affectedObject`: Affected Object
- `results[].affectedObject.name`: Name
- `results[].affectedObject.objectType`: Object Type
- `results[].changedValues`: Changed Values
- `results[].changedValues[].name`: Name
- `results[].changedValues[].oldValue`: Old Value
- `results[].changedValues[].newValue`: New Value
- `results[].changedValues[].hiddenOldValue`: Hidden Old Value
- `results[].changedValues[].hiddenNewValue`: Hidden New Value
- `results[].associatedObjects`: Associated Objects
- `results[].associatedObjects[].name`: Name
- `results[].associatedObjects[].objectType`: Object Type
- `start`: Start (number)
- `limit`: Limit (number)
- `size`: Size (number)
- `_links`: Links
- `_links.base`: Site Base URL (url)
- `_links.context`: Context
- `_links.next`: Next Page Path
- `_links.self`: API URL

### `confluence_list_blog_post_attachments`

**List Blog Post Attachments.** Lists the attachments of a Confluence blog post, optionally filtered by filename or media type. Use the attachment ID with Get Attachment or Download Attachment. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `filename` | string | no |  | Filename. Only attachments with this filename. |
| `mediaType` | string | no |  | Media Type. Only attachments of this media type, e.g. image/png. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].blogPostId`: Blog Post ID
- `results[].webuiLink`: Web UI Link
- `results[].mediaTypeDescription`: Media Type Description
- `results[].downloadLink`: Download Link
- `results[].createdAt`: Created At (datetime)
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].id`: ID
- `results[].comment`: Comment
- `results[].fileId`: File ID
- `results[].mediaType`: Media Type
- `results[].status`: Status
- `results[].title`: Title
- `results[].fileSize`: File Size (filesize)
- `results[]._links`: Links
- `results[]._links.download`: Download Path
- `results[]._links.webui`: Web UI Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_blog_post_footer_comments`

**List Blog Post Footer Comments.** Lists the top-level footer (bottom-of-page) comments on a Confluence blog post with their bodies. Use the comment IDs to reply, update or delete. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].blogPostId`: Blog Post ID
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].version.contributorIds`: Contributor IDs
- `results[].resolutionStatus`: Resolution Status
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_blog_post_inline_comments`

**List Blog Post Inline Comments.** Lists the top-level inline comments (attached to highlighted text) on a Confluence blog post with their bodies. Use the comment IDs to reply, update or delete. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `resolutionStatus` | string | no |  | Resolution Status. Only comments with this resolution status. One of `"open"`, `"resolved"`, `"reopened"`, `"dangling"`. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].blogPostId`: Blog Post ID
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].version.contributorIds`: Contributor IDs
- `results[].resolutionStatus`: Resolution Status
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[].properties`: Properties
- `results[].properties.inlineMarkerRef`: Inline Marker Ref
- `results[].properties.inlineOriginalSelection`: Inline Original Selection
- `results[].properties.inline-original-selection`: Inline Original Selection
- `results[].properties.inline-marker-ref`: Inline Marker Ref
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_blog_post_labels`

**List Blog Post Labels.** Lists the labels on a Confluence blog post, optionally filtered by prefix. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `prefix` | string | no |  | Prefix. Only labels with this prefix. One of `"global"`, `"my"`, `"team"`, `"system"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].prefix`: Prefix
- `results[].name`: Name
- `results[].id`: ID
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_blog_post_operations`

**List Blog Post Permitted Operations.** Lists the operations (read, update, delete and so on) the connected user is permitted to perform on a Confluence blog post. Use it to check access before trying a write. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |

Output fields:

- `operations`: Operations
- `operations[].operation`: Operation
- `operations[].targetType`: Target Type

### `confluence_list_blog_post_properties`

**List Blog Post Properties.** Lists the content properties (key/value JSON metadata) stored on a Confluence blog post, optionally filtered by key. Each result has the property ID and version that Update Blog Post Property needs. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `key` | string | no |  | Property Key. Only the property with this key. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].value`: Value
- `results[].key`: Key
- `results[].id`: ID
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_blog_post_versions`

**List Blog Post Versions.** Lists the versions of a Confluence blog post with their number, author, date and message. Use the version number with Get Blog Post Version or Restore Page Version. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `sort` | string | no |  | Sort. One of `"-modified-date"`, `"modified-date"`. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].number`: Number (number)
- `results[].message`: Message
- `results[].minorEdit`: Minor Edit (boolean)
- `results[].authorId`: Author ID
- `results[].createdAt`: Created At (datetime)
- `results[].blogpost`: Blogpost
- `results[].blogpost.id`: ID
- `results[].blogpost.body`: Body
- `results[].blogpost.body.storage`: Storage
- `results[].blogpost.body.storage.representation`: Representation
- `results[].blogpost.body.storage.value`: Value
- `results[].blogpost.body.atlas_doc_format`: Atlas Document Format
- `results[].blogpost.body.atlas_doc_format.representation`: Representation
- `results[].blogpost.body.atlas_doc_format.value`: Value
- `results[].blogpost.title`: Title
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_blog_posts_for_label`

**List Blog Posts for Label.** Lists the Confluence blog posts that carry a label, optionally limited to a space. Get the numeric label ID from Get Label or List Labels. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `labelId` | string | yes |  | Label ID. Numeric label ID, from Get Label or List Labels. |
| `spaceId` | string | no |  | Space ID. Only content in this space. Numeric space ID from List Spaces. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].authorId`: Author ID
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].id`: ID
- `results[].createdAt`: Created At (datetime)
- `results[].spaceId`: Space ID
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[].status`: Status
- `results[].title`: Title
- `results[]._links`: Links
- `results[]._links.editui`: Edit UI Path
- `results[]._links.webui`: Web UI Path
- `results[]._links.edituiv2`: Edit UI Path (v2)
- `results[]._links.tinyui`: Short Link Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_blog_posts`

**List Blog Posts.** Lists Confluence blog posts one page of results at a time, filtered by space ID, exact title and status. Use Search Content for full-text queries. Pass nextCursor back as Cursor, with the same filters, to get the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | no |  | Space ID. Only blog posts in this space. Numeric space ID from List Spaces; several IDs may be comma-separated. |
| `title` | string | no |  | Title. Only blog posts with exactly this title. |
| `status` | string | no |  | Status. Only blog posts with this status. Defaults to current. One of `"current"`, `"trashed"`, `"deleted"`. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].authorId`: Author ID
- `results[].createdAt`: Created At (datetime)
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].id`: ID
- `results[].spaceId`: Space ID
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[].status`: Status
- `results[].title`: Title
- `results[]._links`: Links
- `results[]._links.editui`: Edit UI Path
- `results[]._links.webui`: Web UI Path
- `results[]._links.edituiv2`: Edit UI Path (v2)
- `results[]._links.tinyui`: Short Link Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_child_pages`

**List Child Content.** Lists the direct children of a Confluence page: child pages, folders, whiteboards and other content, each with its type. Use List Page Descendants for the whole sub-tree. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].childPosition`: Child Position (number)
- `results[].type`: Type
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_folder_children`

**List Folder Children.** Lists the direct children of a Confluence folder: pages, folders, whiteboards and other content, each with its type. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `folderId` | string | yes |  | Folder ID. Numeric folder ID, from Create Folder or List Child Content. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].childPosition`: Child Position (number)
- `results[].type`: Type
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_footer_comment_replies`

**List Footer Comment Replies.** Lists the direct replies to a Confluence footer comment, with their bodies. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. Numeric comment ID, from a comment list or create action. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].pageId`: Page ID
- `results[].parentCommentId`: Parent Comment ID
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].version.contributorIds`: Contributor IDs
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_group_members`

**List Group Members.** Lists the users in a Confluence group with their account IDs and names. Get the group ID from List Groups. Page with Start and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `groupId` | string | yes |  | Group ID. Group ID, from List Groups. |
| `start` | number | no |  | Start. Offset of the first item (0-based). Defaults to 0. |
| `limit` | number | no |  | Limit. Maximum number of items to return. Defaults to 25. |

Output fields:

- `results`: Results
- `start`: Start (number)
- `limit`: Limit (number)
- `size`: Size (number)
- `_links`: Links
- `_links.base`: Site Base URL (url)
- `_links.context`: Context
- `_links.self`: API URL

### `confluence_list_groups`

**List Groups.** Lists the user groups on the Confluence site with their IDs and names. Use the group ID with List Group Members. Page with Start and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `start` | number | no |  | Start. Offset of the first item (0-based). Defaults to 0. |
| `limit` | number | no |  | Limit. Maximum number of items to return. Defaults to 25. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].name`: Name
- `results[].managedBy`: Managed By
- `results[].usageType`: Usage Type
- `results[].resourceAri`: Resource ARI
- `results[].type`: Type
- `results[]._links`: Links
- `results[]._links.self`: API URL
- `start`: Start (number)
- `limit`: Limit (number)
- `size`: Size (number)
- `_links`: Links
- `_links.base`: Site Base URL (url)
- `_links.context`: Context
- `_links.next`: Next Page Path
- `_links.self`: API URL

### `confluence_list_inline_comment_replies`

**List Inline Comment Replies.** Lists the direct replies to a Confluence inline comment, with their bodies. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. Numeric comment ID, from a comment list or create action. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].pageId`: Page ID
- `results[].parentCommentId`: Parent Comment ID
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].version.contributorIds`: Contributor IDs
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_labels`

**List Labels.** Lists labels on the Confluence site with their IDs, optionally filtered by prefix. Use Get Label to look one up by name, and the label ID with List Pages for Label. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `prefix` | string | no |  | Prefix. Only labels with this prefix. One of `"global"`, `"my"`, `"team"`, `"system"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].prefix`: Prefix
- `results[].name`: Name
- `results[].id`: ID
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_page_ancestors`

**List Page Ancestors.** Lists the ancestors (parent, grandparent and up) of a Confluence page, ordered from the top of the tree down to the direct parent. Use it to show where a page sits in its space. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].type`: Type
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_page_attachments`

**List Page Attachments.** Lists the attachments of a Confluence page, optionally filtered by filename or media type. Use the attachment ID with Get Attachment, Download Attachment or Delete Attachment. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `filename` | string | no |  | Filename. Only attachments with this filename. |
| `mediaType` | string | no |  | Media Type. Only attachments of this media type, e.g. image/png. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].webuiLink`: Web UI Link
- `results[].mediaTypeDescription`: Media Type Description
- `results[].downloadLink`: Download Link
- `results[].createdAt`: Created At (datetime)
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].pageId`: Page ID
- `results[].comment`: Comment
- `results[].mediaType`: Media Type
- `results[].fileId`: File ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].fileSize`: File Size (filesize)
- `results[].id`: ID
- `results[]._links`: Links
- `results[]._links.download`: Download Path
- `results[]._links.webui`: Web UI Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_page_descendants`

**List Page Descendants.** Lists every piece of content below a Confluence page (children, grandchildren and so on) up to the given depth, each with its type, depth and parent ID. Use List Child Content for direct children only. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `depth` | number | no |  | Depth. How many levels below the page to include (1-5). Defaults to 5. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].parentId`: Parent ID
- `results[].depth`: Depth (number)
- `results[].childPosition`: Child Position (number)
- `results[].type`: Type
- `results[].lastModified`: Last Modified (datetime)
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_page_footer_comments`

**List Page Footer Comments.** Lists the top-level footer comments on a Confluence page, with their bodies. Use List Footer Comment Replies for the replies under a comment. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].pageId`: Page ID
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].version.contributorIds`: Contributor IDs
- `results[].resolutionStatus`: Resolution Status
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_page_inline_comments`

**List Page Inline Comments.** Lists the top-level inline comments on a Confluence page, with their bodies. Use List Inline Comment Replies for the replies under a comment. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `resolutionStatus` | string | no |  | Resolution Status. Only comments with this resolution status. One of `"open"`, `"resolved"`, `"reopened"`, `"dangling"`. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].status`: Status
- `results[].title`: Title
- `results[].pageId`: Page ID
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].version.contributorIds`: Contributor IDs
- `results[].resolutionStatus`: Resolution Status
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[].properties`: Properties
- `results[].properties.inlineMarkerRef`: Inline Marker Ref
- `results[].properties.inlineOriginalSelection`: Inline Original Selection
- `results[].properties.inline-original-selection`: Inline Original Selection
- `results[].properties.inline-marker-ref`: Inline Marker Ref
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `results[].resolutionLastModifierId`: Resolution Last Modifier ID
- `results[].resolutionLastModifiedAt`: Resolution Last Modified At (datetime)
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_page_labels`

**List Page Labels.** Lists the labels on a Confluence page, optionally filtered by prefix. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `prefix` | string | no |  | Prefix. Only labels with this prefix. One of `"global"`, `"my"`, `"team"`, `"system"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].prefix`: Prefix
- `results[].name`: Name
- `results[].id`: ID
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_page_operations`

**List Page Permitted Operations.** Lists the operations (read, update, delete and so on) the connected user is permitted to perform on a Confluence page. Use it to check access before trying a write. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |

Output fields:

- `operations`: Operations
- `operations[].operation`: Operation
- `operations[].targetType`: Target Type

### `confluence_list_page_properties`

**List Page Properties.** Lists the content properties (key/value JSON metadata) stored on a Confluence page, optionally filtered by key. Each result has the property ID and version that Update Page Property needs. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `key` | string | no |  | Property Key. Only the property with this key. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].value`: Value
- `results[].key`: Key
- `results[].id`: ID
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_page_versions`

**List Page Versions.** Lists the versions of a Confluence page with their number, author, date and message. Use the version number with Get Page Version or Restore Page Version. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `sort` | string | no |  | Sort. One of `"-modified-date"`, `"modified-date"`. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].number`: Number (number)
- `results[].message`: Message
- `results[].minorEdit`: Minor Edit (boolean)
- `results[].authorId`: Author ID
- `results[].createdAt`: Created At (datetime)
- `results[].page`: Page
- `results[].page.id`: ID
- `results[].page.body`: Body
- `results[].page.body.storage`: Storage
- `results[].page.body.storage.representation`: Representation
- `results[].page.body.storage.value`: Value
- `results[].page.body.atlas_doc_format`: Atlas Document Format
- `results[].page.body.atlas_doc_format.representation`: Representation
- `results[].page.body.atlas_doc_format.value`: Value
- `results[].page.title`: Title
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_pages_for_label`

**List Pages for Label.** Lists the Confluence pages that carry a label, optionally limited to a space. Get the numeric label ID from Get Label or List Labels. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `labelId` | string | yes |  | Label ID. Numeric label ID, from Get Label or List Labels. |
| `spaceId` | string | no |  | Space ID. Only content in this space. Numeric space ID from List Spaces. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].authorId`: Author ID
- `results[].parentType`: Parent Type
- `results[].parentId`: Parent ID
- `results[].ownerId`: Owner ID
- `results[].createdAt`: Created At (datetime)
- `results[].lastOwnerId`: Last Owner ID
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].position`: Position
- `results[].spaceId`: Space ID
- `results[].status`: Status
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[].title`: Title
- `results[].id`: ID
- `results[]._links`: Links
- `results[]._links.editui`: Edit UI Path
- `results[]._links.webui`: Web UI Path
- `results[]._links.edituiv2`: Edit UI Path (v2)
- `results[]._links.tinyui`: Short Link Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_pages`

**List Pages.** Lists Confluence pages one page of results at a time, filtered by space ID, exact title and status. Use it to find a page ID by title or to browse a space; use Search Content for full-text or CQL queries. Pass nextCursor back as Cursor, with the same filters, to get the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | no |  | Space ID. Only pages in this space. Numeric space ID from List Spaces; several IDs may be comma-separated. |
| `title` | string | no |  | Title. Only pages with exactly this title. |
| `status` | string | no |  | Status. Only pages with this status. Defaults to current and archived. One of `"current"`, `"archived"`, `"trashed"`, `"deleted"`. |
| `sort` | string | no |  | Sort. One of `"-created-date"`, `"created-date"`, `"-modified-date"`, `"title"`. |
| `bodyFormat` | string | no |  | Body Format. Body representation to include in the response. Leave empty to omit the body. One of `"storage"`, `"atlas_doc_format"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].authorId`: Author ID
- `results[].parentType`: Parent Type
- `results[].parentId`: Parent ID
- `results[].ownerId`: Owner ID
- `results[].createdAt`: Created At (datetime)
- `results[].lastOwnerId`: Last Owner ID
- `results[].position`: Position (number)
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].id`: ID
- `results[].spaceId`: Space ID
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].body.atlas_doc_format`: Atlas Document Format
- `results[].body.atlas_doc_format.representation`: Representation
- `results[].body.atlas_doc_format.value`: Value
- `results[].status`: Status
- `results[].title`: Title
- `results[]._links`: Links
- `results[]._links.editui`: Edit UI Path
- `results[]._links.webui`: Web UI Path
- `results[]._links.edituiv2`: Edit UI Path (v2)
- `results[]._links.tinyui`: Short Link Path
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_space_content_labels`

**List Space Content Labels.** Lists the labels used on pages, blog posts and other content inside a Confluence space. Use List Space Labels for labels on the space itself. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. Numeric space ID (not the space key), from List Spaces or Get Space. |
| `prefix` | string | no |  | Prefix. Only labels with this prefix. One of `"my"`, `"team"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].prefix`: Prefix
- `results[].name`: Name
- `results[].id`: ID
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_space_labels`

**List Space Labels.** Lists the labels applied to a Confluence space itself (space categories). Use List Space Content Labels for labels on the pages inside it. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. Numeric space ID (not the space key), from List Spaces or Get Space. |
| `prefix` | string | no |  | Prefix. Only labels with this prefix. One of `"my"`, `"team"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].prefix`: Prefix
- `results[].name`: Name
- `results[].id`: ID
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_space_properties`

**List Space Properties.** Lists the content properties (key/value JSON metadata) stored on a Confluence space, optionally filtered by key. Each result has the property ID and version that Update Space Property needs. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. Numeric space ID (not the space key), from List Spaces or Get Space. |
| `key` | string | no |  | Property Key. Only the property with this key. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].key`: Key
- `results[].value`: Value
- `results[].createdAt`: Created At (datetime)
- `results[].authorId`: Author ID
- `results[].version`: Version
- `results[].version.createdAt`: Created At (datetime)
- `results[].version.authorId`: Author ID
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_spaces`

**List Spaces.** Lists the Confluence spaces the connected user can see, one page of results at a time, filtered by space keys, type, status or labels. Each result has the numeric space ID other actions need and the space key. Pass nextCursor back as Cursor, with the same filters, to get the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `keys` | string | no |  | Space Keys. Only these space keys, comma-separated, e.g. "DOCS,ENG". |
| `type` | string | no |  | Type. One of `"global"`, `"collaboration"`, `"knowledge_base"`, `"personal"`. |
| `status` | string | no |  | Status. One of `"current"`, `"archived"`. |
| `labels` | string | no |  | Labels. Only spaces with these labels, comma-separated. |
| `sort` | string | no |  | Sort. One of `"name"`, `"-name"`, `"key"`. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].spaceOwnerId`: Space Owner ID
- `results[].homepageId`: Homepage ID
- `results[].authorId`: Author ID
- `results[].createdAt`: Created At (datetime)
- `results[].icon`: Icon
- `results[].name`: Name
- `results[].key`: Key
- `results[].id`: ID
- `results[].type`: Type
- `results[].description`: Description
- `results[].description.plain`: Plain
- `results[].description.plain.representation`: Representation
- `results[].description.plain.value`: Value
- `results[].status`: Status
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `results[].currentActiveAlias`: Current Active Alias
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_tasks`

**List Tasks.** Lists Confluence inline tasks (checklist items on pages and blog posts), filtered by status, space, page, assignee or creator account ID. Use Update Task to complete or reopen one. Pass nextCursor back as Cursor, with the same filters, to get the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `status` | string | no |  | Status. One of `"incomplete"`, `"complete"`. |
| `spaceId` | string | no |  | Space ID. Only tasks in this space. Numeric space ID from List Spaces. |
| `pageId` | string | no |  | Page ID. Only tasks on this page. |
| `assignedTo` | string | no |  | Assigned To. Only tasks assigned to this account ID, from Get Current User or Find User. |
| `createdBy` | string | no |  | Created By. Only tasks created by this account ID. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].pageId`: Page ID
- `results[].assignedTo`: Assigned To
- `results[].dueAt`: Due At (datetime)
- `results[].updatedAt`: Updated At (datetime)
- `results[].completedAt`: Completed At (datetime)
- `results[].completedBy`: Completed By
- `results[].localId`: Local ID
- `results[].createdAt`: Created At (datetime)
- `results[].id`: ID
- `results[].spaceId`: Space ID
- `results[].body`: Body
- `results[].body.storage`: Storage
- `results[].body.storage.representation`: Representation
- `results[].body.storage.value`: Value
- `results[].status`: Status
- `results[].createdBy`: Created By
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_list_templates`

**List Templates.** Lists Confluence page templates with their IDs and names; set a space key for that space templates, or leave it empty for global ones. Use the ID with Get Template or Create Page from Template. Page with Start and Limit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceKey` | string | no |  | Space Key. Space key (not ID) whose templates to list, from Get Space. Leave empty for global templates. |
| `start` | number | no |  | Start. Offset of the first item (0-based). Defaults to 0. |
| `limit` | number | no |  | Limit. Maximum number of items to return. Defaults to 25. |

Output fields:

- `results`: Results
- `results[].templateId`: Template ID
- `results[].name`: Name
- `results[].description`: Description
- `results[].space`: Space
- `results[].space.id`: ID (number)
- `results[].space.ari`: ARI
- `results[].space.key`: Key
- `results[].space.alias`: Alias
- `results[].space.name`: Name
- `results[].space.type`: Type
- `results[].space.status`: Status
- `results[].space._links`: Links
- `results[].space._links.webui`: Web UI Path
- `results[].space._links.self`: API URL
- `results[].labels`: Labels
- `results[].templateType`: Template Type
- `results[].editorVersion`: Editor Version
- `results[]._links`: Links
- `results[]._links.self`: API URL
- `start`: Start (number)
- `limit`: Limit (number)
- `size`: Size (number)
- `_links`: Links
- `_links.base`: Site Base URL (url)
- `_links.context`: Context
- `_links.self`: API URL

### `confluence_list_whiteboard_properties`

**List Whiteboard Properties.** Lists the content properties (key/value JSON metadata) stored on a Confluence whiteboard, optionally filtered by key. Each result has the property ID and version that Update Whiteboard Property needs. Pass nextCursor back as Cursor for the next page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `whiteboardId` | string | yes |  | Whiteboard ID. Numeric whiteboard ID, from Create Whiteboard or List Child Content. |
| `key` | string | no |  | Property Key. Only the property with this key. |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |

Output fields:

- `results`: Results
- `results[].version`: Version
- `results[].version.number`: Number (number)
- `results[].version.message`: Message
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.authorId`: Author ID
- `results[].version.createdAt`: Created At (datetime)
- `results[].value`: Value
- `results[].key`: Key
- `results[].id`: ID
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_move_page`

**Move Page.** Moves a Confluence page relative to a target page: append makes it the last child of the target, before and after place it as a sibling. Both IDs come from List Pages. Idempotent: repeating the same move leaves the page where it is. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `position` | string | yes |  | Position. Where to put the page relative to the target page. One of `"append"`, `"before"`, `"after"`. |
| `targetId` | string | yes |  | Target Page ID. Page to move relative to, from List Pages. |

Output fields:

- `pageId`: Page ID
- `position`: Position
- `targetId`: Target ID

### `confluence_remove_label`

**Remove Label.** Removes one label by name from a Confluence page, blog post or attachment. Fails if the label is not on that content. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contentId` | string | yes |  | Content ID. ID of the page, blog post or attachment, from List Pages, List Blog Posts or List Page Attachments. |
| `label` | string | yes |  | Label. Name of the label to remove. |

Output fields:

- `removed`: Removed (boolean)
- `contentId`: Content ID
- `label`: Label

### `confluence_remove_space_label`

**Remove Space Label.** Removes one label by name from a Confluence space identified by its key. Fails if the label is not on the space. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceKey` | string | yes |  | Space Key. Space key such as "DOCS" (not the numeric ID), from List Spaces or Get Space. |
| `label` | string | yes |  | Label. Name of the label to remove. |
| `prefix` | string | no |  | Prefix. Prefix of the label to remove. One of `"global"`, `"my"`, `"team"`. |

Output fields:

- `removed`: Removed (boolean)
- `spaceKey`: Space Key
- `label`: Label

### `confluence_restore_page_version`

**Restore Page Version.** Restores an earlier version of a Confluence page or blog post by publishing its content as a new version; history is kept. Get version numbers from List Page Versions. Not idempotent: each call adds another version. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric ID of the page or blog post, from List Pages or List Blog Posts. |
| `versionNumber` | number | yes |  | Version Number. Version number, from the matching list versions action. |
| `message` | string | yes |  | Message. Note saved with the new version, e.g. "Reverted to version 3". |
| `restoreTitle` | boolean | no |  | Restore Title. Also restore the title from that version. |

Output fields:

- `by`: By
- `by.type`: Type
- `by.accountId`: Account ID
- `by.accountType`: Account Type
- `by.email`: Email (email)
- `by.publicName`: Public Name
- `by.profilePicture`: Profile Picture
- `by.profilePicture.path`: Path
- `by.profilePicture.width`: Width (number)
- `by.profilePicture.height`: Height (number)
- `by.profilePicture.isDefault`: Is Default (boolean)
- `by.displayName`: Display Name
- `by.isExternalCollaborator`: Is External Collaborator (boolean)
- `by.isGuest`: Is Guest (boolean)
- `by.locale`: Locale
- `by.accountStatus`: Account Status
- `by._links`: Links
- `by._links.self`: API URL
- `when`: When (datetime)
- `friendlyWhen`: Friendly When
- `message`: Message
- `number`: Number (number)
- `minorEdit`: Minor Edit (boolean)
- `confRev`: Confluence Revision
- `contentTypeModified`: Content Type Modified (boolean)
- `content`: Content
- `content.id`: ID
- `content.type`: Type
- `content.ari`: ARI
- `content.base64EncodedAri`: Base64 Encoded ARI
- `content.status`: Status
- `content.title`: Title
- `content.macroRenderedOutput`: Macro Rendered Output
- `content.extensions`: Extensions
- `content.extensions.position`: Position (number)
- `content._links`: Links
- `content._links.self`: API URL
- `content._links.tinyui`: Short Link Path
- `content._links.editui`: Edit UI Path
- `content._links.webui`: Web UI Path
- `content._links.edituiv2`: Edit UI Path (v2)
- `_links`: Links
- `_links.self`: API URL
- `_links.base`: Site Base URL (url)
- `_links.context`: Context

### `confluence_search_content`

**Search Content.** Searches Confluence pages, blog posts, attachments, comments and spaces with a CQL query, returning each match with a highlighted excerpt and its content ID. Use List Pages for a simple title or space filter. For the next page, pass nextCursor from the previous call with the same query as Cursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cql` | string | yes |  | CQL. Confluence Query Language query, e.g. type = page AND space = "DOCS" AND text ~ "release". |
| `limit` | number | no |  | Limit. Maximum number of items to return (1-250). Defaults to 25. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous call with the same filters, to get the next page. |
| `includeArchivedSpaces` | boolean | no |  | Include Archived Spaces. |

Output fields:

- `results`: Results
- `results[].content`: Content
- `results[].content.id`: ID
- `results[].content.type`: Type
- `results[].content.status`: Status
- `results[].content.title`: Title
- `results[].content.childTypes`: Child Types
- `results[].content.macroRenderedOutput`: Macro Rendered Output
- `results[].content.restrictions`: Restrictions
- `results[].content._links`: Links
- `results[].content._links.webui`: Web UI Path
- `results[].content._links.self`: API URL
- `results[].content._links.tinyui`: Short Link Path
- `results[].title`: Title
- `results[].excerpt`: Excerpt
- `results[].url`: URL
- `results[].resultGlobalContainer`: Result Global Container
- `results[].resultGlobalContainer.title`: Title
- `results[].resultGlobalContainer.displayUrl`: Display URL
- `results[].breadcrumbs`: Breadcrumbs
- `results[].entityType`: Entity Type
- `results[].iconCssClass`: Icon CSS Class
- `results[].lastModified`: Last Modified (datetime)
- `results[].friendlyLastModified`: Friendly Last Modified
- `results[].score`: Score (number)
- `count`: Count (number)
- `nextCursor`: Next Cursor

### `confluence_update_blog_post_property`

**Update Blog Post Property.** Replaces the JSON value of an existing content property on a Confluence blog post, saving it as the next version; the key is kept unless you set a new one. Get the property ID from List Blog Post Properties. Idempotent: setting the same value again leaves it unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `propertyId` | string | yes |  | Property ID. Numeric content property ID, from the matching list or create property action. |
| `value` | JSON | yes |  | Property Value. New JSON object or array; replaces the current value. |
| `key` | string | no |  | Property Key. New key. Leave empty to keep the current key. |

Output fields:

- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `value`: Value
- `key`: Key
- `id`: ID

### `confluence_update_blog_post`

**Update Blog Post.** Updates a Confluence blog post by ID, changing only the title, body or status you set; everything else is kept. It reads the current version and saves the next one, so a concurrent edit between the read and the save is overwritten. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `blogPostId` | string | yes |  | Blog Post ID. Numeric blog post ID, from List Blog Posts or Search Content. |
| `title` | string | no |  | Title. New title. Leave empty to keep the current one. |
| `body` | string | no |  | Body. New body in the selected format; replaces the whole body. Leave empty to keep the current one. |
| `bodyFormat` | string | no | `"storage"` | Body Format. Format of Body. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"wiki"`. |
| `status` | string | no |  | Status. Published (current) or draft. Leave empty to keep the current status. One of `"current"`, `"draft"`. |
| `versionMessage` | string | no |  | Version Message. Optional note describing this change. |

Output fields:

- `authorId`: Author ID
- `createdAt`: Created At (datetime)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `id`: ID
- `spaceId`: Space ID
- `status`: Status
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `title`: Title
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `confluence_update_footer_comment`

**Update Footer Comment.** Replaces the body of a Confluence footer comment by ID, saving it as the next version. Idempotent: sending the same body again leaves the text unchanged (the version still advances). Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. Numeric comment ID, from a comment list or create action. |
| `body` | string | yes |  | Body. New comment body; replaces the whole body. |
| `bodyFormat` | string | no | `"storage"` | Body Format. Format of Body. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"wiki"`. |

Output fields:

- `id`: ID
- `status`: Status
- `title`: Title
- `pageId`: Page ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `version.contributorIds`: Contributor IDs
- `resolutionStatus`: Resolution Status
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `_links`: Links
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)

### `confluence_update_inline_comment`

**Update Inline Comment.** Changes the body of a Confluence inline comment and/or resolves or reopens it, keeping whatever you leave unset. Resolving applies to top-level inline comments, not replies. Idempotent: repeating the same change leaves the comment in the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `commentId` | string | yes |  | Comment ID. Numeric comment ID, from a comment list or create action. |
| `body` | string | no |  | Body. New comment body; replaces the whole body. Leave empty to keep the current one. |
| `bodyFormat` | string | no | `"storage"` | Body Format. Format of Body. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"wiki"`. |
| `resolved` | string | no |  | Resolved. Resolve or reopen the comment. Leave empty to keep its state. One of `"true"`, `"false"`. |

Output fields:

- `id`: ID
- `status`: Status
- `title`: Title
- `pageId`: Page ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `version.contributorIds`: Contributor IDs
- `resolutionStatus`: Resolution Status
- `resolutionLastModifierId`: Resolution Last Modifier ID
- `resolutionLastModifiedAt`: Resolution Last Modified At (datetime)
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `properties`: Properties
- `properties.inlineMarkerRef`: Inline Marker Ref
- `properties.inlineOriginalSelection`: Inline Original Selection
- `properties.inline-original-selection`: Inline Original Selection
- `properties.inline-marker-ref`: Inline Marker Ref
- `_links`: Links
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)

### `confluence_update_page_property`

**Update Page Property.** Replaces the JSON value of an existing content property on a Confluence page, saving it as the next version; the key is kept unless you set a new one. Get the property ID from List Page Properties. Idempotent: setting the same value again leaves it unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `propertyId` | string | yes |  | Property ID. Numeric content property ID, from the matching list or create property action. |
| `value` | JSON | yes |  | Property Value. New JSON object or array; replaces the current value. |
| `key` | string | no |  | Property Key. New key. Leave empty to keep the current key. |

Output fields:

- `value`: Value
- `key`: Key
- `id`: ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)

### `confluence_update_page_title`

**Update Page Title.** Changes only the title of a Confluence page, leaving its body untouched. Use Update Page to change the body or status too. Idempotent: setting the same title again leaves the page unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `title` | string | yes |  | Title. New page title. |
| `status` | string | no |  | Status. Whether the page is published (current) or a draft. Defaults to current. One of `"current"`, `"draft"`. |

Output fields:

- `authorId`: Author ID
- `parentType`: Parent Type
- `parentId`: Parent ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `lastOwnerId`: Last Owner ID
- `position`: Position (number)
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `id`: ID
- `spaceId`: Space ID
- `status`: Status
- `body`: Body
- `title`: Title
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `confluence_update_page`

**Update Page.** Updates a Confluence page by ID, changing only the title, body, status or parent you set; everything else is kept. It reads the current version and saves the next one, so a concurrent edit between the read and the save is overwritten. Use Update Page Title to rename only, and Move Page to reposition among siblings. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. Numeric page ID, from List Pages, Search Content or the page URL. |
| `title` | string | no |  | Title. New title. Leave empty to keep the current one. |
| `body` | string | no |  | Body. New body in the selected format; replaces the whole body. Leave empty to keep the current one. |
| `bodyFormat` | string | no | `"storage"` | Body Format. Format of Body. Defaults to storage (XHTML). One of `"storage"`, `"atlas_doc_format"`, `"wiki"`. |
| `status` | string | no |  | Status. Published (current) or draft. Leave empty to keep the current status. One of `"current"`, `"draft"`. |
| `parentId` | string | no |  | Parent Page ID. Move the page under this parent page. Leave empty to keep the current parent. |
| `versionMessage` | string | no |  | Version Message. Optional note describing this change. |

Output fields:

- `authorId`: Author ID
- `parentType`: Parent Type
- `parentId`: Parent ID
- `ownerId`: Owner ID
- `createdAt`: Created At (datetime)
- `lastOwnerId`: Last Owner ID
- `position`: Position (number)
- `id`: ID
- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `spaceId`: Space ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `status`: Status
- `title`: Title
- `_links`: Links
- `_links.editui`: Edit UI Path
- `_links.webui`: Web UI Path
- `_links.edituiv2`: Edit UI Path (v2)
- `_links.tinyui`: Short Link Path
- `_links.base`: Site Base URL (url)

### `confluence_update_space_property`

**Update Space Property.** Replaces the JSON value of an existing content property on a Confluence space, saving it as the next version; the key cannot be changed. Get the property ID from List Space Properties. Idempotent: setting the same value again leaves it unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space ID. Numeric space ID (not the space key), from List Spaces or Get Space. |
| `propertyId` | string | yes |  | Property ID. Numeric content property ID, from the matching list or create property action. |
| `value` | JSON | yes |  | Property Value. New JSON object or array; replaces the current value. |

Output fields:

- `id`: ID
- `key`: Key
- `value`: Value
- `createdAt`: Created At (datetime)
- `authorId`: Author ID
- `version`: Version
- `version.createdAt`: Created At (datetime)
- `version.authorId`: Author ID
- `version.number`: Number (number)
- `version.message`: Message

### `confluence_update_space`

**Update Space.** Updates a Confluence space identified by its key, changing only the name, description, homepage or status you set. Needs space admin. Idempotent: repeating the same update leaves the space unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceKey` | string | yes |  | Space Key. Space key such as "DOCS" (not the numeric ID), from List Spaces or Get Space. |
| `name` | string | no |  | Name. New name. Leave empty to keep it. |
| `description` | string | no |  | Description. New plain-text description. Leave empty to keep it. |
| `homepageId` | string | no |  | Homepage ID. Page to make the space homepage. Leave empty to keep it. |
| `status` | string | no |  | Status. Archive or restore the space. Leave empty to keep it. One of `"current"`, `"archived"`. |

Output fields:

- `id`: ID (number)
- `ari`: ARI
- `key`: Key
- `alias`: Alias
- `name`: Name
- `description`: Description
- `description.plain`: Plain
- `description.plain.value`: Value
- `description.plain.representation`: Representation
- `description.plain.embeddedContent`: Embedded Content
- `homepage`: Homepage
- `homepage.id`: ID
- `homepage.type`: Type
- `homepage.ari`: ARI
- `homepage.base64EncodedAri`: Base64 Encoded ARI
- `homepage.status`: Status
- `homepage.title`: Title
- `homepage.macroRenderedOutput`: Macro Rendered Output
- `homepage.extensions`: Extensions
- `homepage.extensions.position`: Position (number)
- `homepage._links`: Links
- `homepage._links.self`: API URL
- `homepage._links.tinyui`: Short Link Path
- `homepage._links.editui`: Edit UI Path
- `homepage._links.webui`: Web UI Path
- `homepage._links.edituiv2`: Edit UI Path (v2)
- `type`: Type
- `permissions`: Permissions
- `permissions[].id`: ID (number)
- `permissions[].subjects`: Subjects
- `permissions[].subjects.user`: User
- `permissions[].subjects.user.results`: Results
- `permissions[].subjects.user.results[].type`: Type
- `permissions[].subjects.user.results[].accountId`: Account ID
- `permissions[].subjects.user.results[].accountType`: Account Type
- `permissions[].subjects.user.results[].email`: Email (email)
- `permissions[].subjects.user.results[].publicName`: Public Name
- `permissions[].subjects.user.results[].profilePicture`: Profile Picture
- `permissions[].subjects.user.results[].displayName`: Display Name
- `permissions[].subjects.user.results[].isExternalCollaborator`: Is External Collaborator (boolean)
- `permissions[].subjects.user.results[].isGuest`: Is Guest (boolean)
- `permissions[].subjects.user.results[].accountStatus`: Account Status
- `permissions[].subjects.user.results[]._links`: Links
- `permissions[].subjects.user.results[].locale`: Locale
- `permissions[].subjects.user.size`: Size (number)
- `permissions[].subjects.group`: Group
- `permissions[].subjects.group.results`: Results
- `permissions[].subjects.group.results[].id`: ID
- `permissions[].subjects.group.results[].name`: Name
- `permissions[].subjects.group.results[].resourceAri`: Resource ARI
- `permissions[].subjects.group.results[].type`: Type
- `permissions[].subjects.group.results[]._links`: Links
- `permissions[].subjects.group.size`: Size (number)
- `permissions[].operation`: Operation
- `permissions[].operation.operation`: Operation
- `permissions[].operation.targetType`: Target Type
- `permissions[].anonymousAccess`: Anonymous Access (boolean)
- `permissions[].unlicensedAccess`: Unlicensed Access (boolean)
- `status`: Status
- `_links`: Links
- `_links.context`: Context
- `_links.self`: API URL
- `_links.collection`: Collection
- `_links.webui`: Web UI Path
- `_links.base`: Site Base URL (url)

### `confluence_update_task`

**Update Task.** Marks a Confluence inline task complete or incomplete, keeping its other fields. Get the task ID from List Tasks. Idempotent: setting the same status again leaves the task unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `taskId` | string | yes |  | Task ID. Numeric task ID, from List Tasks. |
| `status` | string | yes |  | Status. One of `"complete"`, `"incomplete"`. |

Output fields:

- `pageId`: Page ID
- `assignedTo`: Assigned To
- `dueAt`: Due At (datetime)
- `updatedAt`: Updated At (datetime)
- `completedAt`: Completed At (datetime)
- `completedBy`: Completed By
- `localId`: Local ID
- `createdAt`: Created At (datetime)
- `id`: ID
- `spaceId`: Space ID
- `body`: Body
- `body.storage`: Storage
- `body.storage.representation`: Representation
- `body.storage.value`: Value
- `status`: Status
- `createdBy`: Created By

### `confluence_update_whiteboard_property`

**Update Whiteboard Property.** Replaces the JSON value of an existing content property on a Confluence whiteboard, saving it as the next version; the key is kept unless you set a new one. Get the property ID from List Whiteboard Properties. Idempotent: setting the same value again leaves it unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `whiteboardId` | string | yes |  | Whiteboard ID. Numeric whiteboard ID, from Create Whiteboard or List Child Content. |
| `propertyId` | string | yes |  | Property ID. Numeric content property ID, from the matching list or create property action. |
| `value` | JSON | yes |  | Property Value. New JSON object or array; replaces the current value. |
| `key` | string | no |  | Property Key. New key. Leave empty to keep the current key. |

Output fields:

- `version`: Version
- `version.number`: Number (number)
- `version.message`: Message
- `version.minorEdit`: Minor Edit (boolean)
- `version.authorId`: Author ID
- `version.createdAt`: Created At (datetime)
- `value`: Value
- `key`: Key
- `id`: ID

### `confluence_upload_attachment`

**Upload Attachment.** Uploads a file as an attachment to a Confluence page or blog post. Uploading a file whose name already exists on that page fails; the response lists the new attachment with its ID. Not idempotent: each call uploads again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contentId` | string | yes |  | Page or Blog Post ID. Numeric ID of the page or blog post to attach to, from List Pages or List Blog Posts. |
| `file` | file | yes |  | File. Files are not supported; an action that needs one fails. |
| `comment` | string | no |  | Comment. Optional comment for this attachment version. |
| `minorEdit` | boolean | no | `true` | Minor Edit. Do not notify watchers about the upload. Defaults to true. |

Output fields:

- `results`: Results
- `results[].id`: ID
- `results[].type`: Type
- `results[].ari`: ARI
- `results[].base64EncodedAri`: Base64 Encoded ARI
- `results[].status`: Status
- `results[].title`: Title
- `results[].version`: Version
- `results[].version.by`: By
- `results[].version.by.type`: Type
- `results[].version.by.accountId`: Account ID
- `results[].version.by.accountType`: Account Type
- `results[].version.by.email`: Email (email)
- `results[].version.by.publicName`: Public Name
- `results[].version.by.profilePicture`: Profile Picture
- `results[].version.by.profilePicture.path`: Path
- `results[].version.by.profilePicture.width`: Width (number)
- `results[].version.by.profilePicture.height`: Height (number)
- `results[].version.by.profilePicture.isDefault`: Is Default (boolean)
- `results[].version.by.displayName`: Display Name
- `results[].version.by.isExternalCollaborator`: Is External Collaborator (boolean)
- `results[].version.by.isGuest`: Is Guest (boolean)
- `results[].version.by.locale`: Locale
- `results[].version.by.accountStatus`: Account Status
- `results[].version.by._links`: Links
- `results[].version.by._links.self`: API URL
- `results[].version.when`: When (datetime)
- `results[].version.friendlyWhen`: Friendly When
- `results[].version.number`: Number (number)
- `results[].version.minorEdit`: Minor Edit (boolean)
- `results[].version.contentTypeModified`: Content Type Modified (boolean)
- `results[].version._links`: Links
- `results[].version._links.self`: API URL
- `results[].version.message`: Message
- `results[].container`: Container
- `results[].container.id`: ID
- `results[].container.type`: Type
- `results[].container.ari`: ARI
- `results[].container.base64EncodedAri`: Base64 Encoded ARI
- `results[].container.status`: Status
- `results[].container.title`: Title
- `results[].container.macroRenderedOutput`: Macro Rendered Output
- `results[].container._links`: Links
- `results[].container._links.self`: API URL
- `results[].container._links.tinyui`: Short Link Path
- `results[].container._links.editui`: Edit UI Path
- `results[].container._links.webui`: Web UI Path
- `results[].container._links.edituiv2`: Edit UI Path (v2)
- `results[].container.extensions`: Extensions
- `results[].container.extensions.position`: Position (number)
- `results[].macroRenderedOutput`: Macro Rendered Output
- `results[].metadata`: Metadata
- `results[].metadata.mediaType`: Media Type
- `results[].metadata.labels`: Labels
- `results[].metadata.labels.results`: Results
- `results[].metadata.labels.start`: Start (number)
- `results[].metadata.labels.limit`: Limit (number)
- `results[].metadata.labels.size`: Size (number)
- `results[].metadata.labels._links`: Links
- `results[].metadata.labels._links.next`: Next Page Path
- `results[].metadata.labels._links.self`: API URL
- `results[].metadata.comment`: Comment
- `results[].extensions`: Extensions
- `results[].extensions.mediaType`: Media Type
- `results[].extensions.fileSize`: File Size (filesize)
- `results[].extensions.mediaTypeDescription`: Media Type Description
- `results[].extensions.fileId`: File ID
- `results[].extensions.collectionName`: Collection Name
- `results[].extensions.comment`: Comment
- `results[]._links`: Links
- `results[]._links.webui`: Web UI Path
- `results[]._links.self`: API URL
- `results[]._links.download`: Download Path
- `size`: Size (number)
- `_links`: Links
- `_links.base`: Site Base URL (url)
- `_links.context`: Context

### `custom_api_call`

**Custom API Call.** Make a custom API call to a specific endpoint. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | object | yes |  | . An object whose fields depend on other inputs; the product shows them. |
| `method` | string | yes | `"GET"` | Method. One of `"GET"`, `"POST"`, `"PATCH"`, `"PUT"`, `"DELETE"`, `"HEAD"`. |
| `headers` | object | no |  | Headers. Authorization headers are injected automatically from your connection. |
| `queryParams` | object | no |  | Query Parameters. Appended to the URL as ?key=value. |
| `body_type` | string | no | `"none"` | Body Type. A value the product loads from the provider, such as an id; write the value itself. |
| `body` | object | no |  | Body. An object whose fields depend on other inputs; the product shows them. |
| `response_is_binary` | boolean | no | `false` | Response is Binary. Enable for files like PDFs, images, etc. |
| `failsafe` | boolean | no |  | Return Error as Output. On a failed request, output the error instead of failing the step. |
| `timeout` | number | no |  | Timeout. Seconds to wait for a response. Empty: up to the flow limit (10 min). |
| `followRedirects` | boolean | no | `false` | Follow redirects. Follow 3xx redirects instead of returning them as the response. |
