# Microsoft SharePoint

No description.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-microsoft-sharepoint'
```

Categories: CONTENT_AND_FILES. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> If you'd like to use your own custom Azure app instead of the default app, follow the [Azure app creation guide](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app#register-an-application),
> set the **Redirect URI** to {{redirectUrl}} and add the following **Microsoft Graph (Delegated) permissions** under **API permissions**:
> - Sites.Read.All
> - Sites.ReadWrite.All
> - Sites.Manage.All
> - Files.ReadWrite.All
> - openid
> - email
> - profile
> - offline_access

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cloud` | string | yes | `"login.microsoftonline.com"` | Cloud Environment. Select your Microsoft cloud environment. One of `"login.microsoftonline.com"`, `"login.microsoftonline.us"`. |

## Actions

### `microsoft_sharepoint_create_folder`

**Create Folder.** Creates a folder at a given path inside a SharePoint document library (drive), creating it relative to a parent folder path or the drive root. Use to provision a destination folder before uploading or moving files. Requires the target site and drive; the folder is keyed on its path, so re-running with the same path leaves the existing folder in place rather than producing a duplicate. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `driveId` | string | yes |  | Drive. A value the product loads from the provider, such as an id; write the value itself. |
| `parentFolder` | string | yes | `"/"` | Parent Folder. Parent folder,like "/demo/" or "/docs/assignment/".Leave it default if you want to create folder at the root (**/**) level. |
| `folderName` | string | yes |  | Folder Name. |

Output fields:

- `id`: ID
- `name`: Name
- `createdDateTime`: Created (datetime)
- `lastModifiedDateTime`: Last Modified (datetime)
- `size`: Size (filesize)
- `webUrl`: Web URL (url)
- `eTag`: ETag
- `isAuthoritative`: Is Authoritative (boolean)
- `createdBy`: Created By
- `createdBy.application`: Application
- `createdBy.application.id`: ID
- `createdBy.application.displayName`: Display Name
- `createdBy.user`: User
- `createdBy.user.id`: ID
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `fileSystemInfo`: File System Info
- `fileSystemInfo.createdDateTime`: Created (datetime)
- `fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `folder`: Folder
- `folder.childCount`: Child Count (number)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.application`: Application
- `lastModifiedBy.application.id`: ID
- `lastModifiedBy.application.displayName`: Display Name
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.id`: ID
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.id`: ID
- `parentReference.name`: Name
- `parentReference.driveId`: Drive ID
- `parentReference.driveType`: Drive Type
- `parentReference.path`: Path
- `parentReference.siteId`: Site ID
- `shared`: Shared
- `shared.scope`: Scope

### `microsoft_sharepoint_create_list`

**Create List.** Creates a new SharePoint list (with a display name and description) on a given site. Use when an agent needs a fresh list to hold structured items. Not idempotent: each call creates another list even if one with the same name already exists. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `displayName` | string | yes |  | List Name. |
| `description` | string | yes |  | List Description. |

Output fields:

- `id`: ID
- `createdDateTime`: Created (datetime)
- `eTag`: ETag
- `lastModifiedDateTime`: Last Modified (datetime)
- `['@odata.etag']`: ETag
- `webUrl`: Web URL (url)
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `list`: List
- `list.contentTypesEnabled`: Content Types Enabled (boolean)
- `list.hidden`: Hidden (boolean)
- `list.template`: Template
- `parentReference`: Parent Reference
- `parentReference.siteId`: Site ID

### `microsoft_sharepoint_create_list_item`

**Create List Item.** Adds a new item (row) to a SharePoint list on a given site, setting the list column field values you provide. Use to record a new entry in an existing list. Not idempotent: each call appends another item, so repeating it creates duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List. A value the product loads from the provider, such as an id; write the value itself. |
| `listColumns` | object | yes |  | List Columns. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: ID
- `createdDateTime`: Created (datetime)
- `eTag`: ETag
- `lastModifiedDateTime`: Last Modified (datetime)
- `['@odata.etag']`: ETag
- `webUrl`: Web URL (url)
- `contentType`: Content Type
- `contentType.id`: ID
- `contentType.name`: Name
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: ID
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `fields`: Fields
- `fields.id`: ID
- `fields.AppAuthorLookupId`: App Author ID
- `fields.AppEditorLookupId`: App Editor ID
- `fields.Attachments`: Attachments (boolean)
- `fields.AuthorLookupId`: Author ID
- `fields._ComplianceFlags`: Compliance Flags
- `fields._ComplianceTag`: Compliance Tag
- `fields._ComplianceTagUserId`: Compliance Tag User ID
- `fields._ComplianceTagWrittenTime`: Compliance Tag Written Time
- `fields.Created`: Created (datetime)
- `fields.Edit`: Edit
- `fields.EditorLookupId`: Editor ID
- `fields.FolderChildCount`: Folder Child Count
- `fields.ItemChildCount`: Item Child Count
- `fields.Modified`: Modified (datetime)
- `fields.['@odata.etag']`: ETag
- `fields.Title`: Title
- `fields._UIVersionString`: Version
- `fields.ContentType`: Content Type
- `fields.LinkTitle`: Link Title
- `fields.LinkTitleNoMenu`: Link Title (No Menu)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.application`: Application
- `lastModifiedBy.application.id`: ID
- `lastModifiedBy.application.displayName`: Display Name
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.id`: ID
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.id`: ID
- `parentReference.siteId`: Site ID

### `microsoft_sharepoint_update_list_item`

**Update List Item.** Updates the column field values of an existing item in a SharePoint list, identified by its list item ID on a given site. Use to edit a known row rather than create one. Requires a valid item ID; idempotent, since re-applying the same field values leaves the item in the same final state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List. A value the product loads from the provider, such as an id; write the value itself. |
| `listItemId` | string | yes |  | List Item. A value the product loads from the provider, such as an id; write the value itself. |
| `listColumns` | object | yes |  | List Columns. An object whose fields depend on other inputs; the product shows them. |

Output fields:

- `id`: ID
- `AppAuthorLookupId`: App Author ID
- `AppEditorLookupId`: App Editor ID
- `Attachments`: Attachments (boolean)
- `AuthorLookupId`: Author ID
- `_ComplianceFlags`: Compliance Flags
- `_ComplianceTag`: Compliance Tag
- `_ComplianceTagUserId`: Compliance Tag User ID
- `_ComplianceTagWrittenTime`: Compliance Tag Written Time
- `Created`: Created (datetime)
- `Edit`: Edit
- `EditorLookupId`: Editor ID
- `FolderChildCount`: Folder Child Count
- `ItemChildCount`: Item Child Count
- `Modified`: Modified (datetime)
- `['@odata.etag']`: ETag
- `Title`: Title
- `_UIVersionString`: Version
- `ContentType`: Content Type
- `LinkTitle`: Link Title
- `LinkTitleNoMenu`: Link Title (No Menu)

### `microsoft_sharepoint_delete_list_item`

**Delete List Item.** Permanently removes an item from a SharePoint list, identified by its list item ID on a given site. Use to clean up or retract a specific row. Destructive but idempotent: once the item is gone, repeating the call with the same ID leaves the list unchanged. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List. A value the product loads from the provider, such as an id; write the value itself. |
| `listItemId` | string | yes |  | List Item. A value the product loads from the provider, such as an id; write the value itself. |

### `microsoft_sharepoint_search_list_item`

**Find List Item.** Looks up items in a SharePoint list by exact Title match on a given site, returning the matching items with their fields. Use to resolve a list item ID (or confirm existence) before updating or deleting it. Read-only and idempotent; matches only the Title column, not arbitrary fields. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `listId` | string | yes |  | List. A value the product loads from the provider, such as an id; write the value itself. |
| `searchValue` | string | yes |  | Title. Item title to search. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].createdDateTime`: Created (datetime)
- `value[].eTag`: ETag
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].['@odata.etag']`: ETag
- `value[].webUrl`: Web URL (url)
- `value[].contentType`: Content Type
- `value[].contentType.id`: ID
- `value[].contentType.name`: Name
- `value[].createdBy`: Created By
- `value[].createdBy.user`: User
- `value[].createdBy.user.id`: ID
- `value[].createdBy.user.displayName`: Display Name
- `value[].createdBy.user.email`: Email (email)
- `value[].fields`: Fields
- `value[].fields.id`: ID
- `value[].fields.AppAuthorLookupId`: App Author ID
- `value[].fields.AppEditorLookupId`: App Editor ID
- `value[].fields.Attachments`: Attachments (boolean)
- `value[].fields.AuthorLookupId`: Author ID
- `value[].fields._ComplianceFlags`: Compliance Flags
- `value[].fields._ComplianceTag`: Compliance Tag
- `value[].fields._ComplianceTagUserId`: Compliance Tag User ID
- `value[].fields._ComplianceTagWrittenTime`: Compliance Tag Written Time
- `value[].fields.Created`: Created (datetime)
- `value[].fields.Edit`: Edit
- `value[].fields.EditorLookupId`: Editor ID
- `value[].fields.FolderChildCount`: Folder Child Count
- `value[].fields.ItemChildCount`: Item Child Count
- `value[].fields.Modified`: Modified (datetime)
- `value[].fields.['@odata.etag']`: ETag
- `value[].fields.Title`: Title
- `value[].fields._UIVersionString`: Version
- `value[].fields.ContentType`: Content Type
- `value[].fields.LinkTitle`: Link Title
- `value[].fields.LinkTitleNoMenu`: Link Title (No Menu)
- `value[].lastModifiedBy`: Last Modified By
- `value[].lastModifiedBy.application`: Application
- `value[].lastModifiedBy.application.id`: ID
- `value[].lastModifiedBy.application.displayName`: Display Name
- `value[].lastModifiedBy.user`: User
- `value[].lastModifiedBy.user.id`: ID
- `value[].lastModifiedBy.user.displayName`: Display Name
- `value[].lastModifiedBy.user.email`: Email (email)
- `value[].parentReference`: Parent Reference
- `value[].parentReference.id`: ID
- `value[].parentReference.siteId`: Site ID

### `microsoft_sharepoint_upload_file`

**Upload File.** Uploads file content to a SharePoint document library (drive), placing it under a parent folder path with the file name you specify. Files over 250 MB are uploaded in chunks automatically. Use to push a file (from a prior step or URL) into a site. Idempotent on the target path: uploading the same name to the same folder replaces the existing file rather than creating a duplicate. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `driveId` | string | yes |  | Drive. A value the product loads from the provider, such as an id; write the value itself. |
| `file` | file | yes |  | File. The file or url you want to upload. Files are not supported; an action that needs one fails. |
| `parentFolder` | string | yes | `"/"` | Parent Folder. Parent folder, like "/demo/" or "/docs/assignment/".Leave it default if you want to create folder at the root (**CHANGE THIS BACK//**) level. |
| `fileName` | string | yes |  | File Name. |

Output fields:

- `id`: ID
- `name`: Name
- `createdDateTime`: Created (datetime)
- `lastModifiedDateTime`: Last Modified (datetime)
- `size`: Size (filesize)
- `webUrl`: Web URL (url)
- `cTag`: CTag
- `eTag`: ETag
- `isAuthoritative`: Is Authoritative (boolean)
- `['@microsoft.graph.downloadUrl']`: Download URL (url)
- `createdBy`: Created By
- `createdBy.application`: Application
- `createdBy.application.id`: ID
- `createdBy.application.displayName`: Display Name
- `createdBy.user`: User
- `createdBy.user.id`: ID
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `file`: File
- `file.mimeType`: MIME Type
- `file.hashes`: Hashes
- `file.hashes.quickXorHash`: Quick XOR Hash
- `fileSystemInfo`: File System Info
- `fileSystemInfo.createdDateTime`: Created (datetime)
- `fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.application`: Application
- `lastModifiedBy.application.id`: ID
- `lastModifiedBy.application.displayName`: Display Name
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.id`: ID
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.id`: ID
- `parentReference.name`: Name
- `parentReference.driveId`: Drive ID
- `parentReference.driveType`: Drive Type
- `parentReference.path`: Path
- `parentReference.siteId`: Site ID
- `shared`: Shared
- `shared.scope`: Scope

### `microsoft_sharepoint_publish_page`

**Publish Page.** Publishes a SharePoint site page by its page ID on a given site, making the latest version visible to all users (auto-checking it in if needed). Use to make page edits live. Idempotent: re-publishing an already-published page leaves it published. A page awaiting an approval flow will not publish until approval completes. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `pageId` | string | yes |  | Page. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `message`: Message
- `pageId`: Page ID
- `siteId`: Site ID
- `success`: Success (boolean)

### `microsoft_sharepoint_copy_item`

**Copy File or Folder (Across Sites).** Copies a file or folder from one SharePoint site/drive to a destination site, drive, and folder within the same tenant, optionally renaming the copy. Use to duplicate content across sites; for same-site copies use the within-site variant. The conflict behavior (fail, replace, or rename) controls what happens on a name clash. Not idempotent: each run produces another copy (rename mode) or overwrites the target (replace mode). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `driveId` | string | yes |  | Drive. A value the product loads from the provider, such as an id; write the value itself. |
| `itemId` | string | yes |  | Source File or Folder. A value the product loads from the provider, such as an id; write the value itself. |
| `destination_site_id` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `destination_drive_id` | string | yes |  | Destination Drive. A value the product loads from the provider, such as an id; write the value itself. |
| `destination_folder_id` | string | no |  | Destination Folder. The folder to copy the item into. Defaults to the root of the drive. A value the product loads from the provider, such as an id; write the value itself. |
| `new_name` | string | no |  | New Name (Optional). A new name for the copied item. If not provided, the original name is used. |
| `conflict_behavior` | string | yes | `"fail"` | Conflict Behavior. Action to take if a file with the same name already exists. One of `"fail"`, `"replace"`, `"rename"`. |

Output fields:

- `resourceId`: Resource ID
- `status`: Status
- `success`: Success (boolean)

### `microsoft_sharepoint_copy_item_within_site`

**Copy File or Folder (Within Site).** Copies a file or folder to another folder within the same SharePoint site and drive, optionally renaming the copy; select the root to copy to the drive top level. Use for same-site duplication; for cross-site copies use the across-sites variant. The conflict behavior (fail, replace, or rename) controls name clashes. Not idempotent: each run produces another copy (rename mode) or overwrites the target (replace mode). Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `driveId` | string | yes |  | Drive. A value the product loads from the provider, such as an id; write the value itself. |
| `itemId` | string | yes |  | Source File or Folder. A value the product loads from the provider, such as an id; write the value itself. |
| `destinationFolderId` | string | yes |  | Destination Folder. The folder to copy the item into. Select "Root" to copy to the top level of the drive. A value the product loads from the provider, such as an id; write the value itself. |
| `newName` | string | no |  | New Name (Optional). A new name for the copied item. If not provided, the original name is used. |
| `conflictBehavior` | string | yes | `"fail"` | Conflict Behavior. Action to take if a file with the same name already exists in the destination. One of `"fail"`, `"replace"`, `"rename"`. |

Output fields:

- `resourceId`: Resource ID
- `status`: Status
- `success`: Success (boolean)

### `microsoft_sharepoint_move_file`

**Move File.** Moves a file to a different folder within the same SharePoint drive, optionally renaming it in the process; select the root to move to the drive top level. Use to relocate an existing file rather than copy it. Idempotent: moving a file already at the destination (with the same name) leaves it where it is. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `driveId` | string | yes |  | Drive. A value the product loads from the provider, such as an id; write the value itself. |
| `fileId` | string | yes |  | File to Move. The file you want to move. A value the product loads from the provider, such as an id; write the value itself. |
| `destinationFolderId` | string | yes |  | Destination Folder. The folder to move the file into. Select "Root" to move to the top level of the drive. A value the product loads from the provider, such as an id; write the value itself. |
| `newName` | string | no |  | New Name (Optional). Provide a new name to rename the file during the move. |

Output fields:

- `message`: Message
- `success`: Success (boolean)
- `item`: Item
- `item.id`: ID
- `item.name`: Name
- `item.createdDateTime`: Created (datetime)
- `item.lastModifiedDateTime`: Last Modified (datetime)
- `item.size`: Size (filesize)
- `item.webUrl`: Web URL (url)
- `item.cTag`: CTag
- `item.eTag`: ETag
- `item.isAuthoritative`: Is Authoritative (boolean)
- `item.['@microsoft.graph.downloadUrl']`: Download URL (url)
- `item.createdBy`: Created By
- `item.createdBy.application`: Application
- `item.createdBy.application.id`: ID
- `item.createdBy.application.displayName`: Display Name
- `item.createdBy.user`: User
- `item.createdBy.user.id`: ID
- `item.createdBy.user.displayName`: Display Name
- `item.createdBy.user.email`: Email (email)
- `item.file`: File
- `item.file.mimeType`: MIME Type
- `item.file.hashes`: Hashes
- `item.file.hashes.quickXorHash`: Quick XOR Hash
- `item.fileSystemInfo`: File System Info
- `item.fileSystemInfo.createdDateTime`: Created (datetime)
- `item.fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `item.lastModifiedBy`: Last Modified By
- `item.lastModifiedBy.application`: Application
- `item.lastModifiedBy.application.id`: ID
- `item.lastModifiedBy.application.displayName`: Display Name
- `item.lastModifiedBy.user`: User
- `item.lastModifiedBy.user.id`: ID
- `item.lastModifiedBy.user.displayName`: Display Name
- `item.lastModifiedBy.user.email`: Email (email)
- `item.parentReference`: Parent Reference
- `item.parentReference.id`: ID
- `item.parentReference.name`: Name
- `item.parentReference.driveId`: Drive ID
- `item.parentReference.driveType`: Drive Type
- `item.parentReference.path`: Path
- `item.parentReference.siteId`: Site ID
- `item.shared`: Shared
- `item.shared.scope`: Scope

### `microsoft_sharepoint_find_file`

**Find File.** Locates files in a SharePoint document library (drive) on a given site, either by exact path from the drive root or by keyword search on the file name (optionally scoped to a folder). Use to resolve a file ID/metadata before downloading, moving, or copying. Read-only and idempotent; path mode returns an empty result rather than erroring when the file is missing. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `driveId` | string | yes |  | Drive. A value the product loads from the provider, such as an id; write the value itself. |
| `findMethod` | string | yes | `"search"` | Find Method. Choose how to find the file. One of `"path"`, `"search"`. |
| `filePath` | string | no |  | File Path. The exact path to the file from the drive's root. **Required if finding by path.** Example: `Documents/Reports/Q1-Report.docx`. |
| `searchQuery` | string | no |  | Search Query. The file name or keyword to search for. **Required if searching by name.** Example: `Q1-Report.docx`. |
| `searchFolderId` | string | no |  | Folder to Search In (Optional). The folder to search within. If not specified, the entire drive will be searched. **Only applies when searching by name.**. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `files`: Files
- `files[].id`: ID
- `files[].name`: Name
- `files[].createdDateTime`: Created (datetime)
- `files[].lastModifiedDateTime`: Last Modified (datetime)
- `files[].size`: Size (filesize)
- `files[].webUrl`: Web URL (url)
- `files[].cTag`: CTag
- `files[].eTag`: ETag
- `files[].isAuthoritative`: Is Authoritative (boolean)
- `files[].['@microsoft.graph.downloadUrl']`: Download URL (url)
- `files[].['@microsoft.graph.downloadUrlNoAuth']`: Download URL (No Auth) (url)
- `files[].createdBy`: Created By
- `files[].createdBy.user`: User
- `files[].createdBy.user.id`: ID
- `files[].createdBy.user.displayName`: Display Name
- `files[].createdBy.user.email`: Email (email)
- `files[].file`: File
- `files[].file.fileExtension`: File Extension
- `files[].file.mimeType`: MIME Type
- `files[].file.hashes`: Hashes
- `files[].file.hashes.quickXorHash`: Quick XOR Hash
- `files[].fileSystemInfo`: File System Info
- `files[].fileSystemInfo.createdDateTime`: Created (datetime)
- `files[].fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `files[].lastModifiedBy`: Last Modified By
- `files[].lastModifiedBy.user`: User
- `files[].lastModifiedBy.user.id`: ID
- `files[].lastModifiedBy.user.displayName`: Display Name
- `files[].lastModifiedBy.user.email`: Email (email)
- `files[].parentReference`: Parent Reference
- `files[].parentReference.id`: ID
- `files[].parentReference.name`: Name
- `files[].parentReference.driveId`: Drive ID
- `files[].parentReference.driveType`: Drive Type
- `files[].parentReference.path`: Path
- `files[].parentReference.siteId`: Site ID
- `files[].shared`: Shared
- `files[].shared.scope`: Scope

### `microsoft_sharepoint_get_folder_contents`

**Get Folder Contents.** Lists the immediate files and subfolders of a folder in a SharePoint document library (drive) on a given site, with optional paging, field selection, sorting, and inclusion of custom SharePoint column metadata. Use to enumerate or browse a folder one level deep. Read-only and idempotent; returns one page (default 200 items) with an @odata.nextLink for further pages. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `driveId` | string | yes |  | Drive. A value the product loads from the provider, such as an id; write the value itself. |
| `folderId` | string | yes |  | Folder. The folder whose contents you want to list. Select "Root Folder" for the top-level folder. A value the product loads from the provider, such as an id; write the value itself. |
| `includeCustomFields` | boolean | no | `false` | Include Custom Metadata. Check this to include SharePoint-specific metadata (custom columns). This may slow down the request. |
| `top` | number | no |  | Page Size. The maximum number of items to return. The API default is 200. If more items exist, the output will contain a field `@odata.nextLink` that you can use in a custom API call to get the next page. |
| `select` | string | no |  | Select Fields (Optional). A comma-separated list of properties to return. Example: `id,name,size,webUrl`. |
| `orderby` | string | no |  | Order By (Optional). Specifies how to sort the returned items. Example: `name asc` or `lastModifiedDateTime desc`. |

Output fields:

- `[].id`: ID
- `[].name`: Name
- `[].createdDateTime`: Created (datetime)
- `[].lastModifiedDateTime`: Last Modified (datetime)
- `[].size`: Size (filesize)
- `[].webUrl`: Web URL (url)
- `[].cTag`: CTag
- `[].eTag`: ETag
- `[].isAuthoritative`: Is Authoritative (boolean)
- `[].['@microsoft.graph.downloadUrl']`: Download URL (url)
- `[].['@microsoft.graph.downloadUrlNoAuth']`: Download URL (No Auth) (url)
- `[].createdBy`: Created By
- `[].createdBy.user`: User
- `[].createdBy.user.id`: ID
- `[].createdBy.user.displayName`: Display Name
- `[].createdBy.user.email`: Email (email)
- `[].file`: File
- `[].file.fileExtension`: File Extension
- `[].file.mimeType`: MIME Type
- `[].file.hashes`: Hashes
- `[].file.hashes.quickXorHash`: Quick XOR Hash
- `[].fileSystemInfo`: File System Info
- `[].fileSystemInfo.createdDateTime`: Created (datetime)
- `[].fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `[].lastModifiedBy`: Last Modified By
- `[].lastModifiedBy.user`: User
- `[].lastModifiedBy.user.id`: ID
- `[].lastModifiedBy.user.displayName`: Display Name
- `[].lastModifiedBy.user.email`: Email (email)
- `[].parentReference`: Parent Reference
- `[].parentReference.id`: ID
- `[].parentReference.name`: Name
- `[].parentReference.driveId`: Drive ID
- `[].parentReference.driveType`: Drive Type
- `[].parentReference.path`: Path
- `[].parentReference.siteId`: Site ID
- `[].shared`: Shared
- `[].shared.scope`: Scope

### `microsoft_sharepoint_get_site_information`

**Get Site Information.** Fetches metadata for a single SharePoint site by its site ID (title, URL, description, and similar properties), with optional field selection. Use to inspect or confirm site details once you have its ID. Read-only and idempotent. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site. A value the product loads from the provider, such as an id; write the value itself. |
| `select` | string | no |  | Select Fields (Optional). A comma-separated list of properties to return. If left blank, all default properties are returned. Example: `id,displayName,webUrl,description`. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `createdDateTime`: Created (datetime)
- `lastModifiedDateTime`: Last Modified (datetime)
- `root`: Root
- `webUrl`: Web URL (url)
- `siteCollection`: Site Collection
- `siteCollection.hostname`: Hostname

### `microsoft_sharepoint_find_site`

**Find Site.** Searches SharePoint sites across the tenant by a name keyword and returns matching sites with their IDs, names, and URLs. Use as the entry point to resolve a site ID needed by other SharePoint actions. Read-only and idempotent. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `searchTerm` | string | yes |  | Site Name. The name or keyword to search for. |

Output fields:

- `sites`: Sites
- `sites[].id`: ID
- `sites[].name`: Name
- `sites[].displayName`: Display Name
- `sites[].webUrl`: Web URL (url)

### `microsoft_sharepoint_get_file_activity_stats`

**Get File Activity Stats.** Gets activity counts (views, edits, deletes and more, with action and actor counts) on a file or folder for each day, week or month in a date range, one page of intervals at a time. Daily counts cover at most 90 days. Use Get File Analytics for all-time or last-seven-days totals; List Folder Children, Find File or Search return the item ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `startDateTime` | string | yes |  | Start Date Time. Start of the range, as an ISO 8601 date or date-time like "2026-01-01" or "2026-01-01T00:00:00Z". |
| `endDateTime` | string | yes |  | End Date Time. End of the range, as an ISO 8601 date or date-time like "2026-01-31" or "2026-01-31T00:00:00Z". |
| `interval` | string | yes |  | Interval. Length of each aggregation bucket: "day", "week" or "month". One of `"day"`, `"week"`, `"month"`. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].aggregationInterval`: Aggregation Interval
- `value[].endDateTime`: End (datetime)
- `value[].startDateTime`: Start (datetime)
- `value[].incompleteData`: Incomplete Data
- `value[].incompleteData.notSupported`: Not Supported (boolean)
- `value[].incompleteData.resultsPending`: Results Pending (boolean)
- `value[].incompleteData.wasThrottled`: Was Throttled (boolean)

### `microsoft_sharepoint_get_file_analytics`

**Get File Analytics.** Gets how many times a file or folder was viewed and by how many people, for all time or the last seven days. Use Get File Activity Stats for a custom date range; List Folder Children, Find File or Search return the item ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `period` | string | no | `"allTime"` | Period. Time range of the stats: "allTime" or "lastSevenDays". Defaults to "allTime". One of `"allTime"`, `"lastSevenDays"`. |

Output fields:

- `aggregationInterval`: Aggregation Interval
- `endDateTime`: End (datetime)
- `isTrending`: Is Trending (boolean)
- `startDateTime`: Start (datetime)
- `access`: Access
- `access.actionCount`: Action Count (number)
- `access.actorCount`: Actor Count (number)
- `access.timeSpentInSeconds`: Time Spent (duration)
- `incompleteData`: Incomplete Data
- `incompleteData.missingDataBeforeDateTime`: Missing Data Before (datetime)
- `incompleteData.notSupported`: Not Supported (boolean)
- `incompleteData.resultsPending`: Results Pending (boolean)
- `incompleteData.wasThrottled`: Was Throttled (boolean)

### `microsoft_sharepoint_get_list_item_activity_stats`

**Get List Item Activity Stats.** Gets activity counts (views, edits, deletes and more, with action and actor counts) on a SharePoint list item for each day, week or month in a date range, one page of intervals at a time. Daily counts cover at most 90 days. Use Get List Item Analytics for all-time or last-seven-days totals. Takes the numeric item ID from List List Items (or the listItemUniqueId GUID) and looks up the GUID that analytics needs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | List Item ID. ID of the list item, a number like "12" sent as text. Use List List Items to find it. |
| `startDateTime` | string | yes |  | Start Date Time. Start of the range, as an ISO 8601 date or date-time like "2026-01-01" or "2026-01-01T00:00:00Z". |
| `endDateTime` | string | yes |  | End Date Time. End of the range, as an ISO 8601 date or date-time like "2026-01-31" or "2026-01-31T00:00:00Z". |
| `interval` | string | yes |  | Interval. Length of each aggregation bucket: "day", "week" or "month". One of `"day"`, `"week"`, `"month"`. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].aggregationInterval`: Aggregation Interval
- `value[].endDateTime`: End (datetime)
- `value[].startDateTime`: Start (datetime)
- `value[].incompleteData`: Incomplete Data
- `value[].incompleteData.notSupported`: Not Supported (boolean)
- `value[].incompleteData.resultsPending`: Results Pending (boolean)
- `value[].incompleteData.wasThrottled`: Was Throttled (boolean)

### `microsoft_sharepoint_get_list_item_analytics`

**Get List Item Analytics.** Gets how many times a SharePoint list item was viewed and by how many people, for all time or the last seven days. Takes the numeric item ID from List List Items (or the listItemUniqueId GUID) and looks up the GUID that analytics needs. Use Get List Item Activity Stats for a custom date range. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | List Item ID. ID of the list item, a number like "12" sent as text. Use List List Items to find it. |
| `period` | string | no | `"allTime"` | Period. Time range of the stats: "allTime" or "lastSevenDays". Defaults to "allTime". One of `"allTime"`, `"lastSevenDays"`. |

Output fields:

- `aggregationInterval`: Aggregation Interval
- `endDateTime`: End (datetime)
- `startDateTime`: Start (datetime)
- `incompleteData`: Incomplete Data
- `incompleteData.notSupported`: Not Supported (boolean)
- `incompleteData.resultsPending`: Results Pending (boolean)
- `incompleteData.wasThrottled`: Was Throttled (boolean)

### `microsoft_sharepoint_get_site_activity_stats`

**Get Site Activity Stats.** Gets activity counts (views, edits, deletes and more, with action and actor counts) on a SharePoint site for each day, week or month in a date range, one page of intervals at a time. Daily counts cover at most 90 days. Use Get Site Analytics for all-time or last-seven-days totals; Find Site, Get Root Site or Get Site by Path return the site ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `startDateTime` | string | yes |  | Start Date Time. Start of the range, as an ISO 8601 date or date-time like "2026-01-01" or "2026-01-01T00:00:00Z". |
| `endDateTime` | string | yes |  | End Date Time. End of the range, as an ISO 8601 date or date-time like "2026-01-31" or "2026-01-31T00:00:00Z". |
| `interval` | string | yes |  | Interval. Length of each aggregation bucket: "day", "week" or "month". One of `"day"`, `"week"`, `"month"`. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].aggregationInterval`: Aggregation Interval
- `value[].endDateTime`: End (datetime)
- `value[].startDateTime`: Start (datetime)
- `value[].access`: Access
- `value[].access.actionCount`: Action Count (number)
- `value[].access.actorCount`: Actor Count (number)
- `value[].access.timeSpentInSeconds`: Time Spent (duration)
- `value[].incompleteData`: Incomplete Data
- `value[].incompleteData.notSupported`: Not Supported (boolean)
- `value[].incompleteData.resultsPending`: Results Pending (boolean)
- `value[].incompleteData.wasThrottled`: Was Throttled (boolean)

### `microsoft_sharepoint_get_site_analytics`

**Get Site Analytics.** Gets how many times a SharePoint site was viewed and by how many people, for all time or the last seven days. Use Get Site Activity Stats for a custom date range; Find Site, Get Root Site or Get Site by Path return the site ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `period` | string | no | `"allTime"` | Period. Time range of the stats: "allTime" or "lastSevenDays". Defaults to "allTime". One of `"allTime"`, `"lastSevenDays"`. |

Output fields:

- `aggregationInterval`: Aggregation Interval
- `endDateTime`: End (datetime)
- `isTrending`: Is Trending (boolean)
- `startDateTime`: Start (datetime)
- `access`: Access
- `access.actionCount`: Action Count (number)
- `access.actorCount`: Actor Count (number)
- `access.timeSpentInSeconds`: Time Spent (duration)
- `incompleteData`: Incomplete Data
- `incompleteData.notSupported`: Not Supported (boolean)
- `incompleteData.resultsPending`: Results Pending (boolean)
- `incompleteData.wasThrottled`: Was Throttled (boolean)

### `microsoft_sharepoint_list_drive_activities`

**List Drive Activities.** Lists the recent activities (views, edits, deletes and more, with who and when) across a whole document library, one page at a time. Use List File Activities for one file or folder; List Site Drives or Get Site Default Drive returns the drive ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].action`: Action
- `value[].action.edit`: Edit
- `value[].action.version`: Version
- `value[].action.version.newVersion`: New Version
- `value[].actor`: Actor
- `value[].actor.user`: User
- `value[].actor.user.displayName`: Display Name
- `value[].actor.user.email`: Email (email)
- `value[].actor.user.self`: Self
- `value[].actor.user.userPrincipalName`: User Principal Name (email)
- `value[].times`: Times
- `value[].times.recordedDateTime`: Recorded At (datetime)

### `microsoft_sharepoint_list_file_activities`

**List File Activities.** Lists the recent activities (views, edits, deletes and more, with who and when) on one file or folder and the items under it, one page at a time. Use List Drive Activities for the whole library; List Folder Children, Find File or Search return the item ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].action`: Action
- `value[].action.create`: Create
- `value[].action.edit`: Edit
- `value[].action.version`: Version
- `value[].action.version.newVersion`: New Version
- `value[].actor`: Actor
- `value[].actor.user`: User
- `value[].actor.user.displayName`: Display Name
- `value[].actor.user.email`: Email (email)
- `value[].actor.user.self`: Self
- `value[].actor.user.userPrincipalName`: User Principal Name (email)
- `value[].times`: Times
- `value[].times.recordedDateTime`: Recorded At (datetime)

### `microsoft_sharepoint_list_list_activities`

**List List Activities.** Lists the recent activities (views, edits, deletes and more, with who and when) across a whole SharePoint list, one page at a time. Use List List Item Activities for one item; List Lists returns the list ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].action`: Action
- `value[].action.create`: Create
- `value[].actor`: Actor
- `value[].actor.user`: User
- `value[].actor.user.displayName`: Display Name
- `value[].actor.user.email`: Email (email)
- `value[].actor.user.self`: Self
- `value[].actor.user.userPrincipalName`: User Principal Name (email)
- `value[].times`: Times
- `value[].times.recordedDateTime`: Recorded At (datetime)

### `microsoft_sharepoint_list_list_item_activities`

**List List Item Activities.** Lists the recent activities (views, edits, deletes and more, with who and when) on one SharePoint list item, one page at a time. Use List List Activities for the whole list; List List Items returns the item ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | List Item ID. ID of the list item, a number like "12" sent as text. Use List List Items to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].action`: Action
- `value[].action.create`: Create
- `value[].actor`: Actor
- `value[].actor.user`: User
- `value[].actor.user.displayName`: Display Name
- `value[].actor.user.email`: Email (email)
- `value[].actor.user.self`: Self
- `value[].actor.user.userPrincipalName`: User Principal Name (email)
- `value[].times`: Times
- `value[].times.recordedDateTime`: Recorded At (datetime)

### `microsoft_sharepoint_create_list_column`

**Create List Column.** Creates a column of the given type in a SharePoint list, only for that list. Not idempotent: the name must be unique, so a repeat fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `name` | string | yes |  | Name. Internal name of the column, used as its key in list item fields. Use no spaces or special characters. |
| `displayName` | string | no |  | Display Name. Name shown in the SharePoint interface. |
| `description` | string | no |  | Description. Description of the column. |
| `columnType` | string | yes |  | Column Type. Type of data the column holds. Type Settings holds the options for this type. One of `"text"`, `"number"`, `"boolean"`, `"dateTime"`, `"choice"`, `"currency"`, `"personOrGroup"`, `"hyperlinkOrPicture"`, `"lookup"`, `"calculated"`, `"geolocation"`, `"term"`, `"thumbnail"`. |
| `typeSettings` | JSON | no |  | Type Settings. Options of the chosen Column Type as a JSON object, like {"maxLength": 255} for text, {"choices": ["Red", "Blue"], "displayAs": "dropDownMenu"} for choice, {"decimalPlaces": "two"} for number, {"format": "dateOnly"} for dateTime, or {"listId": "<list ID>", "columnName": "Title"} for lookup. Leave e… |
| `required` | string | no |  | Required. Whether a value is required in this column. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `hidden` | string | no |  | Hidden. Whether the column is hidden from forms and views. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `indexed` | string | no |  | Indexed. Whether the column is indexed for faster filtering and sorting. One of `"true"`, `"false"`. |
| `enforceUniqueValues` | string | no |  | Enforce Unique Values. Whether no two items may have the same value in this column. Needs Indexed set to true. One of `"true"`, `"false"`. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `number`: Number
- `number.decimalPlaces`: Decimal Places
- `number.displayAs`: Display As
- `number.maximum`: Maximum (number)
- `number.minimum`: Minimum (number)

### `microsoft_sharepoint_create_site_column`

**Create Site Column.** Creates a column of the given type in a SharePoint site, reusable by its lists and content types. Not idempotent: the name must be unique, so a repeat fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `name` | string | yes |  | Name. Internal name of the column, used as its key in list item fields. Use no spaces or special characters. |
| `displayName` | string | no |  | Display Name. Name shown in the SharePoint interface. |
| `description` | string | no |  | Description. Description of the column. |
| `columnType` | string | yes |  | Column Type. Type of data the column holds. Type Settings holds the options for this type. One of `"text"`, `"number"`, `"boolean"`, `"dateTime"`, `"choice"`, `"currency"`, `"personOrGroup"`, `"hyperlinkOrPicture"`, `"lookup"`, `"calculated"`, `"geolocation"`, `"term"`, `"thumbnail"`. |
| `typeSettings` | JSON | no |  | Type Settings. Options of the chosen Column Type as a JSON object, like {"maxLength": 255} for text, {"choices": ["Red", "Blue"], "displayAs": "dropDownMenu"} for choice, {"decimalPlaces": "two"} for number, {"format": "dateOnly"} for dateTime, or {"listId": "<list ID>", "columnName": "Title"} for lookup. Leave e… |
| `required` | string | no |  | Required. Whether a value is required in this column. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `hidden` | string | no |  | Hidden. Whether the column is hidden from forms and views. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `indexed` | string | no |  | Indexed. Whether the column is indexed for faster filtering and sorting. One of `"true"`, `"false"`. |
| `enforceUniqueValues` | string | no |  | Enforce Unique Values. Whether no two items may have the same value in this column. Needs Indexed set to true. One of `"true"`, `"false"`. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `text`: Text
- `text.allowMultipleLines`: Allow Multiple Lines (boolean)
- `text.appendChangesToExistingText`: Append Changes To Existing Text (boolean)
- `text.linesForEditing`: Lines For Editing (number)
- `text.maxLength`: Max Length (number)

### `microsoft_sharepoint_delete_list_column`

**Delete List Column.** Permanently deletes a column from a SharePoint list, including the values stored in it. Cannot be undone, and repeating it fails because the column is gone. List List Columns returns the column IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `columnId` | string | yes |  | Column ID. ID of the list column. Use List List Columns to find it. |

Output fields:

- `success`: Success (boolean)

### `microsoft_sharepoint_delete_site_column`

**Delete Site Column.** Permanently deletes a column from a SharePoint site; lists and content types using it lose it. Cannot be undone, and repeating it fails because the column is gone. List Site Columns returns the column IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `columnId` | string | yes |  | Column ID. ID of the site column. Use List Site Columns to find it. |

Output fields:

- `success`: Success (boolean)

### `microsoft_sharepoint_get_content_type_column`

**Get Content Type Column.** Gets the definition of one column of a site content type: its name, type and settings. List Content Type Columns returns the column IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the site content type, like "0x0101". Use List Content Types to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the content type. Use List Content Type Columns to find it. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `isDeletable`: Is Deletable (boolean)
- `isReorderable`: Is Reorderable (boolean)
- `isSealed`: Is Sealed (boolean)
- `['@odata.etag']`: ETag
- `propagateChanges`: Propagate Changes (boolean)
- `type`: Type
- `sourceContentType`: Source Content Type
- `sourceContentType.id`: ID
- `sourceContentType.name`: Name
- `text`: Text
- `text.allowMultipleLines`: Allow Multiple Lines (boolean)
- `text.appendChangesToExistingText`: Append Changes To Existing Text (boolean)
- `text.linesForEditing`: Lines For Editing (number)
- `text.maxLength`: Max Length (number)
- `validation`: Validation
- `validation.defaultLanguage`: Default Language
- `validation.descriptions`: Descriptions
- `validation.descriptions[].languageTag`: Language Tag

### `microsoft_sharepoint_get_list_column`

**Get List Column.** Gets the definition of one column of a SharePoint list: its name, type and settings. List List Columns returns the column IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `columnId` | string | yes |  | Column ID. ID of the list column. Use List List Columns to find it. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `number`: Number
- `number.decimalPlaces`: Decimal Places
- `number.displayAs`: Display As
- `number.maximum`: Maximum (number)
- `number.minimum`: Minimum (number)

### `microsoft_sharepoint_get_list_content_type_column`

**Get List Content Type Column.** Gets the definition of one column of a list content type: its name, type and settings. List List Content Type Columns returns the column IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the list content type, like "0x0100...". Use List List Content Types to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the list content type. Use List List Content Type Columns to find it. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `isDeletable`: Is Deletable (boolean)
- `isReorderable`: Is Reorderable (boolean)
- `isSealed`: Is Sealed (boolean)
- `['@odata.etag']`: ETag
- `propagateChanges`: Propagate Changes (boolean)
- `type`: Type
- `number`: Number
- `number.decimalPlaces`: Decimal Places
- `number.displayAs`: Display As
- `number.maximum`: Maximum (number)
- `number.minimum`: Minimum (number)
- `sourceContentType`: Source Content Type
- `sourceContentType.id`: ID
- `sourceContentType.name`: Name
- `validation`: Validation
- `validation.defaultLanguage`: Default Language
- `validation.descriptions`: Descriptions
- `validation.descriptions[].languageTag`: Language Tag

### `microsoft_sharepoint_get_site_column`

**Get Site Column.** Gets the definition of one column of a SharePoint site: its name, type and settings. List Site Columns returns the column IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `columnId` | string | yes |  | Column ID. ID of the site column. Use List Site Columns to find it. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `text`: Text
- `text.allowMultipleLines`: Allow Multiple Lines (boolean)
- `text.appendChangesToExistingText`: Append Changes To Existing Text (boolean)
- `text.linesForEditing`: Lines For Editing (number)
- `text.maxLength`: Max Length (number)

### `microsoft_sharepoint_list_list_columns`

**List List Columns.** Lists the columns defined in a SharePoint list with their IDs, names and types, one page at a time. List Site Columns returns the site-wide columns. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].name`: Name
- `value[].displayName`: Display Name
- `value[].description`: Description
- `value[].columnGroup`: Column Group
- `value[].enforceUniqueValues`: Enforce Unique Values (boolean)
- `value[].hidden`: Hidden (boolean)
- `value[].indexed`: Indexed (boolean)
- `value[].readOnly`: Read Only (boolean)
- `value[].required`: Required (boolean)
- `value[].dateTime`: Date Time
- `value[].dateTime.displayAs`: Display As
- `value[].dateTime.format`: Format
- `value[].lookup`: Lookup
- `value[].lookup.allowMultipleValues`: Allow Multiple Values (boolean)
- `value[].lookup.allowUnlimitedLength`: Allow Unlimited Length (boolean)
- `value[].lookup.columnName`: Column Name
- `value[].lookup.listId`: List ID
- `value[].lookup.primaryLookupColumnId`: Primary Lookup Column ID
- `value[].number`: Number
- `value[].number.decimalPlaces`: Decimal Places
- `value[].number.displayAs`: Display As
- `value[].number.maximum`: Maximum (number)
- `value[].number.minimum`: Minimum (number)
- `value[].personOrGroup`: Person Or Group
- `value[].personOrGroup.allowMultipleSelection`: Allow Multiple Selection (boolean)
- `value[].personOrGroup.chooseFromType`: Choose From Type
- `value[].personOrGroup.displayAs`: Display As
- `value[].text`: Text
- `value[].text.allowMultipleLines`: Allow Multiple Lines (boolean)
- `value[].text.appendChangesToExistingText`: Append Changes To Existing Text (boolean)
- `value[].text.linesForEditing`: Lines For Editing (number)
- `value[].text.maxLength`: Max Length (number)

### `microsoft_sharepoint_list_site_columns`

**List Site Columns.** Lists the columns defined in a SharePoint site with their IDs, names and types, one page at a time. List List Columns returns the columns of one list. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].name`: Name
- `value[].displayName`: Display Name
- `value[].description`: Description
- `value[].columnGroup`: Column Group
- `value[].enforceUniqueValues`: Enforce Unique Values (boolean)
- `value[].hidden`: Hidden (boolean)
- `value[].indexed`: Indexed (boolean)
- `value[].readOnly`: Read Only (boolean)
- `value[].required`: Required (boolean)
- `value[].boolean`: Boolean
- `value[].geolocation`: Geolocation
- `value[].calculated`: Calculated
- `value[].calculated.formula`: Formula
- `value[].calculated.outputType`: Output Type
- `value[].choice`: Choice
- `value[].choice.allowTextEntry`: Allow Text Entry (boolean)
- `value[].choice.choices`: Choices
- `value[].choice.displayAs`: Display As
- `value[].dateTime`: Date Time
- `value[].dateTime.displayAs`: Display As
- `value[].dateTime.format`: Format
- `value[].defaultValue`: Default Value
- `value[].defaultValue.value`: Value
- `value[].lookup`: Lookup
- `value[].lookup.allowMultipleValues`: Allow Multiple Values (boolean)
- `value[].lookup.allowUnlimitedLength`: Allow Unlimited Length (boolean)
- `value[].lookup.columnName`: Column Name
- `value[].lookup.listId`: List ID
- `value[].lookup.primaryLookupColumnId`: Primary Lookup Column ID
- `value[].number`: Number
- `value[].number.decimalPlaces`: Decimal Places
- `value[].number.displayAs`: Display As
- `value[].number.maximum`: Maximum (number)
- `value[].number.minimum`: Minimum (number)
- `value[].personOrGroup`: Person Or Group
- `value[].personOrGroup.allowMultipleSelection`: Allow Multiple Selection (boolean)
- `value[].personOrGroup.chooseFromType`: Choose From Type
- `value[].personOrGroup.displayAs`: Display As
- `value[].text`: Text
- `value[].text.allowMultipleLines`: Allow Multiple Lines (boolean)
- `value[].text.appendChangesToExistingText`: Append Changes To Existing Text (boolean)
- `value[].text.linesForEditing`: Lines For Editing (number)
- `value[].text.maxLength`: Max Length (number)
- `value[].text.textType`: Text Type

### `microsoft_sharepoint_remove_content_type_column`

**Remove Content Type Column.** Removes a column from a site content type; the column itself stays in the site. Repeating it fails because the column is no longer in the content type. List Content Type Columns returns the column IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the site content type, like "0x0101". Use List Content Types to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the content type. Use List Content Type Columns to find it. |

Output fields:

- `success`: Success (boolean)

### `microsoft_sharepoint_remove_list_content_type_column`

**Remove List Content Type Column.** Removes a column from a list content type; the column itself stays in the list. Repeating it fails because the column is no longer in the content type. List List Content Type Columns returns the column IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the list content type, like "0x0100...". Use List List Content Types to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the list content type. Use List List Content Type Columns to find it. |

Output fields:

- `success`: Success (boolean)

### `microsoft_sharepoint_update_content_type_column`

**Update Content Type Column.** Changes whether a column of a site content type is required or hidden, sending only the fields given; other column settings can only be changed on the site or list column. List Content Type Columns returns the column IDs. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the site content type, like "0x0101". Use List Content Types to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the content type. Use List Content Type Columns to find it. |
| `required` | string | no |  | Required. Whether a value is required in this column. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `hidden` | string | no |  | Hidden. Whether the column is hidden from forms and views. Leave empty to keep the current setting. One of `"true"`, `"false"`. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `isDeletable`: Is Deletable (boolean)
- `isReorderable`: Is Reorderable (boolean)
- `isSealed`: Is Sealed (boolean)
- `['@odata.etag']`: ETag
- `propagateChanges`: Propagate Changes (boolean)
- `type`: Type
- `text`: Text
- `text.allowMultipleLines`: Allow Multiple Lines (boolean)
- `text.appendChangesToExistingText`: Append Changes To Existing Text (boolean)
- `text.linesForEditing`: Lines For Editing (number)
- `text.maxLength`: Max Length (number)
- `validation`: Validation
- `validation.defaultLanguage`: Default Language
- `validation.descriptions`: Descriptions
- `validation.descriptions[].languageTag`: Language Tag

### `microsoft_sharepoint_update_list_column`

**Update List Column.** Changes the name, description, flags or type settings of a column of a SharePoint list, sending only the fields given. Set Column Type to send Type Settings. List List Columns returns the column IDs. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `columnId` | string | yes |  | Column ID. ID of the list column. Use List List Columns to find it. |
| `name` | string | no |  | Name. Internal name of the column, used as its key in list item fields. Use no spaces or special characters. |
| `displayName` | string | no |  | Display Name. Name shown in the SharePoint interface. |
| `description` | string | no |  | Description. Description of the column. |
| `columnType` | string | no |  | Column Type. Type of data the column holds. Type Settings holds the options for this type. One of `"text"`, `"number"`, `"boolean"`, `"dateTime"`, `"choice"`, `"currency"`, `"personOrGroup"`, `"hyperlinkOrPicture"`, `"lookup"`, `"calculated"`, `"geolocation"`, `"term"`, `"thumbnail"`. |
| `typeSettings` | JSON | no |  | Type Settings. Options of the chosen Column Type as a JSON object, like {"maxLength": 255} for text, {"choices": ["Red", "Blue"], "displayAs": "dropDownMenu"} for choice, {"decimalPlaces": "two"} for number, {"format": "dateOnly"} for dateTime, or {"listId": "<list ID>", "columnName": "Title"} for lookup. Leave e… |
| `required` | string | no |  | Required. Whether a value is required in this column. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `hidden` | string | no |  | Hidden. Whether the column is hidden from forms and views. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `indexed` | string | no |  | Indexed. Whether the column is indexed for faster filtering and sorting. One of `"true"`, `"false"`. |
| `enforceUniqueValues` | string | no |  | Enforce Unique Values. Whether no two items may have the same value in this column. Needs Indexed set to true. One of `"true"`, `"false"`. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `number`: Number
- `number.decimalPlaces`: Decimal Places
- `number.displayAs`: Display As
- `number.maximum`: Maximum (number)
- `number.minimum`: Minimum (number)

### `microsoft_sharepoint_update_list_content_type_column`

**Update List Content Type Column.** Changes whether a column of a list content type is required or hidden, sending only the fields given; other column settings can only be changed on the site or list column. List List Content Type Columns returns the column IDs. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the list content type, like "0x0100...". Use List List Content Types to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the list content type. Use List List Content Type Columns to find it. |
| `required` | string | no |  | Required. Whether a value is required in this column. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `hidden` | string | no |  | Hidden. Whether the column is hidden from forms and views. Leave empty to keep the current setting. One of `"true"`, `"false"`. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `isDeletable`: Is Deletable (boolean)
- `isReorderable`: Is Reorderable (boolean)
- `isSealed`: Is Sealed (boolean)
- `['@odata.etag']`: ETag
- `propagateChanges`: Propagate Changes (boolean)
- `type`: Type
- `number`: Number
- `number.decimalPlaces`: Decimal Places
- `number.displayAs`: Display As
- `number.maximum`: Maximum (number)
- `number.minimum`: Minimum (number)
- `validation`: Validation
- `validation.defaultLanguage`: Default Language
- `validation.descriptions`: Descriptions
- `validation.descriptions[].languageTag`: Language Tag

### `microsoft_sharepoint_update_site_column`

**Update Site Column.** Changes the name, description, flags or type settings of a column of a SharePoint site, sending only the fields given. Set Column Type to send Type Settings. List Site Columns returns the column IDs. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `columnId` | string | yes |  | Column ID. ID of the site column. Use List Site Columns to find it. |
| `name` | string | no |  | Name. Internal name of the column, used as its key in list item fields. Use no spaces or special characters. |
| `displayName` | string | no |  | Display Name. Name shown in the SharePoint interface. |
| `description` | string | no |  | Description. Description of the column. |
| `columnType` | string | no |  | Column Type. Type of data the column holds. Type Settings holds the options for this type. One of `"text"`, `"number"`, `"boolean"`, `"dateTime"`, `"choice"`, `"currency"`, `"personOrGroup"`, `"hyperlinkOrPicture"`, `"lookup"`, `"calculated"`, `"geolocation"`, `"term"`, `"thumbnail"`. |
| `typeSettings` | JSON | no |  | Type Settings. Options of the chosen Column Type as a JSON object, like {"maxLength": 255} for text, {"choices": ["Red", "Blue"], "displayAs": "dropDownMenu"} for choice, {"decimalPlaces": "two"} for number, {"format": "dateOnly"} for dateTime, or {"listId": "<list ID>", "columnName": "Title"} for lookup. Leave e… |
| `required` | string | no |  | Required. Whether a value is required in this column. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `hidden` | string | no |  | Hidden. Whether the column is hidden from forms and views. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `indexed` | string | no |  | Indexed. Whether the column is indexed for faster filtering and sorting. One of `"true"`, `"false"`. |
| `enforceUniqueValues` | string | no |  | Enforce Unique Values. Whether no two items may have the same value in this column. Needs Indexed set to true. One of `"true"`, `"false"`. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `text`: Text
- `text.allowMultipleLines`: Allow Multiple Lines (boolean)
- `text.appendChangesToExistingText`: Append Changes To Existing Text (boolean)
- `text.linesForEditing`: Lines For Editing (number)
- `text.maxLength`: Max Length (number)

### `microsoft_sharepoint_add_content_type_column`

**Add Content Type Column.** Adds an existing site column to one site content type. List Content Types returns the content type IDs and List Site Columns the column IDs; use Add List Content Type Column for a content type attached to a list. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the site content type, like "0x0101...". Use List Content Types to find it. |
| `columnId` | string | yes |  | Column ID. ID of the site column to add (a GUID). Use List Site Columns to find it. |
| `columnSiteId` | string | no |  | Column Site ID. ID of the site that defines the column, when it is a parent or root site rather than Site ID. Leave empty to use Site ID. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `isDeletable`: Is Deletable (boolean)
- `isReorderable`: Is Reorderable (boolean)
- `isSealed`: Is Sealed (boolean)
- `['@odata.etag']`: ETag
- `propagateChanges`: Propagate Changes (boolean)
- `type`: Type
- `text`: Text
- `text.allowMultipleLines`: Allow Multiple Lines (boolean)
- `text.appendChangesToExistingText`: Append Changes To Existing Text (boolean)
- `text.linesForEditing`: Lines For Editing (number)
- `text.maxLength`: Max Length (number)
- `validation`: Validation
- `validation.defaultLanguage`: Default Language
- `validation.descriptions`: Descriptions
- `validation.descriptions[].languageTag`: Language Tag

### `microsoft_sharepoint_add_content_type_to_list`

**Add Content Type to List.** Attaches a copy of a site content type to one list or document library. List Applicable Content Types returns the content types that fit the list; use Add Hub Content Type to List for a Content Type Hub content type. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the site content type to add, like "0x0101...". Use List Applicable Content Types or List Content Types to find it. |

Output fields:

- `id`: ID
- `name`: Name
- `description`: Description
- `group`: Group
- `hidden`: Hidden (boolean)
- `parentId`: Parent ID
- `readOnly`: Read Only (boolean)
- `sealed`: Sealed (boolean)
- `base`: Base
- `base.id`: ID
- `base.name`: Name
- `base.description`: Description
- `base.group`: Group
- `base.hidden`: Hidden (boolean)
- `base.readOnly`: Read Only (boolean)
- `base.sealed`: Sealed (boolean)
- `['@odata.etag']`: ETag

### `microsoft_sharepoint_add_hub_content_type_to_list`

**Add Hub Content Type to List.** Adds or syncs a content type published in the Content Type Hub to one list. It may finish at once (status completed, with the content type) or run in the background for up to 70 minutes (status inProgress): then poll Get List Operation with the returned operationId. List Compatible Hub Content Types for List returns the content type IDs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `contentTypeId` | string | yes |  | Hub Content Type ID. ID of the content type in the Content Type Hub, like "0x0101...". Use List Compatible Hub Content Types for List to find it. |

Output fields:

- `operationId`: Operation ID
- `operationLocation`: Operation Location (url)
- `status`: Status
- `contentType`: Content Type
- `contentType.id`: ID
- `contentType.name`: Name
- `contentType.description`: Description
- `contentType.group`: Group
- `contentType.hidden`: Hidden (boolean)
- `contentType.parentId`: Parent ID
- `contentType.readOnly`: Read Only (boolean)
- `contentType.sealed`: Sealed (boolean)
- `contentType.base`: Base
- `contentType.base.id`: ID
- `contentType.base.name`: Name
- `contentType.base.description`: Description
- `contentType.base.group`: Group
- `contentType.base.hidden`: Hidden (boolean)
- `contentType.base.readOnly`: Read Only (boolean)
- `contentType.base.sealed`: Sealed (boolean)
- `contentType.isBuiltIn`: Built-In (boolean)

### `microsoft_sharepoint_add_hub_content_type_to_site`

**Add Hub Content Type to Site.** Adds or syncs a content type published in the Content Type Hub to a site. It may finish at once (status completed, with the content type) or run in the background for up to 70 minutes (status inProgress): then poll Get Site Operation with the returned operationId. List Compatible Hub Content Types returns the content type IDs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `contentTypeId` | string | yes |  | Hub Content Type ID. ID of the content type in the Content Type Hub, like "0x0101...". Use List Compatible Hub Content Types to find it. |

Output fields:

- `operationId`: Operation ID
- `operationLocation`: Operation Location (url)
- `status`: Status
- `contentType`: Content Type
- `contentType.id`: ID
- `contentType.name`: Name
- `contentType.description`: Description
- `contentType.group`: Group
- `contentType.hidden`: Hidden (boolean)
- `contentType.parentId`: Parent ID
- `contentType.readOnly`: Read Only (boolean)
- `contentType.sealed`: Sealed (boolean)
- `contentType.base`: Base
- `contentType.base.id`: ID
- `contentType.base.name`: Name
- `contentType.base.description`: Description
- `contentType.base.group`: Group
- `contentType.base.hidden`: Hidden (boolean)
- `contentType.base.readOnly`: Read Only (boolean)
- `contentType.base.sealed`: Sealed (boolean)
- `contentType.isBuiltIn`: Built-In (boolean)

### `microsoft_sharepoint_add_list_content_type_column`

**Add List Content Type Column.** Adds an existing site column to one content type attached to a list. List List Content Types returns the content type IDs and List Site Columns the column IDs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the content type in the list, like "0x0101...". Use List List Content Types to find it. |
| `columnId` | string | yes |  | Column ID. ID of the site column to add (a GUID). Use List Site Columns to find it. |
| `columnSiteId` | string | no |  | Column Site ID. ID of the site that defines the column, when it is a parent or root site rather than Site ID. Leave empty to use Site ID. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `columnGroup`: Column Group
- `enforceUniqueValues`: Enforce Unique Values (boolean)
- `hidden`: Hidden (boolean)
- `indexed`: Indexed (boolean)
- `readOnly`: Read Only (boolean)
- `required`: Required (boolean)
- `isDeletable`: Is Deletable (boolean)
- `isReorderable`: Is Reorderable (boolean)
- `isSealed`: Is Sealed (boolean)
- `['@odata.etag']`: ETag
- `propagateChanges`: Propagate Changes (boolean)
- `type`: Type
- `number`: Number
- `number.decimalPlaces`: Decimal Places
- `number.displayAs`: Display As
- `number.maximum`: Maximum (number)
- `number.minimum`: Minimum (number)
- `validation`: Validation
- `validation.defaultLanguage`: Default Language
- `validation.descriptions`: Descriptions
- `validation.descriptions[].languageTag`: Language Tag

### `microsoft_sharepoint_associate_content_type_with_hub_sites`

**Associate Content Type with Hub Sites.** Enforces one content type from the Content Type Hub site on the given hub sites, for new lists only or also for existing lists. Site ID must be the Content Type Hub site; List Content Types on it returns the content type IDs. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. ID of the Content Type Hub site that owns the content type. Use Get Site by Path with "/sites/contentTypeHub" to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the content type in the Content Type Hub, like "0x0101...". Use List Content Types on the hub site to find it. |
| `hubSiteUrls` | array | yes |  | Hub Site URLs. Canonical Microsoft Graph URLs of the hub sites, like "https://graph.microsoft.com/v1.0/sites/{site-id}". |
| `propagateToExistingLists` | string | no |  | Propagate to Existing Lists. Whether the content type is also enforced on existing lists in the hub sites. Leave empty to apply it to new lists only. One of `"true"`, `"false"`. |

Output fields:

- `contentTypeId`: Content Type ID
- `hubSiteUrls`: Hub Site URLs
- `success`: Success (boolean)

### `microsoft_sharepoint_copy_file_to_default_content_location`

**Copy File to Default Content Location.** Copies one file from a document library into the default content location of a site content type, where its document template lives, for example to set the template. List Content Types returns the content type IDs and List Folder Children or Find File the file's drive and item IDs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the site content type, like "0x0101...". Use List Content Types to find it. |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | File ID. ID of the file (drive item) to copy. Use List Folder Children or Find File to find it. |
| `destinationFileName` | string | no |  | Destination File Name. Name of the copy, like "template.docx". Leave empty to keep the source file name. |

Output fields:

- `contentTypeId`: Content Type ID
- `success`: Success (boolean)

### `microsoft_sharepoint_create_content_type`

**Create Content Type.** Creates a site content type that inherits from a base content type, such as Item (0x01), Document (0x0101) or Document Set (0x0120D520). List Content Types returns base content type IDs; use Add Content Type to List to attach the new one to a list. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `name` | string | yes |  | Name. Name of the new content type. |
| `group` | string | yes |  | Group. Group to list the content type under, like "Custom Content Types". |
| `baseContentTypeId` | string | yes |  | Base Content Type ID. ID of the content type to inherit from, like "0x0101" for Document. Use List Content Types to find it. |
| `description` | string | no |  | Description. Description of the content type. |

Output fields:

- `id`: ID
- `name`: Name
- `description`: Description
- `group`: Group
- `hidden`: Hidden (boolean)
- `parentId`: Parent ID
- `readOnly`: Read Only (boolean)
- `sealed`: Sealed (boolean)
- `base`: Base
- `base.id`: ID
- `base.name`: Name
- `base.description`: Description
- `base.group`: Group
- `base.hidden`: Hidden (boolean)
- `base.readOnly`: Read Only (boolean)
- `base.sealed`: Sealed (boolean)
- `isBuiltIn`: Built-In (boolean)
- `['@odata.etag']`: ETag

### `microsoft_sharepoint_delete_content_type`

**Delete Content Type.** Permanently deletes one site content type; it does not go to the recycle bin. List Content Types returns the content type IDs; use Delete List Content Type to remove one from a list. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the site content type, like "0x0101...". Use List Content Types to find it. |

Output fields:

- `contentTypeId`: Content Type ID
- `success`: Success (boolean)

### `microsoft_sharepoint_delete_list_content_type`

**Delete List Content Type.** Permanently removes one content type from a SharePoint list; the site content type it came from stays. List List Content Types returns the content type IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the content type in the list, like "0x0101...". Use List List Content Types to find it. |

Output fields:

- `contentTypeId`: Content Type ID
- `success`: Success (boolean)

### `microsoft_sharepoint_get_content_type`

**Get Content Type.** Gets one site content type by ID, with its name, group, parent and base content type. List Content Types returns the content type IDs; use Get List Content Type for a content type attached to a list. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the site content type, like "0x0101...". Use List Content Types to find it. |

Output fields:

- `id`: ID
- `name`: Name
- `description`: Description
- `group`: Group
- `hidden`: Hidden (boolean)
- `parentId`: Parent ID
- `readOnly`: Read Only (boolean)
- `sealed`: Sealed (boolean)
- `base`: Base
- `base.id`: ID
- `base.name`: Name
- `base.description`: Description
- `base.group`: Group
- `base.hidden`: Hidden (boolean)
- `base.readOnly`: Read Only (boolean)
- `base.sealed`: Sealed (boolean)
- `isBuiltIn`: Built-In (boolean)
- `['@odata.etag']`: ETag

### `microsoft_sharepoint_get_list_content_type`

**Get List Content Type.** Gets one content type attached to a SharePoint list by ID, with its name, group, parent and base content type. List List Content Types returns the content type IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the content type in the list, like "0x0101...". Use List List Content Types to find it. |

Output fields:

- `id`: ID
- `name`: Name
- `description`: Description
- `group`: Group
- `hidden`: Hidden (boolean)
- `parentId`: Parent ID
- `readOnly`: Read Only (boolean)
- `sealed`: Sealed (boolean)
- `base`: Base
- `base.id`: ID
- `base.name`: Name
- `base.description`: Description
- `base.group`: Group
- `base.hidden`: Hidden (boolean)
- `base.readOnly`: Read Only (boolean)
- `base.sealed`: Sealed (boolean)
- `['@odata.etag']`: ETag
- `inheritedFrom`: Inherited From
- `inheritedFrom.sharepointIds`: SharePoint IDs
- `inheritedFrom.sharepointIds.siteId`: Site ID
- `inheritedFrom.sharepointIds.siteUrl`: Site URL (url)
- `inheritedFrom.sharepointIds.tenantId`: Tenant ID
- `inheritedFrom.sharepointIds.webId`: Web ID

### `microsoft_sharepoint_list_applicable_content_types`

**List Applicable Content Types.** Lists the site content types that can be added to one list, one page at a time. Pass a returned ID to Add Content Type to List; List Lists returns the list IDs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].name`: Name
- `value[].description`: Description
- `value[].group`: Group
- `value[].hidden`: Hidden (boolean)
- `value[].parentId`: Parent ID
- `value[].readOnly`: Read Only (boolean)
- `value[].sealed`: Sealed (boolean)
- `value[].base`: Base
- `value[].base.id`: ID
- `value[].base.name`: Name
- `value[].base.description`: Description
- `value[].base.group`: Group
- `value[].base.hidden`: Hidden (boolean)
- `value[].base.readOnly`: Read Only (boolean)
- `value[].base.sealed`: Sealed (boolean)
- `value[].isBuiltIn`: Built-In (boolean)
- `value[].['@odata.etag']`: ETag
- `value[].['@odata.id']`: OData ID (url)

### `microsoft_sharepoint_list_compatible_hub_content_types_for_list`

**List Compatible Hub Content Types for List.** Lists the content types published in the Content Type Hub that can be added to one list, one page at a time. Pass a returned ID to Add Hub Content Type to List; use List Compatible Hub Content Types for a site. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value

### `microsoft_sharepoint_list_compatible_hub_content_types`

**List Compatible Hub Content Types.** Lists the content types published in the Content Type Hub that can be added to a site, one page at a time. Pass a returned ID to Add Hub Content Type to Site; use List Compatible Hub Content Types for List for a list. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value

### `microsoft_sharepoint_list_content_type_columns`

**List Content Type Columns.** Lists the columns of one site content type with their IDs, names and types, one page at a time. List Content Types returns the content type IDs; use List List Content Type Columns for a content type attached to a list. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the site content type, like "0x0101...". Use List Content Types to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].name`: Name
- `value[].displayName`: Display Name
- `value[].description`: Description
- `value[].columnGroup`: Column Group
- `value[].enforceUniqueValues`: Enforce Unique Values (boolean)
- `value[].hidden`: Hidden (boolean)
- `value[].indexed`: Indexed (boolean)
- `value[].readOnly`: Read Only (boolean)
- `value[].required`: Required (boolean)
- `value[].isDeletable`: Is Deletable (boolean)
- `value[].isReorderable`: Is Reorderable (boolean)
- `value[].isSealed`: Is Sealed (boolean)
- `value[].['@odata.etag']`: ETag
- `value[].propagateChanges`: Propagate Changes (boolean)
- `value[].type`: Type
- `value[].sourceContentType`: Source Content Type
- `value[].sourceContentType.id`: ID
- `value[].sourceContentType.name`: Name
- `value[].text`: Text
- `value[].text.allowMultipleLines`: Allow Multiple Lines (boolean)
- `value[].text.appendChangesToExistingText`: Append Changes To Existing Text (boolean)
- `value[].text.linesForEditing`: Lines For Editing (number)
- `value[].text.maxLength`: Max Length (number)
- `value[].validation`: Validation
- `value[].validation.defaultLanguage`: Default Language
- `value[].validation.descriptions`: Descriptions
- `value[].validation.descriptions[].languageTag`: Language Tag

### `microsoft_sharepoint_list_content_types`

**List Content Types.** Lists the content types of a SharePoint site, including those it inherits, with their IDs, names and groups, one page at a time. Use List List Content Types for the content types attached to one list. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].name`: Name
- `value[].description`: Description
- `value[].group`: Group
- `value[].hidden`: Hidden (boolean)
- `value[].parentId`: Parent ID
- `value[].readOnly`: Read Only (boolean)
- `value[].sealed`: Sealed (boolean)
- `value[].base`: Base
- `value[].base.id`: ID
- `value[].base.name`: Name
- `value[].base.description`: Description
- `value[].base.group`: Group
- `value[].base.hidden`: Hidden (boolean)
- `value[].base.readOnly`: Read Only (boolean)
- `value[].base.sealed`: Sealed (boolean)
- `value[].isBuiltIn`: Built-In (boolean)
- `value[].['@odata.etag']`: ETag

### `microsoft_sharepoint_list_list_content_type_columns`

**List List Content Type Columns.** Lists the columns of one content type attached to a SharePoint list, with their IDs, names and types, one page at a time. List List Content Types returns the content type IDs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the content type in the list, like "0x0101...". Use List List Content Types to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].name`: Name
- `value[].displayName`: Display Name
- `value[].description`: Description
- `value[].columnGroup`: Column Group
- `value[].enforceUniqueValues`: Enforce Unique Values (boolean)
- `value[].hidden`: Hidden (boolean)
- `value[].indexed`: Indexed (boolean)
- `value[].readOnly`: Read Only (boolean)
- `value[].required`: Required (boolean)
- `value[].isDeletable`: Is Deletable (boolean)
- `value[].isReorderable`: Is Reorderable (boolean)
- `value[].isSealed`: Is Sealed (boolean)
- `value[].['@odata.etag']`: ETag
- `value[].propagateChanges`: Propagate Changes (boolean)
- `value[].type`: Type
- `value[].number`: Number
- `value[].number.decimalPlaces`: Decimal Places
- `value[].number.displayAs`: Display As
- `value[].number.maximum`: Maximum (number)
- `value[].number.minimum`: Minimum (number)
- `value[].sourceContentType`: Source Content Type
- `value[].sourceContentType.id`: ID
- `value[].sourceContentType.name`: Name
- `value[].text`: Text
- `value[].text.allowMultipleLines`: Allow Multiple Lines (boolean)
- `value[].text.appendChangesToExistingText`: Append Changes To Existing Text (boolean)
- `value[].text.linesForEditing`: Lines For Editing (number)
- `value[].text.maxLength`: Max Length (number)
- `value[].validation`: Validation
- `value[].validation.defaultLanguage`: Default Language
- `value[].validation.descriptions`: Descriptions
- `value[].validation.descriptions[].languageTag`: Language Tag

### `microsoft_sharepoint_list_list_content_types`

**List List Content Types.** Lists the content types attached to one SharePoint list or document library, with their IDs, names and groups, one page at a time. Use List Content Types for the content types of the whole site. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].name`: Name
- `value[].description`: Description
- `value[].group`: Group
- `value[].hidden`: Hidden (boolean)
- `value[].parentId`: Parent ID
- `value[].readOnly`: Read Only (boolean)
- `value[].sealed`: Sealed (boolean)
- `value[].base`: Base
- `value[].base.id`: ID
- `value[].base.name`: Name
- `value[].base.description`: Description
- `value[].base.group`: Group
- `value[].base.hidden`: Hidden (boolean)
- `value[].base.readOnly`: Read Only (boolean)
- `value[].base.sealed`: Sealed (boolean)
- `value[].['@odata.etag']`: ETag

### `microsoft_sharepoint_update_content_type`

**Update Content Type.** Changes the name, description, group or flags of one site content type; only the properties set are sent. List Content Types returns the content type IDs; use Update List Content Type for a content type attached to a list. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the site content type, like "0x0101...". Use List Content Types to find it. |
| `name` | string | no |  | Name. New name of the content type. |
| `description` | string | no |  | Description. New description of the content type. |
| `group` | string | no |  | Group. Group to list the content type under. |
| `hidden` | string | no |  | Hidden. Whether the content type is hidden from the New menu of lists. Leave empty to keep it unchanged. One of `"true"`, `"false"`. |
| `readOnly` | string | no |  | Read Only. Whether the content type can no longer be changed until this is set back to false. Leave empty to keep it unchanged. One of `"true"`, `"false"`. |
| `sealed` | string | no |  | Sealed. Whether the content type can no longer be changed by users or through push-down. Leave empty to keep it unchanged. One of `"true"`, `"false"`. |
| `propagateChanges` | string | no |  | Propagate Changes. Whether this change is pushed down to content types and lists that inherit from this content type. Leave empty to keep it unchanged. One of `"true"`, `"false"`. |

Output fields:

- `id`: ID
- `name`: Name
- `description`: Description
- `group`: Group
- `hidden`: Hidden (boolean)
- `parentId`: Parent ID
- `readOnly`: Read Only (boolean)
- `sealed`: Sealed (boolean)
- `base`: Base
- `base.id`: ID
- `base.name`: Name
- `base.description`: Description
- `base.group`: Group
- `base.hidden`: Hidden (boolean)
- `base.readOnly`: Read Only (boolean)
- `base.sealed`: Sealed (boolean)
- `isBuiltIn`: Built-In (boolean)
- `['@odata.etag']`: ETag

### `microsoft_sharepoint_update_list_content_type`

**Update List Content Type.** Changes the name, description, group or flags of one content type attached to a list; only the properties set are sent. List List Content Types returns the content type IDs. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `contentTypeId` | string | yes |  | Content Type ID. ID of the content type in the list, like "0x0101...". Use List List Content Types to find it. |
| `name` | string | no |  | Name. New name of the content type. |
| `description` | string | no |  | Description. New description of the content type. |
| `group` | string | no |  | Group. Group to list the content type under. |
| `hidden` | string | no |  | Hidden. Whether the content type is hidden from the New menu of the list. Leave empty to keep it unchanged. One of `"true"`, `"false"`. |
| `readOnly` | string | no |  | Read Only. Whether the content type can no longer be changed until this is set back to false. Leave empty to keep it unchanged. One of `"true"`, `"false"`. |
| `sealed` | string | no |  | Sealed. Whether the content type can no longer be changed by users or through push-down. Leave empty to keep it unchanged. One of `"true"`, `"false"`. |

Output fields:

- `id`: ID
- `name`: Name
- `description`: Description
- `group`: Group
- `hidden`: Hidden (boolean)
- `parentId`: Parent ID
- `readOnly`: Read Only (boolean)
- `sealed`: Sealed (boolean)
- `base`: Base
- `base.id`: ID
- `base.name`: Name
- `base.description`: Description
- `base.group`: Group
- `base.hidden`: Hidden (boolean)
- `base.readOnly`: Read Only (boolean)
- `base.sealed`: Sealed (boolean)
- `['@odata.etag']`: ETag
- `inheritedFrom`: Inherited From
- `inheritedFrom.sharepointIds`: SharePoint IDs
- `inheritedFrom.sharepointIds.siteId`: Site ID
- `inheritedFrom.sharepointIds.siteUrl`: Site URL (url)
- `inheritedFrom.sharepointIds.tenantId`: Tenant ID
- `inheritedFrom.sharepointIds.webId`: Web ID

### `microsoft_sharepoint_check_in_file`

**Check In File.** Checks in a file previously checked out with Check Out File, saving the changes as a new version with your comment and releasing the lock. Use Discard Checkout to drop the changes instead; checking in a file that is not checked out fails. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `comment` | string | yes |  | Comment. Check-in comment saved with the new version. |
| `publish` | string | no |  | Publish. Set to "true" to publish the file as a major version after check-in. Leave empty for the library default. One of `"true"`, `"false"`. |

Output fields:

- `success`: Success (boolean)

### `microsoft_sharepoint_check_out_file`

**Check Out File.** Checks out a file in a document library so other users cannot change it until it is checked in. Finish with Check In File to publish the changes or Discard Checkout to drop them. List Folder Children, Find File and Search return item IDs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |

Output fields:

- `success`: Success (boolean)

### `microsoft_sharepoint_delete_drive_item`

**Delete Drive Item.** Deletes a file or folder by moving it to the site recycle bin, where it can still be restored; deleting a folder also deletes everything inside it. Use Permanently Delete Drive Item to skip the recycle bin. List Folder Children, Find File and Search return item IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |

Output fields:

- `success`: Success (boolean)

### `microsoft_sharepoint_discard_checkout`

**Discard Checkout.** Releases the checkout of a file and throws away every change made since Check Out File, restoring the last checked-in version. Use Check In File to keep the changes instead. Fails if the file is not checked out or another user checked it out. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |

Output fields:

- `success`: Success (boolean)

### `microsoft_sharepoint_download_file`

**Download File.** Downloads the current content of one file in a document library and returns it as a file with the item metadata. Folders are rejected; use Download Shared File for a sharing link and Get Drive Item for metadata only. List Folder Children, Find File and Search return item IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |

Output fields:

- `file`: File (url)
- `fileName`: File Name
- `item`: Item
- `item.id`: ID
- `item.name`: Name
- `item.createdDateTime`: Created (datetime)
- `item.lastModifiedDateTime`: Last Modified (datetime)
- `item.size`: Size (filesize)
- `item.webUrl`: Web URL (url)
- `item.cTag`: CTag
- `item.eTag`: ETag
- `item.isAuthoritative`: Is Authoritative (boolean)
- `item.['@microsoft.graph.downloadUrl']`: Download URL (url)
- `item.['@microsoft.graph.downloadUrlNoAuth']`: Download URL (No Auth) (url)
- `item.createdBy`: Created By
- `item.createdBy.application`: Application
- `item.createdBy.application.id`: ID
- `item.createdBy.application.displayName`: Display Name
- `item.createdBy.user`: User
- `item.createdBy.user.id`: ID
- `item.createdBy.user.displayName`: Display Name
- `item.createdBy.user.email`: Email (email)
- `item.file`: File
- `item.file.fileExtension`: File Extension
- `item.file.mimeType`: MIME Type
- `item.file.hashes`: Hashes
- `item.file.hashes.quickXorHash`: Quick XOR Hash
- `item.fileSystemInfo`: File System Info
- `item.fileSystemInfo.createdDateTime`: Created (datetime)
- `item.fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `item.lastModifiedBy`: Last Modified By
- `item.lastModifiedBy.application`: Application
- `item.lastModifiedBy.application.id`: ID
- `item.lastModifiedBy.application.displayName`: Display Name
- `item.lastModifiedBy.user`: User
- `item.lastModifiedBy.user.id`: ID
- `item.lastModifiedBy.user.displayName`: Display Name
- `item.lastModifiedBy.user.email`: Email (email)
- `item.parentReference`: Parent Reference
- `item.parentReference.id`: ID
- `item.parentReference.name`: Name
- `item.parentReference.driveId`: Drive ID
- `item.parentReference.driveType`: Drive Type
- `item.parentReference.path`: Path
- `item.parentReference.siteId`: Site ID
- `item.shared`: Shared
- `item.shared.scope`: Scope

### `microsoft_sharepoint_download_shared_file`

**Download Shared File.** Downloads the file behind a SharePoint or OneDrive sharing URL (or a share ID) and returns it as a file with the item metadata. Use Download File when you have the drive and item IDs; links to folders are rejected. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `share` | string | yes |  | Sharing URL or Share ID. A sharing link like "https://contoso.sharepoint.com/:w:/s/team/Eabc...", or a share ID returned by Microsoft Graph. |

Output fields:

- `file`: File (url)
- `fileName`: File Name
- `item`: Item
- `item.id`: ID
- `item.name`: Name
- `item.createdDateTime`: Created (datetime)
- `item.lastModifiedDateTime`: Last Modified (datetime)
- `item.size`: Size (filesize)
- `item.webUrl`: Web URL (url)
- `item.cTag`: CTag
- `item.eTag`: ETag
- `item.isAuthoritative`: Is Authoritative (boolean)
- `item.['@microsoft.graph.downloadUrl']`: Download URL (url)
- `item.['@microsoft.graph.downloadUrlNoAuth']`: Download URL (No Auth) (url)
- `item.createdBy`: Created By
- `item.createdBy.application`: Application
- `item.createdBy.application.id`: ID
- `item.createdBy.application.displayName`: Display Name
- `item.createdBy.user`: User
- `item.createdBy.user.displayName`: Display Name
- `item.createdBy.user.email`: Email (email)
- `item.file`: File
- `item.file.fileExtension`: File Extension
- `item.file.mimeType`: MIME Type
- `item.file.hashes`: Hashes
- `item.file.hashes.quickXorHash`: Quick XOR Hash
- `item.fileSystemInfo`: File System Info
- `item.fileSystemInfo.createdDateTime`: Created (datetime)
- `item.fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `item.lastModifiedBy`: Last Modified By
- `item.lastModifiedBy.application`: Application
- `item.lastModifiedBy.application.id`: ID
- `item.lastModifiedBy.application.displayName`: Display Name
- `item.lastModifiedBy.user`: User
- `item.lastModifiedBy.user.displayName`: Display Name
- `item.lastModifiedBy.user.email`: Email (email)
- `item.parentReference`: Parent Reference
- `item.parentReference.id`: ID
- `item.parentReference.name`: Name
- `item.parentReference.driveId`: Drive ID
- `item.parentReference.driveType`: Drive Type
- `item.parentReference.path`: Path
- `item.parentReference.siteId`: Site ID
- `item.shared`: Shared
- `item.shared.scope`: Scope

### `microsoft_sharepoint_follow_drive_item`

**Follow Drive Item.** Adds a file or folder to the signed-in user's followed items, shown by List Followed Files. Needs the user's OneDrive to be provisioned; Unfollow Drive Item reverses it. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |

Output fields:

- `id`: ID
- `followed`: Followed
- `followed.followedDateTime`: Followed At (datetime)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `parentReference`: Parent Reference
- `parentReference.driveId`: Drive ID

### `microsoft_sharepoint_follow_sites`

**Follow Sites.** Adds one or more SharePoint sites to the sites the signed-in user follows, shown by List Followed Sites. If some sites fail, the error names the ones that failed and the rest stay followed. Find Site returns site IDs; Unfollow Sites reverses it. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteIds` | array | yes |  | Site IDs. IDs of the sites to follow, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site or Get Site by Path to find them. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].displayName`: Display Name
- `value[].webUrl`: Web URL (url)
- `value[].sharepointIds`: SharePoint IDs
- `value[].sharepointIds.siteId`: Site ID
- `value[].sharepointIds.siteUrl`: Site URL (url)
- `value[].sharepointIds.webId`: Web ID
- `value[].siteCollection`: Site Collection
- `value[].siteCollection.hostname`: Hostname

### `microsoft_sharepoint_get_drive_changes`

**Get Drive Changes.** Lists the files and folders created, changed or deleted in a document library, one page at a time. The first call returns every item; follow @odata.nextLink, then keep the final @odata.deltaLink and pass it as Next Link later to get only newer changes. Start From Latest skips the existing items and returns just a delta link. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `startFromLatest` | string | no |  | Start From Latest. Set to "true" to skip the current items and return only a @odata.deltaLink for future changes. Ignored when Next Link is set. One of `"true"`, `"false"`. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink or @odata.deltaLink value from a previous call, to get the next page or the changes since then. Leave empty to start. |

Output fields:

- `['@microsoft.graph.hasMoreData']`: Has More Data (boolean)
- `['@microsoft.graph.syncStatus']`: Sync Status
- `['@odata.deltaLink']`: Delta Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].name`: Name
- `value[].createdDateTime`: Created (datetime)
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].size`: Size (filesize)
- `value[].webUrl`: Web URL (url)
- `value[].cTag`: CTag
- `value[].eTag`: ETag
- `value[].isAuthoritative`: Is Authoritative (boolean)
- `value[].root`: Root
- `value[].createdBy`: Created By
- `value[].createdBy.application`: Application
- `value[].createdBy.application.displayName`: Display Name
- `value[].createdBy.user`: User
- `value[].createdBy.user.id`: ID
- `value[].createdBy.user.displayName`: Display Name
- `value[].createdBy.user.email`: Email (email)
- `value[].file`: File
- `value[].file.fileExtension`: File Extension
- `value[].file.mimeType`: MIME Type
- `value[].file.hashes`: Hashes
- `value[].file.hashes.quickXorHash`: Quick XOR Hash
- `value[].fileSystemInfo`: File System Info
- `value[].fileSystemInfo.createdDateTime`: Created (datetime)
- `value[].fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `value[].folder`: Folder
- `value[].folder.childCount`: Child Count (number)
- `value[].lastModifiedBy`: Last Modified By
- `value[].lastModifiedBy.application`: Application
- `value[].lastModifiedBy.application.displayName`: Display Name
- `value[].lastModifiedBy.user`: User
- `value[].lastModifiedBy.user.id`: ID
- `value[].lastModifiedBy.user.displayName`: Display Name
- `value[].lastModifiedBy.user.email`: Email (email)
- `value[].parentReference`: Parent Reference
- `value[].parentReference.id`: ID
- `value[].parentReference.driveId`: Drive ID
- `value[].parentReference.driveType`: Drive Type
- `value[].parentReference.path`: Path
- `value[].parentReference.siteId`: Site ID
- `value[].shared`: Shared
- `value[].shared.scope`: Scope

### `microsoft_sharepoint_get_drive_item`

**Get Drive Item.** Gets the metadata of one file or folder in a document library: name, size, URL, parent folder, timestamps and file or folder details. Use Download File to get the content; List Folder Children, Find File and Search return item IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |

Output fields:

- `id`: ID
- `name`: Name
- `createdDateTime`: Created (datetime)
- `lastModifiedDateTime`: Last Modified (datetime)
- `size`: Size (filesize)
- `webUrl`: Web URL (url)
- `cTag`: CTag
- `eTag`: ETag
- `isAuthoritative`: Is Authoritative (boolean)
- `['@microsoft.graph.downloadUrl']`: Download URL (url)
- `['@microsoft.graph.downloadUrlNoAuth']`: Download URL (No Auth) (url)
- `createdBy`: Created By
- `createdBy.application`: Application
- `createdBy.application.id`: ID
- `createdBy.application.displayName`: Display Name
- `createdBy.user`: User
- `createdBy.user.id`: ID
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `file`: File
- `file.fileExtension`: File Extension
- `file.mimeType`: MIME Type
- `file.hashes`: Hashes
- `file.hashes.quickXorHash`: Quick XOR Hash
- `fileSystemInfo`: File System Info
- `fileSystemInfo.createdDateTime`: Created (datetime)
- `fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.application`: Application
- `lastModifiedBy.application.id`: ID
- `lastModifiedBy.application.displayName`: Display Name
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.id`: ID
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.id`: ID
- `parentReference.name`: Name
- `parentReference.driveId`: Drive ID
- `parentReference.driveType`: Drive Type
- `parentReference.path`: Path
- `parentReference.siteId`: Site ID
- `shared`: Shared
- `shared.scope`: Scope

### `microsoft_sharepoint_get_drive`

**Get Drive.** Gets one document library (drive) by its ID, with its name, type, owner, quota and URL. List Site Drives and Get Site Default Drive return drive IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |

Output fields:

- `id`: ID
- `name`: Name
- `description`: Description
- `createdDateTime`: Created (datetime)
- `driveType`: Drive Type
- `lastModifiedDateTime`: Last Modified (datetime)
- `webUrl`: Web URL (url)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Display Name
- `owner`: Owner
- `owner.group`: Group
- `owner.group.id`: ID
- `owner.group.displayName`: Display Name
- `quota`: Quota
- `quota.deleted`: Deleted (number)
- `quota.remaining`: Remaining (filesize)
- `quota.state`: State
- `quota.total`: Total (filesize)
- `quota.used`: Used (filesize)

### `microsoft_sharepoint_get_file_preview`

**Get File Preview.** Gets short-lived URLs that embed a read-only preview of a file in a web page or iframe, optionally starting at a page and zoom level. Use Download File for the content itself; List Folder Children, Find File and Search return item IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `page` | string | no |  | Page. Page number of the document to start at, like "2", if the file has pages. |
| `zoom` | number | no |  | Zoom. Zoom level to start at, if the preview app supports it. |

Output fields:

- `getUrl`: Download URL (url)
- `postParameters`: Upload Parameters
- `postUrl`: Upload URL (url)

### `microsoft_sharepoint_get_list_item_file`

**Get List Item File.** Gets the file or folder (drive item) behind one item of a document library list, including its drive ID and item ID for the file actions. Only works on lists that are document libraries; List List Items returns the list item IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | List Item ID. ID of the list item, a number like "12" sent as text. Use List List Items to find it. |

Output fields:

- `id`: ID
- `name`: Name
- `createdDateTime`: Created (datetime)
- `lastModifiedDateTime`: Last Modified (datetime)
- `size`: Size (filesize)
- `webUrl`: Web URL (url)
- `cTag`: CTag
- `eTag`: ETag
- `isAuthoritative`: Is Authoritative (boolean)
- `['@microsoft.graph.downloadUrl']`: Download URL (url)
- `['@microsoft.graph.downloadUrlNoAuth']`: Download URL (No Auth) (url)
- `createdBy`: Created By
- `createdBy.application`: Application
- `createdBy.application.id`: ID
- `createdBy.application.displayName`: Display Name
- `createdBy.user`: User
- `createdBy.user.id`: ID
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `file`: File
- `file.fileExtension`: File Extension
- `file.mimeType`: MIME Type
- `file.hashes`: Hashes
- `file.hashes.quickXorHash`: Quick XOR Hash
- `fileSystemInfo`: File System Info
- `fileSystemInfo.createdDateTime`: Created (datetime)
- `fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.application`: Application
- `lastModifiedBy.application.id`: ID
- `lastModifiedBy.application.displayName`: Display Name
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.id`: ID
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.id`: ID
- `parentReference.name`: Name
- `parentReference.driveId`: Drive ID
- `parentReference.driveType`: Drive Type
- `parentReference.path`: Path
- `parentReference.siteId`: Site ID
- `shared`: Shared
- `shared.scope`: Scope

### `microsoft_sharepoint_get_site_default_drive`

**Get Site Default Drive.** Gets the default document library (usually "Documents") of a SharePoint site, with its drive ID, owner and quota. Use List Site Drives to see every library on the site. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |

Output fields:

- `id`: ID
- `name`: Name
- `description`: Description
- `createdDateTime`: Created (datetime)
- `driveType`: Drive Type
- `lastModifiedDateTime`: Last Modified (datetime)
- `webUrl`: Web URL (url)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Display Name
- `owner`: Owner
- `owner.group`: Group
- `owner.group.id`: ID
- `owner.group.displayName`: Display Name
- `quota`: Quota
- `quota.deleted`: Deleted (number)
- `quota.remaining`: Remaining (filesize)
- `quota.state`: State
- `quota.total`: Total (filesize)
- `quota.used`: Used (filesize)

### `microsoft_sharepoint_get_special_folder`

**Get Special Folder.** Gets a well-known folder (Documents, Photos, Camera Roll, App Root, Music or Recordings) of the signed-in user's OneDrive, with its item ID and drive ID for the file actions. Needs the user's OneDrive to be provisioned. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Folder. The special folder to get. One of `"documents"`, `"photos"`, `"cameraroll"`, `"approot"`, `"music"`, `"recordings"`. |

Output fields:

- `id`: ID
- `name`: Name
- `createdDateTime`: Created (datetime)
- `lastModifiedDateTime`: Last Modified (datetime)
- `size`: Size (filesize)
- `webUrl`: Web URL (url)
- `eTag`: ETag
- `isAuthoritative`: Is Authoritative (boolean)
- `createdBy`: Created By
- `createdBy.application`: Application
- `createdBy.application.id`: ID
- `createdBy.application.displayName`: Display Name
- `createdBy.user`: User
- `createdBy.user.id`: ID
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `fileSystemInfo`: File System Info
- `fileSystemInfo.createdDateTime`: Created (datetime)
- `fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `folder`: Folder
- `folder.childCount`: Child Count (number)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.application`: Application
- `lastModifiedBy.application.id`: ID
- `lastModifiedBy.application.displayName`: Display Name
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.id`: ID
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.id`: ID
- `parentReference.name`: Name
- `parentReference.driveId`: Drive ID
- `parentReference.driveType`: Drive Type
- `parentReference.path`: Path
- `parentReference.siteId`: Site ID
- `specialFolder`: Special Folder
- `specialFolder.name`: Name

### `microsoft_sharepoint_list_folder_children`

**List Folder Children.** Lists the files and folders directly inside one folder of a document library, or its root folder when Folder ID is empty, one page at a time. Use Find File or Search to look across folders; List Site Drives returns drive IDs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | no |  | Folder ID. ID of the folder to list. Leave empty for the root folder of the drive. Use List Folder Children or Find File to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].name`: Name
- `value[].createdDateTime`: Created (datetime)
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].size`: Size (filesize)
- `value[].webUrl`: Web URL (url)
- `value[].cTag`: CTag
- `value[].eTag`: ETag
- `value[].isAuthoritative`: Is Authoritative (boolean)
- `value[].['@microsoft.graph.downloadUrl']`: Download URL (url)
- `value[].['@microsoft.graph.downloadUrlNoAuth']`: Download URL (No Auth) (url)
- `value[].createdBy`: Created By
- `value[].createdBy.application`: Application
- `value[].createdBy.application.id`: ID
- `value[].createdBy.application.displayName`: Display Name
- `value[].createdBy.user`: User
- `value[].createdBy.user.id`: ID
- `value[].createdBy.user.displayName`: Display Name
- `value[].createdBy.user.email`: Email (email)
- `value[].file`: File
- `value[].file.fileExtension`: File Extension
- `value[].file.mimeType`: MIME Type
- `value[].file.hashes`: Hashes
- `value[].file.hashes.quickXorHash`: Quick XOR Hash
- `value[].fileSystemInfo`: File System Info
- `value[].fileSystemInfo.createdDateTime`: Created (datetime)
- `value[].fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `value[].folder`: Folder
- `value[].folder.childCount`: Child Count (number)
- `value[].lastModifiedBy`: Last Modified By
- `value[].lastModifiedBy.application`: Application
- `value[].lastModifiedBy.application.id`: ID
- `value[].lastModifiedBy.application.displayName`: Display Name
- `value[].lastModifiedBy.user`: User
- `value[].lastModifiedBy.user.id`: ID
- `value[].lastModifiedBy.user.displayName`: Display Name
- `value[].lastModifiedBy.user.email`: Email (email)
- `value[].parentReference`: Parent Reference
- `value[].parentReference.id`: ID
- `value[].parentReference.name`: Name
- `value[].parentReference.driveId`: Drive ID
- `value[].parentReference.driveType`: Drive Type
- `value[].parentReference.path`: Path
- `value[].parentReference.siteId`: Site ID
- `value[].shared`: Shared
- `value[].shared.scope`: Scope

### `microsoft_sharepoint_list_followed_files`

**List Followed Files.** Lists the files and folders the signed-in user follows, one page at a time; each item's remoteItem holds its real drive and item IDs. Needs the user's OneDrive to be provisioned; Follow Drive Item adds to this list. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value

### `microsoft_sharepoint_list_followed_sites`

**List Followed Sites.** Lists the SharePoint sites the signed-in user follows with their IDs, names and URLs, one page at a time. Use Find Site to search all sites; Follow Sites and Unfollow Sites change this list. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].displayName`: Display Name
- `value[].description`: Description
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].webUrl`: Web URL (url)
- `value[].sharepointIds`: SharePoint IDs
- `value[].sharepointIds.siteId`: Site ID
- `value[].sharepointIds.siteUrl`: Site URL (url)
- `value[].sharepointIds.webId`: Web ID
- `value[].siteCollection`: Site Collection
- `value[].siteCollection.hostname`: Hostname

### `microsoft_sharepoint_list_site_drives`

**List Site Drives.** Lists the document libraries (drives) of a SharePoint site with their IDs, names and URLs, one page at a time. Use Get Site Default Drive when you only need the main Documents library. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].name`: Name
- `value[].description`: Description
- `value[].createdDateTime`: Created (datetime)
- `value[].driveType`: Drive Type
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].webUrl`: Web URL (url)
- `value[].createdBy`: Created By
- `value[].createdBy.user`: User
- `value[].createdBy.user.displayName`: Display Name
- `value[].owner`: Owner
- `value[].owner.group`: Group
- `value[].owner.group.id`: ID
- `value[].owner.group.displayName`: Display Name
- `value[].quota`: Quota
- `value[].quota.deleted`: Deleted (number)
- `value[].quota.remaining`: Remaining (filesize)
- `value[].quota.state`: State
- `value[].quota.total`: Total (filesize)
- `value[].quota.used`: Used (filesize)

### `microsoft_sharepoint_list_thumbnails`

**List Thumbnails.** Lists the thumbnail sets of one file or folder, each with small, medium and large image URLs and sizes. Files without a preview return an empty list; List Folder Children, Find File and Search return item IDs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].large`: Large
- `value[].large.height`: Height (number)
- `value[].large.url`: URL (url)
- `value[].large.width`: Width (number)
- `value[].medium`: Medium
- `value[].medium.height`: Height (number)
- `value[].medium.url`: URL (url)
- `value[].medium.width`: Width (number)
- `value[].small`: Small
- `value[].small.height`: Height (number)
- `value[].small.url`: URL (url)
- `value[].small.width`: Width (number)

### `microsoft_sharepoint_permanently_delete_drive_item`

**Permanently Delete Drive Item.** Permanently deletes a file or folder and everything inside it without moving it to the recycle bin, so it cannot be restored. Prefer Delete Drive Item, which keeps the item restorable. List Folder Children, Find File and Search return item IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |

Output fields:

- `success`: Success (boolean)

### `microsoft_sharepoint_replace_file_content`

**Replace File Content.** Overwrites the content of an existing file, keeping its ID, name and sharing links; files over 4 MB are sent through an upload session. Use Upload File to add a new file by folder and name. List Folder Children, Find File and Search return item IDs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | File ID. ID of the existing file to overwrite. Use List Folder Children, Find File or Search to find it. |
| `file` | file | yes |  | File. The new content, as a file URL or base64. Files are not supported; an action that needs one fails. |

Output fields:

- `id`: ID
- `name`: Name
- `createdDateTime`: Created (datetime)
- `lastModifiedDateTime`: Last Modified (datetime)
- `size`: Size (filesize)
- `webUrl`: Web URL (url)
- `cTag`: CTag
- `eTag`: ETag
- `isAuthoritative`: Is Authoritative (boolean)
- `['@microsoft.graph.downloadUrl']`: Download URL (url)
- `createdBy`: Created By
- `createdBy.application`: Application
- `createdBy.application.id`: ID
- `createdBy.application.displayName`: Display Name
- `createdBy.user`: User
- `createdBy.user.id`: ID
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `file`: File
- `file.mimeType`: MIME Type
- `file.hashes`: Hashes
- `file.hashes.quickXorHash`: Quick XOR Hash
- `fileSystemInfo`: File System Info
- `fileSystemInfo.createdDateTime`: Created (datetime)
- `fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.application`: Application
- `lastModifiedBy.application.id`: ID
- `lastModifiedBy.application.displayName`: Display Name
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.id`: ID
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.id`: ID
- `parentReference.name`: Name
- `parentReference.driveId`: Drive ID
- `parentReference.driveType`: Drive Type
- `parentReference.path`: Path
- `parentReference.siteId`: Site ID
- `shared`: Shared
- `shared.scope`: Scope

### `microsoft_sharepoint_unfollow_drive_item`

**Unfollow Drive Item.** Removes a file or folder from the signed-in user's followed items. Needs the user's OneDrive to be provisioned; List Followed Files returns the IDs to pass. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `itemId` | string | yes |  | Item ID. ID of the followed file or folder. Use List Followed Files to find it. |

Output fields:

- `success`: Success (boolean)

### `microsoft_sharepoint_unfollow_sites`

**Unfollow Sites.** Removes one or more SharePoint sites from the sites the signed-in user follows. If some sites fail, the error names the ones that failed and the rest are unfollowed. List Followed Sites returns the site IDs. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteIds` | array | yes |  | Site IDs. IDs of the sites to unfollow, like "contoso.sharepoint.com,<guid>,<guid>". Use List Followed Sites to find them. |

Output fields:

- `siteIds`: Site IDs
- `success`: Success (boolean)

### `microsoft_sharepoint_update_drive_item`

**Update Drive Item.** Renames a file or folder, moves it to another folder of the same drive, or sets its description, changing only the fields you provide; the item keeps its ID. Moving between drives is not supported; use Copy Item for that. List Folder Children, Find File and Search return item and folder IDs. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `name` | string | no |  | New Name. New name, with the extension for files. Leave empty to keep the name. |
| `parentFolderId` | string | no |  | Destination Folder ID. ID of the folder in the same drive to move the item into. For the drive root, use the ID returned by List Folder Children or Get Drive Item, not "root". Leave empty to keep it in place. |
| `description` | string | no |  | Description. New description of the item. Microsoft Graph supports it on OneDrive personal only. Leave empty to keep it. |

Output fields:

- `id`: ID
- `name`: Name
- `createdDateTime`: Created (datetime)
- `lastModifiedDateTime`: Last Modified (datetime)
- `size`: Size (filesize)
- `webUrl`: Web URL (url)
- `eTag`: ETag
- `isAuthoritative`: Is Authoritative (boolean)
- `createdBy`: Created By
- `createdBy.application`: Application
- `createdBy.application.id`: ID
- `createdBy.application.displayName`: Display Name
- `createdBy.user`: User
- `createdBy.user.id`: ID
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `fileSystemInfo`: File System Info
- `fileSystemInfo.createdDateTime`: Created (datetime)
- `fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `folder`: Folder
- `folder.childCount`: Child Count (number)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.application`: Application
- `lastModifiedBy.application.id`: ID
- `lastModifiedBy.application.displayName`: Display Name
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.id`: ID
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.id`: ID
- `parentReference.name`: Name
- `parentReference.driveId`: Drive ID
- `parentReference.driveType`: Drive Type
- `parentReference.path`: Path
- `parentReference.siteId`: Site ID
- `shared`: Shared
- `shared.scope`: Scope

### `microsoft_sharepoint_assign_sensitivity_label`

**Assign Sensitivity Label.** Starts assigning a Purview sensitivity label to a file; Microsoft applies it in the background and this returns the monitor URL without waiting. Use Extract Sensitivity Labels afterwards to check the label on the file. A protected, metered Microsoft API: the app registration needs Microsoft approval and billing set up. Downgrading a label needs a justification. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `sensitivityLabelId` | string | yes |  | Sensitivity Label ID. ID (a GUID) of the sensitivity label to assign, from Microsoft Purview or Extract Sensitivity Labels. |
| `assignmentMethod` | string | no |  | Assignment Method. How the label is assigned: "standard", "privileged" (as an administrator) or "auto". Microsoft uses "standard" when unset. One of `"standard"`, `"privileged"`, `"auto"`. |
| `justificationText` | string | no |  | Justification. Reason recorded for audit. Required when replacing a label with a lower one. |

Output fields:

- `monitorUrl`: Monitor URL (url)
- `status`: HTTP Status (number)

### `microsoft_sharepoint_extract_sensitivity_labels`

**Extract Sensitivity Labels.** Gets the Purview sensitivity labels on a file, re-reading them from the file content when the stored ones are stale, with each label ID and how it was assigned. Use it to check the result of Assign Sensitivity Label. Supported file types only; List Folder Children, Find File or Search return the item ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |

Output fields:

- `labels`: Labels

### `microsoft_sharepoint_get_retention_label`

**Get Retention Label.** Gets the Purview retention label on a file or folder, with its retention settings, whether the record is locked, and who applied it when. List Folder Children, Find File or Search return the item ID. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |

### `microsoft_sharepoint_lock_or_unlock_record`

**Lock or Unlock Record.** Locks or unlocks a file or folder whose Purview retention label classifies it as a record; unlocking allows edits under record versioning. Fails on items without a record label. Get Retention Label shows the label and whether it is locked. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `isRecordLocked` | string | yes |  | Locked. "true" to lock the record, "false" to unlock it. One of `"true"`, `"false"`. |

Output fields:

- `name`: Label Name
- `isLabelAppliedExplicitly`: Applied Explicitly (boolean)
- `labelAppliedDateTime`: Applied At (datetime)
- `labelAppliedBy`: Applied By
- `labelAppliedBy.user`: User
- `labelAppliedBy.user.id`: User ID
- `labelAppliedBy.user.displayName`: Display Name
- `labelAppliedBy.user.email`: Email (email)
- `retentionSettings`: Retention Settings
- `retentionSettings.behaviorDuringRetentionPeriod`: Behavior During Retention Period
- `retentionSettings.isContentUpdateAllowed`: Content Update Allowed (boolean)
- `retentionSettings.isDeleteAllowed`: Delete Allowed (boolean)
- `retentionSettings.isLabelUpdateAllowed`: Label Update Allowed (boolean)
- `retentionSettings.isMetadataUpdateAllowed`: Metadata Update Allowed (boolean)
- `retentionSettings.isRecordLocked`: Record Locked (boolean)

### `microsoft_sharepoint_remove_retention_label`

**Remove Retention Label.** Removes the Purview retention label from a file or folder and clears every retention setting it enforced. Works on non-record labels only: removing a label that marks content as a record needs Sites.FullControl.All, which this connection does not request. Set Retention Label applies a label again. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |

Output fields:

- `removed`: Removed (boolean)

### `microsoft_sharepoint_set_retention_label`

**Set Retention Label.** Applies a Purview retention label, by name, to a file or folder; on a folder every item inside gets the same label. Replaces any label already applied. Changing a label that marks content as a record needs Sites.FullControl.All, which this connection does not request. Get Retention Label shows the current label. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `name` | string | yes |  | Label Name. Exact name of the retention label, as shown in Microsoft Purview. |

Output fields:

- `name`: Label Name
- `isLabelAppliedExplicitly`: Applied Explicitly (boolean)
- `labelAppliedDateTime`: Applied At (datetime)
- `labelAppliedBy`: Applied By
- `labelAppliedBy.user`: User
- `labelAppliedBy.user.id`: User ID
- `labelAppliedBy.user.displayName`: Display Name
- `labelAppliedBy.user.email`: Email (email)
- `retentionSettings`: Retention Settings
- `retentionSettings.behaviorDuringRetentionPeriod`: Behavior During Retention Period
- `retentionSettings.isContentUpdateAllowed`: Content Update Allowed (boolean)
- `retentionSettings.isDeleteAllowed`: Delete Allowed (boolean)
- `retentionSettings.isLabelUpdateAllowed`: Label Update Allowed (boolean)
- `retentionSettings.isMetadataUpdateAllowed`: Metadata Update Allowed (boolean)
- `retentionSettings.isRecordLocked`: Record Locked (boolean)

### `microsoft_sharepoint_get_list_item_changes`

**Get List Item Changes.** Tracks changes to the items of a SharePoint list, one page at a time. The first call returns every item; pass @odata.nextLink back while it is present, then keep @odata.deltaLink and pass it later to get only the items added, changed or deleted since. List Lists returns the list IDs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `includeFields` | string | no |  | Include Column Values. Whether to return the column values (fields) of each item. Defaults to true. One of `"true"`, `"false"`. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next or Delta Link. The @odata.nextLink or @odata.deltaLink value from the previous call. Leave empty to start tracking from the full list. |

Output fields:

- `['@odata.deltaLink']`: Delta Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].createdDateTime`: Created (datetime)
- `value[].eTag`: ETag
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].['@odata.etag']`: ETag
- `value[].webUrl`: Web URL (url)
- `value[].contentType`: Content Type
- `value[].contentType.id`: ID
- `value[].contentType.name`: Name
- `value[].createdBy`: Created By
- `value[].createdBy.application`: Application
- `value[].createdBy.application.id`: ID
- `value[].createdBy.application.displayName`: Display Name
- `value[].createdBy.user`: User
- `value[].createdBy.user.id`: ID
- `value[].createdBy.user.displayName`: Display Name
- `value[].createdBy.user.email`: Email (email)
- `value[].fields`: Fields
- `value[].fields.id`: ID
- `value[].fields.AppAuthorLookupId`: App Author ID
- `value[].fields.AppEditorLookupId`: App Editor ID
- `value[].fields.Attachments`: Attachments (boolean)
- `value[].fields.AuthorLookupId`: Author ID
- `value[].fields._ComplianceFlags`: Compliance Flags
- `value[].fields._ComplianceTag`: Compliance Tag
- `value[].fields._ComplianceTagUserId`: Compliance Tag User ID
- `value[].fields._ComplianceTagWrittenTime`: Compliance Tag Written Time
- `value[].fields.Created`: Created (datetime)
- `value[].fields.Edit`: Edit
- `value[].fields.EditorLookupId`: Editor ID
- `value[].fields.FolderChildCount`: Folder Child Count
- `value[].fields.ItemChildCount`: Item Child Count
- `value[].fields.Modified`: Modified (datetime)
- `value[].fields.['@odata.etag']`: ETag
- `value[].fields.Title`: Title
- `value[].fields._UIVersionString`: Version
- `value[].fields.ContentType`: Content Type
- `value[].fields.LinkTitle`: Link Title
- `value[].fields.LinkTitleNoMenu`: Link Title (No Menu)
- `value[].parentReference`: Parent Reference
- `value[].parentReference.siteId`: Site ID

### `microsoft_sharepoint_get_list_item`

**Get List Item.** Gets one SharePoint list item with its column values (fields), content type and dates. List List Items or Search returns the item IDs; use Get List Item File for the file behind a document library item. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | List Item ID. ID of the list item, a number like "12" sent as text. Use List List Items to find it. |

Output fields:

- `id`: ID
- `createdDateTime`: Created (datetime)
- `eTag`: ETag
- `lastModifiedDateTime`: Last Modified (datetime)
- `['@odata.etag']`: ETag
- `webUrl`: Web URL (url)
- `contentType`: Content Type
- `contentType.id`: ID
- `contentType.name`: Name
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: ID
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `fields`: Fields
- `fields.id`: ID
- `fields.AppAuthorLookupId`: App Author ID
- `fields.AppEditorLookupId`: App Editor ID
- `fields.Attachments`: Attachments (boolean)
- `fields.AuthorLookupId`: Author ID
- `fields._ComplianceFlags`: Compliance Flags
- `fields._ComplianceTag`: Compliance Tag
- `fields._ComplianceTagUserId`: Compliance Tag User ID
- `fields._ComplianceTagWrittenTime`: Compliance Tag Written Time
- `fields.Created`: Created (datetime)
- `fields.Edit`: Edit
- `fields.EditorLookupId`: Editor ID
- `fields.FolderChildCount`: Folder Child Count
- `fields.ItemChildCount`: Item Child Count
- `fields.Modified`: Modified (datetime)
- `fields.['@odata.etag']`: ETag
- `fields.Title`: Title
- `fields._UIVersionString`: Version
- `fields.ContentType`: Content Type
- `fields.LinkTitle`: Link Title
- `fields.LinkTitleNoMenu`: Link Title (No Menu)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.application`: Application
- `lastModifiedBy.application.id`: ID
- `lastModifiedBy.application.displayName`: Display Name
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.id`: ID
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.id`: ID
- `parentReference.siteId`: Site ID

### `microsoft_sharepoint_list_list_items`

**List List Items.** Lists the items of a SharePoint list with their IDs, optionally with column values and narrowed by an OData filter, one page at a time. List Lists returns the list IDs; use Get List Item to read one item again. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `includeFields` | string | no |  | Include Column Values. Whether to return the column values (fields) of each item. Defaults to true. One of `"true"`, `"false"`. |
| `filter` | string | no |  | Filter. OData filter on item properties or columns, like "fields/Status eq 'Done'". Supports eq, ne, lt, gt, le, ge and startswith; indexed columns are safest, as filtering a non-indexed column may fail on large lists. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].createdDateTime`: Created (datetime)
- `value[].eTag`: ETag
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].['@odata.etag']`: ETag
- `value[].webUrl`: Web URL (url)
- `value[].contentType`: Content Type
- `value[].contentType.id`: ID
- `value[].contentType.name`: Name
- `value[].createdBy`: Created By
- `value[].createdBy.user`: User
- `value[].createdBy.user.id`: ID
- `value[].createdBy.user.displayName`: Display Name
- `value[].createdBy.user.email`: Email (email)
- `value[].fields`: Fields
- `value[].fields.id`: ID
- `value[].fields.AppAuthorLookupId`: App Author ID
- `value[].fields.AppEditorLookupId`: App Editor ID
- `value[].fields.Attachments`: Attachments (boolean)
- `value[].fields.AuthorLookupId`: Author ID
- `value[].fields._ComplianceFlags`: Compliance Flags
- `value[].fields._ComplianceTag`: Compliance Tag
- `value[].fields._ComplianceTagUserId`: Compliance Tag User ID
- `value[].fields._ComplianceTagWrittenTime`: Compliance Tag Written Time
- `value[].fields.Created`: Created (datetime)
- `value[].fields.Edit`: Edit
- `value[].fields.EditorLookupId`: Editor ID
- `value[].fields.FolderChildCount`: Folder Child Count
- `value[].fields.ItemChildCount`: Item Child Count
- `value[].fields.Modified`: Modified (datetime)
- `value[].fields.['@odata.etag']`: ETag
- `value[].fields.Title`: Title
- `value[].fields._UIVersionString`: Version
- `value[].fields._CheckinComment`: Check-in Comment
- `value[].fields._CommentCount`: Comment Count
- `value[].fields.ContentType`: Content Type
- `value[].fields._DisplayName`: Display Name
- `value[].fields.DocIcon`: Document Icon
- `value[].fields.FileLeafRef`: File Name
- `value[].fields.FileSizeDisplay`: File Size Display
- `value[].fields._LikeCount`: Like Count
- `value[].fields.LinkFilename`: Link Filename
- `value[].fields.LinkFilenameNoMenu`: Link Filename (No Menu)
- `value[].fields.LinkTitle`: Link Title
- `value[].fields.LinkTitleNoMenu`: Link Title (No Menu)
- `value[].fields.ParentLeafNameLookupId`: Parent Leaf Name ID
- `value[].fields.ParentVersionStringLookupId`: Parent Version ID
- `value[].lastModifiedBy`: Last Modified By
- `value[].lastModifiedBy.application`: Application
- `value[].lastModifiedBy.application.id`: ID
- `value[].lastModifiedBy.application.displayName`: Display Name
- `value[].lastModifiedBy.user`: User
- `value[].lastModifiedBy.user.id`: ID
- `value[].lastModifiedBy.user.displayName`: Display Name
- `value[].lastModifiedBy.user.email`: Email (email)
- `value[].parentReference`: Parent Reference
- `value[].parentReference.id`: ID
- `value[].parentReference.siteId`: Site ID

### `microsoft_sharepoint_get_list`

**Get List.** Gets one SharePoint list with its name, display name, template, URL and dates. List Lists returns the list IDs; use List List Items to read its items. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |

Output fields:

- `id`: ID
- `createdDateTime`: Created (datetime)
- `eTag`: ETag
- `lastModifiedDateTime`: Last Modified (datetime)
- `['@odata.etag']`: ETag
- `webUrl`: Web URL (url)
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.id`: ID
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `list`: List
- `list.contentTypesEnabled`: Content Types Enabled (boolean)
- `list.hidden`: Hidden (boolean)
- `list.template`: Template
- `parentReference`: Parent Reference
- `parentReference.siteId`: Site ID

### `microsoft_sharepoint_list_list_operations`

**List List Operations.** Lists the long-running operations on a SharePoint list, such as column indexing, with their IDs and status, one page at a time. Use Get List Operation to check one operation again. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value

### `microsoft_sharepoint_list_lists`

**List Lists.** Lists the lists and document libraries of a SharePoint site with their IDs, names, templates and URLs, one page at a time. Use Get List to read one list again. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].createdDateTime`: Created (datetime)
- `value[].eTag`: ETag
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].['@odata.etag']`: ETag
- `value[].webUrl`: Web URL (url)
- `value[].name`: Name
- `value[].displayName`: Display Name
- `value[].description`: Description
- `value[].createdBy`: Created By
- `value[].createdBy.user`: User
- `value[].createdBy.user.displayName`: Display Name
- `value[].list`: List
- `value[].list.contentTypesEnabled`: Content Types Enabled (boolean)
- `value[].list.hidden`: Hidden (boolean)
- `value[].list.template`: Template
- `value[].parentReference`: Parent Reference
- `value[].parentReference.siteId`: Site ID

### `microsoft_sharepoint_add_section_web_part`

**Add Section Web Part.** Adds a text or standard web part to one column of a horizontal section on a SharePoint site page, at the end or at a given index. List Section Columns returns the column IDs; changes stay in draft until Publish Page. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `horizontalSectionId` | string | yes |  | Horizontal Section ID. ID of the horizontal section, a number like "1" sent as text. Use List Horizontal Sections to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the horizontal section, a number like "1" sent as text. Use List Section Columns to find it. |
| `webPart` | JSON | yes |  | Web Part. The web part as a JSON object with its "@odata.type". Text: {"@odata.type": "#microsoft.graph.textWebPart", "innerHtml": "<p>Hello</p>"}. Standard: {"@odata.type": "#microsoft.graph.standardWebPart", "webPartType": "<type ID>", "data": {...}}. Supported standard type IDs: Bing Maps e377ea37-9047-43… |
| `index` | number | no |  | Index. Position to insert the web part at, starting at 1. Leave empty to add it at the end. |

Output fields:

- `id`: ID
- `innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_add_vertical_section_web_part`

**Add Vertical Section Web Part.** Adds a text or standard web part to the vertical section of a SharePoint site page, at the end or at a given index. The page needs a vertical section; use Create Vertical Section first. Changes stay in draft until Publish Page. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `webPart` | JSON | yes |  | Web Part. The web part as a JSON object with its "@odata.type". Text: {"@odata.type": "#microsoft.graph.textWebPart", "innerHtml": "<p>Hello</p>"}. Standard: {"@odata.type": "#microsoft.graph.standardWebPart", "webPartType": "<type ID>", "data": {...}}. Supported standard type IDs: Bing Maps e377ea37-9047-43… |
| `index` | number | no |  | Index. Position to insert the web part at, starting at 1. Leave empty to add it at the end. |

Output fields:

- `id`: ID
- `innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_create_horizontal_section`

**Create Horizontal Section.** Creates a horizontal section on a SharePoint site page with a column layout, optionally with its columns and web parts. Microsoft Graph requires a new section ID that the page does not use yet (List Horizontal Sections shows the ones in use). Use Add Section Web Part to add content to an existing column later; changes stay in draft until Publish Page. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `layout` | string | yes |  | Layout. Column layout of the horizontal section. One of `"none"`, `"oneColumn"`, `"twoColumns"`, `"threeColumns"`, `"oneThirdLeftColumn"`, `"oneThirdRightColumn"`, `"fullWidth"`. |
| `emphasis` | string | no |  | Emphasis. Background emphasis of the section. One of `"none"`, `"neutral"`, `"soft"`, `"strong"`. |
| `sectionId` | string | yes |  | Section ID. ID for the new section, a number like "2" sent as text that the page does not use yet. Use List Horizontal Sections to see the IDs in use. |
| `columns` | JSON | no |  | Columns. Columns of the section as a JSON list, like [{"id": "1", "width": 12, "webparts": [{"id": "<new GUID>", "innerHtml": "<p>Hello</p>"}]}]. Leave empty for empty columns. |

Output fields:

- `id`: ID
- `emphasis`: Emphasis
- `layout`: Layout

### `microsoft_sharepoint_create_page`

**Create Page.** Creates a modern page in the Site Pages library of a SharePoint site, optionally with its full canvas layout. The page is created as an unpublished draft; use Publish Page to make it visible, and Create Horizontal Section or Add Section Web Part to add content later. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `name` | string | yes |  | File Name. File name of the page, ending in .aspx, like "team-news.aspx". |
| `title` | string | yes |  | Title. Title of the page. |
| `pageLayout` | string | yes |  | Page Layout. Layout of the page. One of `"article"`, `"home"`. |
| `canvasLayout` | JSON | no |  | Canvas Layout. Content of the page as a JSON object, like {"horizontalSections": [{"id": "1", "layout": "oneColumn", "emphasis": "none", "columns": [{"id": "1", "width": 12, "webparts": [{"id": "<new GUID>", "innerHtml": "<p>Hello</p>"}]}]}]}. Leave empty for a blank page. |

Output fields:

- `id`: ID
- `createdDateTime`: Created (datetime)
- `eTag`: ETag
- `lastModifiedDateTime`: Last Modified (datetime)
- `['@odata.etag']`: ETag
- `webUrl`: Web URL (url)
- `name`: Name
- `title`: Title
- `pageLayout`: Page Layout
- `promotionKind`: Promotion Kind
- `reactions`: Reactions
- `showComments`: Show Comments (boolean)
- `showRecommendedPages`: Show Recommended Pages (boolean)
- `thumbnailWebUrl`: Thumbnail Web URL (image)
- `contentType`: Content Type
- `contentType.id`: ID
- `contentType.name`: Name
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.siteId`: Site ID
- `publishingState`: Publishing State
- `publishingState.level`: Level
- `publishingState.versionId`: Version ID
- `publishingState.checkedOutBy`: Checked Out By
- `publishingState.checkedOutBy.user`: User
- `publishingState.checkedOutBy.user.displayName`: Display Name
- `publishingState.checkedOutBy.user.email`: Email (email)
- `titleArea`: Title Area
- `titleArea.title`: Title
- `titleArea.authorByline`: Author Byline
- `titleArea.authors`: Authors
- `titleArea.enableGradientEffect`: Enable Gradient Effect (boolean)
- `titleArea.layout`: Layout
- `titleArea.showAuthor`: Show Author (boolean)
- `titleArea.showPublishedDate`: Show Published Date (boolean)
- `titleArea.showTextBlockAboveTitle`: Show Text Block Above Title (boolean)
- `titleArea.textAlignment`: Text Alignment

### `microsoft_sharepoint_create_vertical_section`

**Create Vertical Section.** Creates the vertical section (the side column) of a SharePoint site page, with at least one web part, each given a new GUID as its id (Microsoft Graph rejects an empty section). A page has at most one vertical section; use Update Vertical Section to change its emphasis and Add Vertical Section Web Part to add content later. Changes stay in draft until Publish Page. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `emphasis` | string | no |  | Emphasis. Background emphasis of the section. One of `"none"`, `"neutral"`, `"soft"`, `"strong"`. |
| `webParts` | JSON | yes |  | Web Parts. Web parts of the section as a JSON list with at least one item, each with a new GUID as its id, like [{"id": "<new GUID>", "innerHtml": "<p>Hello</p>"}]. |

Output fields:

- `id`: ID
- `emphasis`: Emphasis

### `microsoft_sharepoint_delete_horizontal_section`

**Delete Horizontal Section.** Deletes one horizontal section from a SharePoint site page together with its columns and web parts. List Horizontal Sections returns the section IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `horizontalSectionId` | string | yes |  | Horizontal Section ID. ID of the horizontal section, a number like "1" sent as text. Use List Horizontal Sections to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `horizontalSectionId`: Horizontal Section ID
- `pageId`: Page ID

### `microsoft_sharepoint_delete_page_web_part`

**Delete Page Web Part.** Deletes one web part from a SharePoint site page, found by its ID. List Page Web Parts returns the web part IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `webPartId` | string | yes |  | Web Part ID. ID of the web part (a GUID). Use List Page Web Parts to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `pageId`: Page ID
- `webPartId`: Web Part ID

### `microsoft_sharepoint_delete_page`

**Delete Page.** Deletes one page from the Site Pages library of a SharePoint site. List Pages returns the page IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `pageId`: Page ID

### `microsoft_sharepoint_delete_section_web_part`

**Delete Section Web Part.** Deletes one web part from a column of a horizontal section on a SharePoint site page, found by its index; later web parts move up one index. List Section Web Parts returns the web parts in index order. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `horizontalSectionId` | string | yes |  | Horizontal Section ID. ID of the horizontal section, a number like "1" sent as text. Use List Horizontal Sections to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the horizontal section, a number like "1" sent as text. Use List Section Columns to find it. |
| `webPartIndex` | string | yes |  | Web Part Index. Position of the web part in its column or section, a number like "1" sent as text; the first web part is 1. Use List Section Web Parts to find it. |

Output fields:

- `columnId`: Column ID
- `deleted`: Deleted (boolean)
- `horizontalSectionId`: Horizontal Section ID
- `pageId`: Page ID
- `webPartIndex`: Web Part Index

### `microsoft_sharepoint_delete_vertical_section_web_part`

**Delete Vertical Section Web Part.** Deletes one web part from the vertical section of a SharePoint site page, found by its index; later web parts move up one index. List Vertical Section Web Parts returns the web parts in index order. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `webPartIndex` | string | yes |  | Web Part Index. Position of the web part in its column or section, a number like "1" sent as text; the first web part is 1. Use List Vertical Section Web Parts to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `pageId`: Page ID
- `webPartIndex`: Web Part Index

### `microsoft_sharepoint_delete_vertical_section`

**Delete Vertical Section.** Deletes the vertical section (the side column) of a SharePoint site page together with its web parts. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `pageId`: Page ID

### `microsoft_sharepoint_get_horizontal_section`

**Get Horizontal Section.** Gets one horizontal section of a SharePoint site page with its layout, emphasis, columns and web parts. List Horizontal Sections returns the section IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `horizontalSectionId` | string | yes |  | Horizontal Section ID. ID of the horizontal section, a number like "1" sent as text. Use List Horizontal Sections to find it. |

Output fields:

- `id`: ID
- `emphasis`: Emphasis
- `layout`: Layout

### `microsoft_sharepoint_get_page_web_part`

**Get Page Web Part.** Gets one web part on a SharePoint site page by its ID, with its type and content. List Page Web Parts returns the web part IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `webPartId` | string | yes |  | Web Part ID. ID of the web part (a GUID). Use List Page Web Parts to find it. |

Output fields:

- `id`: ID
- `innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_get_page`

**Get Page.** Gets one SharePoint site page with its metadata, title area and full canvas layout (horizontal sections, columns, vertical section and web parts). List Pages returns the page IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |

Output fields:

- `id`: ID
- `createdDateTime`: Created (datetime)
- `eTag`: ETag
- `lastModifiedDateTime`: Last Modified (datetime)
- `['@odata.etag']`: ETag
- `webUrl`: Web URL (url)
- `name`: Name
- `title`: Title
- `pageLayout`: Page Layout
- `promotionKind`: Promotion Kind
- `reactions`: Reactions
- `showComments`: Show Comments (boolean)
- `showRecommendedPages`: Show Recommended Pages (boolean)
- `thumbnailWebUrl`: Thumbnail Web URL (image)
- `canvasLayout`: Canvas Layout
- `canvasLayout.horizontalSections`: Horizontal Sections
- `contentType`: Content Type
- `contentType.id`: ID
- `contentType.name`: Name
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.siteId`: Site ID
- `publishingState`: Publishing State
- `publishingState.level`: Level
- `publishingState.versionId`: Version ID
- `publishingState.checkedOutBy`: Checked Out By
- `publishingState.checkedOutBy.user`: User
- `publishingState.checkedOutBy.user.displayName`: Display Name
- `publishingState.checkedOutBy.user.email`: Email (email)
- `titleArea`: Title Area
- `titleArea.title`: Title
- `titleArea.authorByline`: Author Byline
- `titleArea.authors`: Authors
- `titleArea.enableGradientEffect`: Enable Gradient Effect (boolean)
- `titleArea.layout`: Layout
- `titleArea.showAuthor`: Show Author (boolean)
- `titleArea.showPublishedDate`: Show Published Date (boolean)
- `titleArea.showTextBlockAboveTitle`: Show Text Block Above Title (boolean)
- `titleArea.textAlignment`: Text Alignment

### `microsoft_sharepoint_get_section_column`

**Get Section Column.** Gets one column of a horizontal section on a SharePoint site page with its width and web parts. List Section Columns returns the column IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `horizontalSectionId` | string | yes |  | Horizontal Section ID. ID of the horizontal section, a number like "1" sent as text. Use List Horizontal Sections to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the horizontal section, a number like "1" sent as text. Use List Section Columns to find it. |

Output fields:

- `id`: ID
- `width`: Width (number)

### `microsoft_sharepoint_get_section_web_part`

**Get Section Web Part.** Gets one web part in a column of a horizontal section on a SharePoint site page by its index. List Section Web Parts returns the web parts in index order. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `horizontalSectionId` | string | yes |  | Horizontal Section ID. ID of the horizontal section, a number like "1" sent as text. Use List Horizontal Sections to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the horizontal section, a number like "1" sent as text. Use List Section Columns to find it. |
| `webPartIndex` | string | yes |  | Web Part Index. Position of the web part in its column or section, a number like "1" sent as text; the first web part is 1. Use List Section Web Parts to find it. |

Output fields:

- `id`: ID
- `innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_get_vertical_section_web_part`

**Get Vertical Section Web Part.** Gets one web part in the vertical section of a SharePoint site page by its index. List Vertical Section Web Parts returns the web parts in index order. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `webPartIndex` | string | yes |  | Web Part Index. Position of the web part in its column or section, a number like "1" sent as text; the first web part is 1. Use List Vertical Section Web Parts to find it. |

Output fields:

- `id`: ID
- `innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_get_vertical_section`

**Get Vertical Section.** Gets the vertical section (the side column) of a SharePoint site page with its emphasis and web parts. Fails with 404 when the page has no vertical section. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |

Output fields:

- `emphasis`: Emphasis

### `microsoft_sharepoint_get_web_part_position`

**Get Web Part Position.** Gets the section, column and index of one web part on a SharePoint site page, found by its ID. List Page Web Parts returns the web part IDs; Get Web Parts by Position does the reverse lookup. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `webPartId` | string | yes |  | Web Part ID. ID of the web part (a GUID). Use List Page Web Parts to find it. |

Output fields:

- `columnId`: Column ID (number)
- `horizontalSectionId`: Horizontal Section ID (number)
- `isInVerticalSection`: In Vertical Section (boolean)
- `webPartIndex`: Web Part Index (number)

### `microsoft_sharepoint_get_web_parts_by_position`

**Get Web Parts by Position.** Gets the web parts at a position on a SharePoint site page: a horizontal section, a column in it, the vertical section, or one index within a column or the vertical section. Get Page or List Horizontal Sections returns the section and column IDs; Get Web Part Position does the reverse lookup. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `horizontalSectionId` | string | no |  | Horizontal Section ID. ID of the horizontal section, a number like "1" sent as text. Use List Horizontal Sections to find it. |
| `columnId` | string | no |  | Column ID. ID of the column in the horizontal section, a number like "1" sent as text. Needs Horizontal Section ID. |
| `isInVerticalSection` | string | no |  | In Vertical Section. Set to true to get the web parts in the vertical section. One of `"true"`, `"false"`. |
| `webPartIndex` | string | no |  | Web Part Index. Position of the web part, a number like "1" sent as text; the first web part is 1. Needs Column ID or In Vertical Section set to true. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_list_horizontal_sections`

**List Horizontal Sections.** Lists the horizontal sections of a SharePoint site page with their IDs, layouts, emphasis and columns. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].emphasis`: Emphasis
- `value[].layout`: Layout

### `microsoft_sharepoint_list_page_web_parts`

**List Page Web Parts.** Lists every web part on a SharePoint site page, across all sections, with its ID, type and content. Use List Section Web Parts or List Vertical Section Web Parts for one section only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_list_pages`

**List Pages.** Lists the pages in the Site Pages library of a SharePoint site with their IDs, names, titles and publishing state, one page at a time. Use Get Page for one page with its sections and web parts. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].createdDateTime`: Created (datetime)
- `value[].eTag`: ETag
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].['@odata.etag']`: ETag
- `value[].webUrl`: Web URL (url)
- `value[].name`: Name
- `value[].title`: Title
- `value[].pageLayout`: Page Layout
- `value[].promotionKind`: Promotion Kind
- `value[].reactions`: Reactions
- `value[].showComments`: Show Comments (boolean)
- `value[].showRecommendedPages`: Show Recommended Pages (boolean)
- `value[].thumbnailWebUrl`: Thumbnail Web URL (image)
- `value[].contentType`: Content Type
- `value[].contentType.id`: ID
- `value[].contentType.name`: Name
- `value[].createdBy`: Created By
- `value[].createdBy.user`: User
- `value[].createdBy.user.displayName`: Display Name
- `value[].createdBy.user.email`: Email (email)
- `value[].lastModifiedBy`: Last Modified By
- `value[].lastModifiedBy.user`: User
- `value[].lastModifiedBy.user.displayName`: Display Name
- `value[].lastModifiedBy.user.email`: Email (email)
- `value[].parentReference`: Parent Reference
- `value[].parentReference.siteId`: Site ID
- `value[].publishingState`: Publishing State
- `value[].publishingState.level`: Level
- `value[].publishingState.versionId`: Version ID
- `value[].publishingState.checkedOutBy`: Checked Out By
- `value[].publishingState.checkedOutBy.user`: User
- `value[].publishingState.checkedOutBy.user.displayName`: Display Name
- `value[].publishingState.checkedOutBy.user.email`: Email (email)
- `value[].titleArea`: Title Area
- `value[].titleArea.title`: Title
- `value[].titleArea.authorByline`: Author Byline
- `value[].titleArea.authors`: Authors
- `value[].titleArea.enableGradientEffect`: Enable Gradient Effect (boolean)
- `value[].titleArea.layout`: Layout
- `value[].titleArea.showAuthor`: Show Author (boolean)
- `value[].titleArea.showPublishedDate`: Show Published Date (boolean)
- `value[].titleArea.showTextBlockAboveTitle`: Show Text Block Above Title (boolean)
- `value[].titleArea.textAlignment`: Text Alignment

### `microsoft_sharepoint_list_section_columns`

**List Section Columns.** Lists the columns of one horizontal section on a SharePoint site page with their IDs, widths and web parts. List Horizontal Sections returns the section IDs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `horizontalSectionId` | string | yes |  | Horizontal Section ID. ID of the horizontal section, a number like "1" sent as text. Use List Horizontal Sections to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].width`: Width (number)

### `microsoft_sharepoint_list_section_web_parts`

**List Section Web Parts.** Lists the web parts in one column of a horizontal section on a SharePoint site page in order; a web part position in this list is its Web Part Index. List Section Columns returns the column IDs. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `horizontalSectionId` | string | yes |  | Horizontal Section ID. ID of the horizontal section, a number like "1" sent as text. Use List Horizontal Sections to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the horizontal section, a number like "1" sent as text. Use List Section Columns to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_list_vertical_section_web_parts`

**List Vertical Section Web Parts.** Lists the web parts in the vertical section of a SharePoint site page in order; a web part position in this list is its Web Part Index. Use List Page Web Parts for the whole page. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_update_horizontal_section`

**Update Horizontal Section.** Changes only the given layout and emphasis of one horizontal section on a SharePoint site page. List Horizontal Sections returns the section IDs; changes stay in draft until Publish Page. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `horizontalSectionId` | string | yes |  | Horizontal Section ID. ID of the horizontal section, a number like "1" sent as text. Use List Horizontal Sections to find it. |
| `layout` | string | no |  | Layout. Column layout of the horizontal section. One of `"none"`, `"oneColumn"`, `"twoColumns"`, `"threeColumns"`, `"oneThirdLeftColumn"`, `"oneThirdRightColumn"`, `"fullWidth"`. |
| `emphasis` | string | no |  | Emphasis. Background emphasis of the section. One of `"none"`, `"neutral"`, `"soft"`, `"strong"`. |

Output fields:

- `id`: ID
- `emphasis`: Emphasis
- `layout`: Layout

### `microsoft_sharepoint_update_page_web_part`

**Update Page Web Part.** Replaces the content of one web part on a SharePoint site page, found by its ID. List Page Web Parts returns the web part IDs; changes stay in draft until Publish Page. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `webPartId` | string | yes |  | Web Part ID. ID of the web part (a GUID). Use List Page Web Parts to find it. |
| `webPart` | JSON | yes |  | Web Part. The web part as a JSON object with its "@odata.type". Text: {"@odata.type": "#microsoft.graph.textWebPart", "innerHtml": "<p>Hello</p>"}. Standard: {"@odata.type": "#microsoft.graph.standardWebPart", "webPartType": "<type ID>", "data": {...}}. Supported standard type IDs: Bing Maps e377ea37-9047-43… |

Output fields:

- `id`: ID
- `innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_update_page`

**Update Page.** Updates only the given fields of a SharePoint site page: title, description, thumbnail, comments, recommended pages, news promotion, title area or the whole canvas layout. Canvas Layout replaces the entire page content, so read it first with Get Page; to change one section or web part use the section and web part actions instead. Changes stay in draft until Publish Page. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `title` | string | no |  | Title. New title of the page. |
| `description` | string | no |  | Description. New description of the page. |
| `thumbnailWebUrl` | string | no |  | Thumbnail URL. URL of the page thumbnail image. |
| `showComments` | string | no |  | Show Comments. Whether comments show at the bottom of the page. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `showRecommendedPages` | string | no |  | Show Recommended Pages. Whether recommended pages show at the bottom of the page. Leave empty to keep the current setting. One of `"true"`, `"false"`. |
| `promotionKind` | string | no |  | Promotion Kind. Set to newsPost to promote the page to a news post. Demoting a news post is not supported. One of `"newsPost"`. |
| `titleArea` | JSON | no |  | Title Area. Title area settings as a JSON object, like {"layout": "colorBlock", "textAlignment": "left", "showAuthor": true}. |
| `canvasLayout` | JSON | no |  | Canvas Layout. The whole page content as a JSON object with "horizontalSections" and optionally "verticalSection". Replaces all existing content. |

Output fields:

- `id`: ID
- `createdDateTime`: Created (datetime)
- `eTag`: ETag
- `lastModifiedDateTime`: Last Modified (datetime)
- `['@odata.etag']`: ETag
- `webUrl`: Web URL (url)
- `name`: Name
- `title`: Title
- `description`: Description
- `pageLayout`: Page Layout
- `promotionKind`: Promotion Kind
- `reactions`: Reactions
- `showComments`: Show Comments (boolean)
- `showRecommendedPages`: Show Recommended Pages (boolean)
- `thumbnailWebUrl`: Thumbnail Web URL (image)
- `contentType`: Content Type
- `contentType.id`: ID
- `contentType.name`: Name
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)
- `parentReference`: Parent Reference
- `parentReference.siteId`: Site ID
- `publishingState`: Publishing State
- `publishingState.level`: Level
- `publishingState.versionId`: Version ID
- `titleArea`: Title Area
- `titleArea.title`: Title
- `titleArea.authorByline`: Author Byline
- `titleArea.authors`: Authors
- `titleArea.enableGradientEffect`: Enable Gradient Effect (boolean)
- `titleArea.layout`: Layout
- `titleArea.showAuthor`: Show Author (boolean)
- `titleArea.showPublishedDate`: Show Published Date (boolean)
- `titleArea.showTextBlockAboveTitle`: Show Text Block Above Title (boolean)
- `titleArea.textAlignment`: Text Alignment

### `microsoft_sharepoint_update_section_web_part`

**Update Section Web Part.** Replaces the content of one web part in a column of a horizontal section on a SharePoint site page, found by its index. List Section Web Parts returns the web parts in index order; changes stay in draft until Publish Page. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `horizontalSectionId` | string | yes |  | Horizontal Section ID. ID of the horizontal section, a number like "1" sent as text. Use List Horizontal Sections to find it. |
| `columnId` | string | yes |  | Column ID. ID of the column in the horizontal section, a number like "1" sent as text. Use List Section Columns to find it. |
| `webPartIndex` | string | yes |  | Web Part Index. Position of the web part in its column or section, a number like "1" sent as text; the first web part is 1. Use List Section Web Parts to find it. |
| `webPart` | JSON | yes |  | Web Part. The web part as a JSON object with its "@odata.type". Text: {"@odata.type": "#microsoft.graph.textWebPart", "innerHtml": "<p>Hello</p>"}. Standard: {"@odata.type": "#microsoft.graph.standardWebPart", "webPartType": "<type ID>", "data": {...}}. Supported standard type IDs: Bing Maps e377ea37-9047-43… |

Output fields:

- `id`: ID
- `innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_update_vertical_section_web_part`

**Update Vertical Section Web Part.** Replaces the content of one web part in the vertical section of a SharePoint site page, found by its index. List Vertical Section Web Parts returns the web parts in index order; changes stay in draft until Publish Page. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `webPartIndex` | string | yes |  | Web Part Index. Position of the web part in its column or section, a number like "1" sent as text; the first web part is 1. Use List Vertical Section Web Parts to find it. |
| `webPart` | JSON | yes |  | Web Part. The web part as a JSON object with its "@odata.type". Text: {"@odata.type": "#microsoft.graph.textWebPart", "innerHtml": "<p>Hello</p>"}. Standard: {"@odata.type": "#microsoft.graph.standardWebPart", "webPartType": "<type ID>", "data": {...}}. Supported standard type IDs: Bing Maps e377ea37-9047-43… |

Output fields:

- `id`: ID
- `innerHtml`: Inner HTML (html)

### `microsoft_sharepoint_update_vertical_section`

**Update Vertical Section.** Sets the background emphasis of the vertical section (the side column) of a SharePoint site page. Use the vertical section web part actions to change its content; changes stay in draft until Publish Page. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `pageId` | string | yes |  | Page ID. ID of the site page (a GUID). Use List Pages to find it. |
| `emphasis` | string | yes |  | Emphasis. Background emphasis of the section. One of `"none"`, `"neutral"`, `"soft"`, `"strong"`. |

Output fields:

- `emphasis`: Emphasis

### `microsoft_sharepoint_create_sharing_link`

**Create Sharing Link.** Creates a view, edit or embed sharing link for a file or folder, or returns the existing link of that type. Use Invite to File to share with named people by email instead; Grant Sharing Link Access adds people to the link. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `type` | string | yes |  | Link Type. "view" for read-only, "edit" for read-write, "embed" for an embeddable link (OneDrive personal only). One of `"view"`, `"edit"`, `"embed"`. |
| `scope` | string | no |  | Scope. Who can use the link: "anonymous", "organization" or "users". Leave empty for the organization default. One of `"anonymous"`, `"organization"`, `"users"`. |
| `expirationDateTime` | ISO date-time string | no |  | Expiration Date. When the link expires, in ISO 8601 format like "2026-12-31T23:59:59Z". |

Output fields:

- `id`: ID
- `hasPassword`: Has Password (boolean)
- `roles`: Roles
- `shareId`: Share ID
- `link`: Link
- `link.preventsDownload`: Prevents Download (boolean)
- `link.scope`: Scope
- `link.type`: Type
- `link.webUrl`: Web URL (url)

### `microsoft_sharepoint_delete_file_permission`

**Delete File Permission.** Permanently removes one direct sharing permission or sharing link from a file or folder; inherited permissions cannot be removed here. List File Permissions returns the permission IDs; use Revoke File Permission Grants to remove only some people from a sharing link. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `permissionId` | string | yes |  | Permission ID. ID of the permission to remove. Use List File Permissions to find it. |

Output fields:

- `deleted`: Deleted (boolean)
- `permissionId`: Permission ID

### `microsoft_sharepoint_get_file_permission`

**Get File Permission.** Gets one sharing permission on a file or folder, with its roles, grantees, sharing link and where it is inherited from. List File Permissions returns the permission IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `permissionId` | string | yes |  | Permission ID. ID of the permission. Use List File Permissions to find it. |

Output fields:

- `id`: ID
- `grantedToIdentities`: Granted To Identities
- `grantedToIdentitiesV2`: Granted To Identities V2
- `hasPassword`: Has Password (boolean)
- `roles`: Roles
- `shareId`: Share ID
- `link`: Link
- `link.preventsDownload`: Prevents Download (boolean)
- `link.scope`: Scope
- `link.type`: Type
- `link.webUrl`: Web URL (url)

### `microsoft_sharepoint_get_shared_item`

**Get Shared Item.** Resolves a SharePoint or OneDrive sharing URL to the shared item's ID, name and owner. Takes the full sharing URL, like one returned by Create Sharing Link. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sharingUrl` | string | yes |  | Sharing URL. The full sharing link URL. Create Sharing Link returns it as link.webUrl. |

Output fields:

- `id`: ID
- `name`: Name

### `microsoft_sharepoint_grant_sharing_link_access`

**Grant Sharing Link Access.** Adds people by email address to an existing sharing link, given the link URL from Create Sharing Link or List File Permissions. The role must match the link's role unless it is an existing-access link. The returned link may have a new URL. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sharingUrl` | string | yes |  | Sharing URL. The sharing link URL (link.webUrl). Use Create Sharing Link or List File Permissions to find it. |
| `recipients` | array | yes |  | Recipients. Email addresses of the people to give access to. |
| `role` | string | yes |  | Role. Access to grant: "read" or "write". One of `"read"`, `"write"`. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].grantedToIdentities`: Granted To Identities
- `value[].hasPassword`: Has Password (boolean)
- `value[].roles`: Roles
- `value[].link`: Link
- `value[].link.preventsDownload`: Prevents Download (boolean)
- `value[].link.scope`: Scope
- `value[].link.type`: Type
- `value[].link.webUrl`: Web URL (url)

### `microsoft_sharepoint_invite_to_file`

**Invite to File.** Grants people read or write access to a file or folder by email address, optionally emailing them an invitation. Use Create Sharing Link for a link anyone in scope can open instead. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `recipients` | array | yes |  | Recipients. Email addresses of the people to share with. |
| `role` | string | yes |  | Role. Access to grant: "read" or "write". One of `"read"`, `"write"`. |
| `message` | string | no |  | Message. Plain text message included in the invitation, up to 2,000 characters. |
| `sendInvitation` | string | no |  | Send Invitation. "true" to email the recipients a sharing link, "false" to grant access without notifying them. One of `"true"`, `"false"`. |
| `requireSignIn` | string | no |  | Require Sign-In. "true" if recipients must sign in to view the item. One of `"true"`, `"false"`. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].roles`: Roles
- `value[].grantedTo`: Granted To
- `value[].grantedTo.user`: User
- `value[].grantedTo.user.id`: ID
- `value[].grantedTo.user.displayName`: Display Name
- `value[].grantedTo.user.email`: Email (email)
- `value[].grantedToV2`: Granted To V2
- `value[].grantedToV2.user`: User
- `value[].grantedToV2.user.id`: ID
- `value[].grantedToV2.user.displayName`: Display Name
- `value[].grantedToV2.user.email`: Email (email)

### `microsoft_sharepoint_list_file_permissions`

**List File Permissions.** Lists the sharing permissions on a file or folder, both direct and inherited, with their IDs, roles, grantees and sharing links, one page at a time. Use the permission IDs with Get, Update or Delete File Permission. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].grantedToIdentities`: Granted To Identities
- `value[].grantedToIdentitiesV2`: Granted To Identities V2
- `value[].hasPassword`: Has Password (boolean)
- `value[].roles`: Roles
- `value[].shareId`: Share ID
- `value[].grantedTo`: Granted To
- `value[].grantedTo.user`: User
- `value[].grantedTo.user.id`: ID
- `value[].grantedTo.user.displayName`: Display Name
- `value[].grantedToV2`: Granted To V2
- `value[].grantedToV2.group`: Group
- `value[].grantedToV2.group.id`: ID
- `value[].grantedToV2.group.displayName`: Display Name
- `value[].grantedToV2.sharePointGroup`: SharePoint Group
- `value[].grantedToV2.sharePointGroup.id`: ID
- `value[].grantedToV2.sharePointGroup.title`: Title
- `value[].grantedToV2.sharePointGroup.principalId`: Principal ID
- `value[].grantedToV2.siteGroup`: Site Group
- `value[].grantedToV2.siteGroup.id`: ID
- `value[].grantedToV2.siteGroup.displayName`: Display Name
- `value[].grantedToV2.siteGroup.loginName`: Login Name
- `value[].grantedToV2.siteUser`: Site User
- `value[].grantedToV2.siteUser.id`: ID
- `value[].grantedToV2.siteUser.displayName`: Display Name
- `value[].grantedToV2.siteUser.loginName`: Login Name
- `value[].link`: Link
- `value[].link.preventsDownload`: Prevents Download (boolean)
- `value[].link.scope`: Scope
- `value[].link.type`: Type
- `value[].link.webUrl`: Web URL (url)

### `microsoft_sharepoint_list_list_item_permissions`

**List List Item Permissions.** Lists the permissions on one SharePoint list item with their IDs, roles and grantees, one page at a time. Requires the signed-in user to be able to manage permissions on the site; use List List Permissions for the whole list. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | List Item ID. ID of the list item, a number like "12" sent as text. Use List List Items to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].inheritedFrom`: Inherited From
- `value[].roles`: Roles
- `value[].shareId`: Share ID
- `value[].grantedTo`: Granted To
- `value[].grantedTo.user`: User
- `value[].grantedTo.user.id`: ID
- `value[].grantedTo.user.displayName`: Display Name
- `value[].grantedToV2`: Granted To V2
- `value[].grantedToV2.group`: Group
- `value[].grantedToV2.group.id`: ID
- `value[].grantedToV2.group.displayName`: Display Name
- `value[].grantedToV2.sharePointGroup`: SharePoint Group
- `value[].grantedToV2.sharePointGroup.id`: ID
- `value[].grantedToV2.sharePointGroup.title`: Title
- `value[].grantedToV2.sharePointGroup.principalId`: Principal ID
- `value[].grantedToV2.siteGroup`: Site Group
- `value[].grantedToV2.siteGroup.id`: ID
- `value[].grantedToV2.siteGroup.displayName`: Display Name
- `value[].grantedToV2.siteGroup.loginName`: Login Name
- `value[].grantedToV2.siteUser`: Site User
- `value[].grantedToV2.siteUser.id`: ID
- `value[].grantedToV2.siteUser.displayName`: Display Name
- `value[].grantedToV2.siteUser.loginName`: Login Name

### `microsoft_sharepoint_list_list_permissions`

**List List Permissions.** Lists the permissions on a SharePoint list with their IDs, roles and grantees, one page at a time. Requires the signed-in user to be able to manage permissions on the site; use List List Item Permissions for a single item. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].inheritedFrom`: Inherited From
- `value[].roles`: Roles
- `value[].shareId`: Share ID
- `value[].grantedTo`: Granted To
- `value[].grantedTo.user`: User
- `value[].grantedTo.user.id`: ID
- `value[].grantedTo.user.displayName`: Display Name
- `value[].grantedToV2`: Granted To V2
- `value[].grantedToV2.group`: Group
- `value[].grantedToV2.group.id`: ID
- `value[].grantedToV2.group.displayName`: Display Name
- `value[].grantedToV2.sharePointGroup`: SharePoint Group
- `value[].grantedToV2.sharePointGroup.id`: ID
- `value[].grantedToV2.sharePointGroup.title`: Title
- `value[].grantedToV2.sharePointGroup.principalId`: Principal ID
- `value[].grantedToV2.siteGroup`: Site Group
- `value[].grantedToV2.siteGroup.id`: ID
- `value[].grantedToV2.siteGroup.displayName`: Display Name
- `value[].grantedToV2.siteGroup.loginName`: Login Name
- `value[].grantedToV2.siteUser`: Site User
- `value[].grantedToV2.siteUser.id`: ID
- `value[].grantedToV2.siteUser.displayName`: Display Name
- `value[].grantedToV2.siteUser.loginName`: Login Name

### `microsoft_sharepoint_revoke_file_permission_grants`

**Revoke File Permission Grants.** Removes some people from a sharing link that is scoped to specific users, keeping the link for everyone else. Only works on such sharing links, not direct grants or anonymous and organization links; use Delete File Permission for those. List File Permissions returns the permission IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `permissionId` | string | yes |  | Permission ID. ID of the sharing link permission. Use List File Permissions to find it. |
| `grantees` | array | yes |  | Grantees. Email addresses of the people whose access to the link is revoked. |

Output fields:

- `id`: ID
- `grantedToIdentities`: Granted To Identities
- `grantedToIdentitiesV2`: Granted To Identities V2
- `hasPassword`: Has Password (boolean)
- `roles`: Roles
- `shareId`: Share ID
- `link`: Link
- `link.preventsDownload`: Prevents Download (boolean)
- `link.scope`: Scope
- `link.type`: Type
- `link.webUrl`: Web URL (url)

### `microsoft_sharepoint_update_file_permission`

**Update File Permission.** Sets the role (read, write or owner) of one direct sharing permission on a file or folder. List File Permissions returns the permission IDs; organization and people sharing links cannot be changed this way. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `permissionId` | string | yes |  | Permission ID. ID of the permission to change. Use List File Permissions to find it. |
| `role` | string | yes |  | Role. The new role: "read", "write" or "owner". One of `"read"`, `"write"`, `"owner"`. |

Output fields:

- `id`: ID
- `roles`: Roles
- `shareId`: Share ID
- `grantedTo`: Granted To
- `grantedTo.user`: User
- `grantedTo.user.id`: ID
- `grantedTo.user.displayName`: Display Name
- `grantedTo.user.email`: Email (email)
- `grantedToV2`: Granted To V2
- `grantedToV2.siteUser`: Site User
- `grantedToV2.siteUser.id`: ID
- `grantedToV2.siteUser.displayName`: Display Name
- `grantedToV2.siteUser.email`: Email (email)
- `grantedToV2.siteUser.loginName`: Login Name
- `grantedToV2.user`: User
- `grantedToV2.user.id`: ID
- `grantedToV2.user.displayName`: Display Name
- `grantedToV2.user.email`: Email (email)

### `microsoft_sharepoint_search`

**Search.** Runs a KQL search across the SharePoint sites and OneDrive the user can access and returns ranked hits for the chosen entity types, each with the resource and its IDs. Use From and Size to page; use Find File or Find Site for a simple name lookup. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `entityTypes` | array | yes |  | Entity Types. Kinds of results to return: driveItem (files and folders), listItem, list, site or drive (document libraries). One of `"driveItem"`, `"listItem"`, `"list"`, `"site"`, `"drive"`. |
| `queryString` | string | yes |  | Query. KQL search query, like "budget filetype:xlsx" or "contoso AND path:\"https://contoso.sharepoint.com/sites/hr\"". |
| `from` | number | no | `0` | From. Offset of the first result, starting at 0. Defaults to 0. |
| `size` | number | no | `25` | Size. Number of results to return, from 1 to 500. Defaults to 25. |

Output fields:

- `value`: Value
- `value[].searchTerms`: Search Terms
- `value[].hitsContainers`: Hits Containers
- `value[].hitsContainers[].moreResultsAvailable`: More Results Available (boolean)
- `value[].hitsContainers[].total`: Total (number)
- `value[].hitsContainers[].hits`: Hits
- `value[].hitsContainers[].hits[].hitId`: Hit ID
- `value[].hitsContainers[].hits[].rank`: Rank (number)
- `value[].hitsContainers[].hits[].summary`: Summary
- `value[].hitsContainers[].hits[].resource`: Resource
- `value[].hitsContainers[].hits[].resource.id`: ID
- `value[].hitsContainers[].hits[].resource.name`: Name
- `value[].hitsContainers[].hits[].resource.createdDateTime`: Created (datetime)
- `value[].hitsContainers[].hits[].resource.lastModifiedDateTime`: Last Modified (datetime)
- `value[].hitsContainers[].hits[].resource.size`: Size (filesize)
- `value[].hitsContainers[].hits[].resource.webUrl`: Web URL (url)
- `value[].hitsContainers[].hits[].resource.createdBy`: Created By
- `value[].hitsContainers[].hits[].resource.createdBy.user`: User
- `value[].hitsContainers[].hits[].resource.file`: File
- `value[].hitsContainers[].hits[].resource.file.mimeType`: MIME Type
- `value[].hitsContainers[].hits[].resource.fileSystemInfo`: File System Info
- `value[].hitsContainers[].hits[].resource.fileSystemInfo.createdDateTime`: Created (datetime)
- `value[].hitsContainers[].hits[].resource.fileSystemInfo.lastModifiedDateTime`: Last Modified (datetime)
- `value[].hitsContainers[].hits[].resource.lastModifiedBy`: Last Modified By
- `value[].hitsContainers[].hits[].resource.lastModifiedBy.user`: User
- `value[].hitsContainers[].hits[].resource.listItem`: List Item
- `value[].hitsContainers[].hits[].resource.listItem.id`: ID
- `value[].hitsContainers[].hits[].resource.listItem.fields`: Fields
- `value[].hitsContainers[].hits[].resource.parentReference`: Parent Reference
- `value[].hitsContainers[].hits[].resource.parentReference.id`: ID
- `value[].hitsContainers[].hits[].resource.parentReference.driveId`: Drive ID
- `value[].hitsContainers[].hits[].resource.parentReference.sharepointIds`: SharePoint IDs
- `value[].hitsContainers[].hits[].resource.parentReference.siteId`: Site ID

### `microsoft_sharepoint_get_list_operation`

**Get List Operation.** Gets the current status, progress and error of one long-running operation on a SharePoint list. Reads it once and does not wait; List List Operations returns the operation IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `operationId` | string | yes |  | Operation ID. ID of the operation. Use List List Operations to find it. |

Output fields:

- `id`: Operation ID
- `createdDateTime`: Created (datetime)
- `lastActionDateTime`: Last Action At (datetime)
- `percentageComplete`: Percent Complete (number)
- `resourceId`: Resource ID
- `resourceLocation`: Resource Location (url)
- `status`: Status
- `statusDetail`: Status Detail
- `type`: Type
- `error`: Error
- `error.code`: Code
- `error.message`: Message

### `microsoft_sharepoint_get_root_site`

**Get Root Site.** Gets the tenant's root SharePoint site with its ID, name, URL and hostname. Use it to learn the SharePoint hostname for Get Site by Path, or as a starting site for List Subsites. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `createdDateTime`: Created (datetime)
- `lastModifiedDateTime`: Last Modified (datetime)
- `root`: Root
- `webUrl`: Web URL (url)
- `siteCollection`: Site Collection
- `siteCollection.hostname`: Hostname

### `microsoft_sharepoint_get_site_by_path`

**Get Site by Path.** Gets a SharePoint site from its URL parts, such as hostname "contoso.sharepoint.com" and path "/sites/marketing", and returns its site ID. Leave the path empty for the root site of that hostname. Use Find Site instead when you only know the site name. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `hostname` | string | yes |  | Hostname. SharePoint hostname, like "contoso.sharepoint.com". Get Root Site returns it. |
| `relativePath` | string | no |  | Server-Relative Path. Path of the site under the hostname, like "/sites/marketing". Leave empty for the root site. |

Output fields:

- `id`: ID
- `name`: Name
- `displayName`: Display Name
- `description`: Description
- `createdDateTime`: Created (datetime)
- `lastModifiedDateTime`: Last Modified (datetime)
- `root`: Root
- `webUrl`: Web URL (url)
- `siteCollection`: Site Collection
- `siteCollection.hostname`: Hostname

### `microsoft_sharepoint_get_site_operation`

**Get Site Operation.** Gets the current status, progress and error of one long-running operation on a SharePoint site. Reads it once and does not wait; List Site Operations returns the operation IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `operationId` | string | yes |  | Operation ID. ID of the operation. Use List Site Operations to find it. |

Output fields:

- `id`: Operation ID
- `createdDateTime`: Created (datetime)
- `lastActionDateTime`: Last Action At (datetime)
- `percentageComplete`: Percent Complete (number)
- `resourceId`: Resource ID
- `resourceLocation`: Resource Location (url)
- `status`: Status
- `statusDetail`: Status Detail
- `type`: Type
- `error`: Error
- `error.code`: Code
- `error.message`: Message

### `microsoft_sharepoint_list_site_operations`

**List Site Operations.** Lists the long-running operations on a SharePoint site, such as column indexing, with their IDs and status, one page at a time. Use Get Site Operation to check one operation again. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value

### `microsoft_sharepoint_list_subsites`

**List Subsites.** Lists the direct subsites of a SharePoint site with their IDs, names and URLs, one page at a time. Use Find Site to search all sites by name instead. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value

### `microsoft_sharepoint_create_document_set_version`

**Create Document Set Version.** Captures the current state of a document set and its items as a new version that Restore Document Set Version can return to. Each call adds another version. Works only on a document set item in a library with the Document Sets feature enabled; List List Items returns the item ID. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | Document Set Item ID. List item ID of the document set, a number like "12" sent as text. Use List List Items to find it. |
| `comment` | string | no |  | Comment. Comment about the captured version. |
| `shouldCaptureMinorVersion` | string | no |  | Capture Minor Versions. "true" also captures minor versions of the items; "false" captures only major versions. Microsoft Graph defaults to "false". One of `"true"`, `"false"`. |

Output fields:

- `id`: ID
- `comment`: Comment
- `createdDateTime`: Created (datetime)
- `items`: Items
- `lastModifiedDateTime`: Last Modified (datetime)
- `shouldCaptureMinorVersion`: Capture Minor Version (boolean)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)

### `microsoft_sharepoint_delete_document_set_version`

**Delete Document Set Version.** Permanently deletes one captured version of a document set; the document set and its current items are not changed. List Document Set Versions returns the version IDs. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | Document Set Item ID. List item ID of the document set, a number like "12" sent as text. Use List List Items to find it. |
| `documentSetVersionId` | string | yes |  | Document Set Version ID. ID of the document set version to delete, like "1". Use List Document Set Versions to find it. |

Output fields:

- `documentSetVersionId`: Document Set Version ID
- `listId`: List ID
- `listItemId`: List Item ID
- `siteId`: Site ID
- `success`: Success (boolean)

### `microsoft_sharepoint_download_file_version`

**Download File Version.** Downloads the content of a previous version of a file in a document library and returns it as a file with the version details. Microsoft Graph rejects the current version; use Download File for that. List File Versions returns the version IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `versionId` | string | yes |  | Version ID. ID of a previous file version, like "1.0". Use List File Versions to find it. |

Output fields:

- `file`: File (url)
- `fileName`: File Name
- `version`: Version
- `version.id`: ID
- `version.lastModifiedDateTime`: Last Modified (datetime)
- `version.['@microsoft.graph.downloadUrl']`: Download URL (url)
- `version.size`: Size (filesize)
- `version.lastModifiedBy`: Last Modified By
- `version.lastModifiedBy.application`: Application
- `version.lastModifiedBy.application.id`: ID
- `version.lastModifiedBy.application.displayName`: Display Name
- `version.lastModifiedBy.user`: User
- `version.lastModifiedBy.user.id`: ID
- `version.lastModifiedBy.user.displayName`: Display Name
- `version.lastModifiedBy.user.email`: Email (email)

### `microsoft_sharepoint_get_document_set_version`

**Get Document Set Version.** Gets one captured version of a document set with its comment, creator and the item versions it holds. List Document Set Versions returns the version IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | Document Set Item ID. List item ID of the document set, a number like "12" sent as text. Use List List Items to find it. |
| `documentSetVersionId` | string | yes |  | Document Set Version ID. ID of the document set version, like "1". Use List Document Set Versions to find it. |

Output fields:

- `id`: ID
- `comment`: Comment
- `createdDateTime`: Created (datetime)
- `items`: Items
- `lastModifiedDateTime`: Last Modified (datetime)
- `shouldCaptureMinorVersion`: Capture Minor Version (boolean)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Display Name
- `createdBy.user.email`: Email (email)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)

### `microsoft_sharepoint_get_file_version`

**Get File Version.** Gets the size and modification details of one version of a file in a document library, without its content. Use Download File Version for the content; List File Versions returns the version IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `versionId` | string | yes |  | Version ID. ID of the file version, like "2.0". Use List File Versions to find it. |

Output fields:

- `id`: ID
- `lastModifiedDateTime`: Last Modified (datetime)
- `['@microsoft.graph.downloadUrl']`: Download URL (url)
- `size`: Size (filesize)
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.application`: Application
- `lastModifiedBy.application.id`: ID
- `lastModifiedBy.application.displayName`: Display Name
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.id`: ID
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)

### `microsoft_sharepoint_get_list_item_version`

**Get List Item Version.** Gets one version of a SharePoint list item with the field values it had in that version. List List Item Versions returns the version IDs. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | List Item ID. ID of the list item, a number like "12" sent as text. Use List List Items to find it. |
| `versionId` | string | yes |  | Version ID. ID of the list item version, like "1.0". Use List List Item Versions to find it. |

Output fields:

- `id`: ID
- `lastModifiedDateTime`: Last Modified (datetime)
- `fields`: Fields
- `fields.id`: ID
- `fields.AppAuthorLookupId`: App Author ID
- `fields.AppEditorLookupId`: App Editor ID
- `fields.Attachments`: Attachments (boolean)
- `fields.AuthorLookupId`: Author ID
- `fields._ComplianceFlags`: Compliance Flags
- `fields._ComplianceTag`: Compliance Tag
- `fields._ComplianceTagUserId`: Compliance Tag User ID
- `fields._ComplianceTagWrittenTime`: Compliance Tag Written Time
- `fields.Created`: Created (datetime)
- `fields.Edit`: Edit
- `fields.EditorLookupId`: Editor ID
- `fields.FolderChildCount`: Folder Child Count
- `fields.ItemChildCount`: Item Child Count
- `fields.Modified`: Modified (datetime)
- `fields.['@odata.etag']`: ETag
- `fields.Title`: Title
- `fields._UIVersionString`: Version
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.id`: ID
- `lastModifiedBy.user.displayName`: Display Name
- `lastModifiedBy.user.email`: Email (email)

### `microsoft_sharepoint_list_document_set_versions`

**List Document Set Versions.** Lists the captured versions of a document set, with their IDs, comments and the item versions each one holds, one page at a time. Works only on a document set item in a library with the Document Sets feature enabled; List List Items returns the item ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | Document Set Item ID. List item ID of the document set, a number like "12" sent as text. Use List List Items to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `value`: Value
- `value[].id`: ID
- `value[].comment`: Comment
- `value[].createdDateTime`: Created (datetime)
- `value[].items`: Items
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].shouldCaptureMinorVersion`: Capture Minor Version (boolean)
- `value[].createdBy`: Created By
- `value[].createdBy.user`: User
- `value[].createdBy.user.displayName`: Display Name
- `value[].createdBy.user.email`: Email (email)
- `value[].lastModifiedBy`: Last Modified By
- `value[].lastModifiedBy.user`: User
- `value[].lastModifiedBy.user.displayName`: Display Name
- `value[].lastModifiedBy.user.email`: Email (email)

### `microsoft_sharepoint_list_file_versions`

**List File Versions.** Lists the versions of a file in a document library, newest first, with their version IDs, sizes and modification details, one page at a time. The first version is the current one. Use List Folder Children or Find File to get the file ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].['@microsoft.graph.downloadUrl']`: Download URL (url)
- `value[].size`: Size (filesize)
- `value[].lastModifiedBy`: Last Modified By
- `value[].lastModifiedBy.application`: Application
- `value[].lastModifiedBy.application.id`: ID
- `value[].lastModifiedBy.application.displayName`: Display Name
- `value[].lastModifiedBy.user`: User
- `value[].lastModifiedBy.user.id`: ID
- `value[].lastModifiedBy.user.displayName`: Display Name
- `value[].lastModifiedBy.user.email`: Email (email)

### `microsoft_sharepoint_list_list_item_versions`

**List List Item Versions.** Lists the versions of a SharePoint list item with their version IDs and modification details, one page at a time. Use Get List Item Version for the field values of one version. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | List Item ID. ID of the list item, a number like "12" sent as text. Use List List Items to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `nextLink` | string | no |  | Next Link. The @odata.nextLink value from the previous call, to get the next page. Leave empty for the first page. |

Output fields:

- `['@odata.nextLink']`: Next Page Link (url)
- `value`: Value
- `value[].id`: ID
- `value[].lastModifiedDateTime`: Last Modified (datetime)
- `value[].fields`: Fields
- `value[].fields.id`: ID
- `value[].fields.AppAuthorLookupId`: App Author ID
- `value[].fields.AppEditorLookupId`: App Editor ID
- `value[].fields.Attachments`: Attachments (boolean)
- `value[].fields.AuthorLookupId`: Author ID
- `value[].fields._ComplianceFlags`: Compliance Flags
- `value[].fields._ComplianceTag`: Compliance Tag
- `value[].fields._ComplianceTagUserId`: Compliance Tag User ID
- `value[].fields._ComplianceTagWrittenTime`: Compliance Tag Written Time
- `value[].fields.Created`: Created (datetime)
- `value[].fields.Edit`: Edit
- `value[].fields.EditorLookupId`: Editor ID
- `value[].fields.FolderChildCount`: Folder Child Count
- `value[].fields.ItemChildCount`: Item Child Count
- `value[].fields.Modified`: Modified (datetime)
- `value[].fields.['@odata.etag']`: ETag
- `value[].fields.Title`: Title
- `value[].fields._UIVersionString`: Version
- `value[].lastModifiedBy`: Last Modified By
- `value[].lastModifiedBy.user`: User
- `value[].lastModifiedBy.user.id`: ID
- `value[].lastModifiedBy.user.displayName`: Display Name
- `value[].lastModifiedBy.user.email`: Email (email)

### `microsoft_sharepoint_restore_document_set_version`

**Restore Document Set Version.** Restores a document set and the items it holds to one of its captured versions. List Document Set Versions returns the version IDs; capture the current state first with Create Document Set Version to be able to return to it. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | Document Set Item ID. List item ID of the document set, a number like "12" sent as text. Use List List Items to find it. |
| `documentSetVersionId` | string | yes |  | Document Set Version ID. ID of the document set version to restore, like "1". Use List Document Set Versions to find it. |

Output fields:

- `documentSetVersionId`: Document Set Version ID
- `listId`: List ID
- `listItemId`: List Item ID
- `siteId`: Site ID
- `success`: Success (boolean)

### `microsoft_sharepoint_restore_file_version`

**Restore File Version.** Makes a previous version of a file the current one by saving its content as a new version; all existing versions are kept. Each call adds another version. List File Versions returns the version IDs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `driveId` | string | yes |  | Drive ID. ID of a document library (drive). Use List Site Drives or Get Site Default Drive to find it. |
| `itemId` | string | yes |  | Item ID. ID of a file or folder (drive item) in the drive. Use List Folder Children, Find File or Search to find it. |
| `versionId` | string | yes |  | Version ID. ID of the file version to restore, like "1.0". Use List File Versions to find it. |

Output fields:

- `driveId`: Drive ID
- `itemId`: Item ID
- `success`: Success (boolean)
- `versionId`: Version ID

### `microsoft_sharepoint_restore_list_item_version`

**Restore List Item Version.** Makes a previous version of a SharePoint list item the current one by saving its field values as a new version; all existing versions are kept. Each call adds another version. List List Item Versions returns the version IDs. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `siteId` | string | yes |  | Site ID. SharePoint site ID, like "contoso.sharepoint.com,<guid>,<guid>". Use Find Site, Get Root Site or Get Site by Path to find it. |
| `listId` | string | yes |  | List ID. SharePoint list ID (a GUID). Use List Lists to find it. |
| `listItemId` | string | yes |  | List Item ID. ID of the list item, a number like "12" sent as text. Use List List Items to find it. |
| `versionId` | string | yes |  | Version ID. ID of the list item version to restore, like "1.0". Use List List Item Versions to find it. |

Output fields:

- `listId`: List ID
- `listItemId`: List Item ID
- `siteId`: Site ID
- `success`: Success (boolean)
- `versionId`: Version ID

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
