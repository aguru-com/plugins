# Microsoft OneNote

Microsoft OneNote is a note-taking app that allows you to create, edit, and share notes with others.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-microsoft-onenote'
```

Categories: PRODUCTIVITY. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> If you’d like to use your own custom Azure app instead of the default app, follow the [Azure app creation guide](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app#register-an-application),
> set the **Redirect URI** to {{redirectUrl}} and add the following **Microsoft Graph (Delegated) permissions** under **API permissions**:
> - User.Read
> - Notes.ReadWrite
> - offline_access

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `cloud` | string | yes | `"login.microsoftonline.com"` | Cloud Environment. Select your Microsoft cloud environment. One of `"login.microsoftonline.com"`, `"login.microsoftonline.us"`. |

## Actions

### `create_notebook`

**Create Notebook.** Creates a new OneNote notebook for the authenticated user, given a display name. Use as the top-level container before adding sections and pages; the name must be unique, under 128 characters, and avoid characters such as ?*/:<>|'"%~. Not idempotent: each call attempts to create another notebook. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `displayName` | string | yes |  | Notebook Name. The name of the notebook. Must be unique and cannot contain more than 128 characters or the following characters: ?*/:<>\|'"%~. |

Output fields:

- `id`: Notebook ID
- `displayName`: Name
- `isDefault`: Is Default (boolean)
- `isShared`: Is Shared (boolean)
- `userRole`: Your Role
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Name
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Name
- `links`: Links
- `links.oneNoteClientUrl`: OneNote App Link
- `links.oneNoteClientUrl.href`: URL
- `links.oneNoteWebUrl`: OneNote Web Link
- `links.oneNoteWebUrl.href`: URL (url)
- `sectionsUrl`: Sections API URL (url)
- `sectionGroupsUrl`: Section Groups API URL (url)
- `self`: API URL (url)

### `create_section`

**Create Section.** Creates a new section inside a chosen OneNote notebook, given a display name. Use to organize a notebook before adding pages; the name must be unique within the notebook, under 50 characters, and avoid characters such as ?*/:<>|&#'%~. Not idempotent: each call attempts to create another section. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notebook_id` | string | yes |  | Notebook. The notebook to create the section in. A value the product loads from the provider, such as an id; write the value itself. |
| `displayName` | string | yes |  | Section Name. The name of the section. Must be unique within the notebook and cannot contain more than 50 characters or the following characters: ?*/:<>\|&#''%~. |

Output fields:

- `id`: Section ID
- `displayName`: Name
- `isDefault`: Is Default (boolean)
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Name
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Name
- `pagesUrl`: Pages API URL (url)
- `self`: API URL (url)
- `links`: Links
- `links.oneNoteClientUrl`: OneNote App Link
- `links.oneNoteClientUrl.href`: URL
- `links.oneNoteWebUrl`: OneNote Web Link
- `links.oneNoteWebUrl.href`: URL (url)

### `create_note_in_section`

**Create Note in Section.** Creates a new OneNote page (note) in a chosen notebook section with a title and optional HTML body content. Use when adding a fresh note; content accepts basic HTML tags. Not idempotent: each call creates a new page even with identical input. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notebook_id` | string | yes |  | Notebook. The notebook to create the note in. A value the product loads from the provider, such as an id; write the value itself. |
| `section_id` | string | yes |  | Section. The section to create the note in. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Note Title. The title of the note. |
| `content` | string | no | `"<p>Your note content here...</p>"` | Note Content. The content of the note. Use basic HTML tags like <p>, <h1>, <h2>, <ul>, <li>, etc. |

Output fields:

- `id`: Page ID
- `title`: Title
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdByAppId`: Created By App ID
- `links`: Links
- `links.oneNoteClientUrl`: OneNote App Link
- `links.oneNoteClientUrl.href`: URL
- `links.oneNoteWebUrl`: OneNote Web Link
- `links.oneNoteWebUrl.href`: URL (url)
- `contentUrl`: Content API URL (url)
- `self`: API URL (url)

### `create_page`

**Create Page.** Creates a new OneNote page in a chosen notebook section with a title and optional HTML body content. Functionally similar to Create Note in Section; pick either to add a text page. Content accepts basic HTML tags. Not idempotent: each call creates a new page. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notebook_id` | string | yes |  | Notebook. The notebook to create the page in. A value the product loads from the provider, such as an id; write the value itself. |
| `section_id` | string | yes |  | Section. The section to create the page in. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Page Title. The title of the page. |
| `content` | string | no | `"<p>Your page content here...</p>"` | Page Content. The HTML content of the page. Use basic HTML tags like <p>, <h1>, <h2>, <ul>, <li>, etc. |

Output fields:

- `id`: Page ID
- `title`: Title
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdByAppId`: Created By App ID
- `links`: Links
- `links.oneNoteClientUrl`: OneNote App Link
- `links.oneNoteClientUrl.href`: URL
- `links.oneNoteWebUrl`: OneNote Web Link
- `links.oneNoteWebUrl.href`: URL (url)
- `contentUrl`: Content API URL (url)
- `self`: API URL (url)

### `create_image_note`

**Create Image Note.** Creates a new OneNote page in a section with an embedded image referenced by a publicly accessible image URL, plus an optional title and description. Choose this over Create Page when the note is primarily an image; the image URL must be reachable by Microsoft Graph. Not idempotent: each call creates a new page. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notebook_id` | string | yes |  | Notebook. The notebook to create the image note in. A value the product loads from the provider, such as an id; write the value itself. |
| `section_id` | string | yes |  | Section. The section to create the image note in. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Page Title. The title of the image note page. |
| `image_url` | string | yes |  | Image URL. The public URL of the image to embed (must be publicly accessible). |
| `image_width` | number | no | `300` | Image Width. The width of the image in pixels (optional). |
| `image_alt_text` | string | no | `"Embedded image"` | Image Alt Text. Alternative text for the image (for accessibility). |
| `description` | string | no |  | Description. Optional description text to include with the image. |

Output fields:

- `id`: Page ID
- `title`: Title
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdByAppId`: Created By App ID
- `links`: Links
- `links.oneNoteClientUrl`: OneNote App Link
- `links.oneNoteClientUrl.href`: URL
- `links.oneNoteWebUrl`: OneNote Web Link
- `links.oneNoteWebUrl.href`: URL (url)
- `contentUrl`: Content API URL (url)
- `self`: API URL (url)
- `imageUrl`: Image URL (image)
- `imageWidth`: Image Width (number)
- `imageAltText`: Image Alt Text

### `append_note`

**Append Note.** Appends content to the body of an existing OneNote page (note), identified by notebook, section, and page. Use to add to a note rather than replace it; the content type can be a paragraph, list item, heading, or raw HTML. Not idempotent: each call appends again, so repeating duplicates the content. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notebook_id` | string | yes |  | Notebook. The notebook containing the page to append to. A value the product loads from the provider, such as an id; write the value itself. |
| `section_id` | string | yes |  | Section. The section containing the page to append to. A value the product loads from the provider, such as an id; write the value itself. |
| `page_id` | string | yes |  | Page. The page to append content to. A value the product loads from the provider, such as an id; write the value itself. |
| `content_type` | string | yes | `"paragraph"` | Content Type. The type of content to append. One of `"paragraph"`, `"list_item"`, `"heading"`, `"html"`. |
| `content` | string | yes |  | Content. The content to append to the page. |
| `heading_level` | string | no | `"h2"` | Heading Level. The heading level (only for heading content type). One of `"h1"`, `"h2"`, `"h3"`, `"h4"`, `"h5"`, `"h6"`. |

Output fields:

- `success`: Success (boolean)
- `message`: Message
- `pageId`: Page ID
- `contentType`: Content Type
- `appendedContent`: Appended Content (html)

### `microsoft_onenote_list_notebooks`

**List Notebooks.** Lists your own OneNote notebooks with their IDs, names and links, one page at a time. Use Get Recent Notebooks for notebooks you opened recently, including shared ones. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `skip` | number | no |  | Skip. Number of items to skip, for the next page. Send the same filters with Skip set to the previous Skip plus Limit. |

Output fields:

- `value`: Notebooks
- `value[].id`: Notebook ID
- `value[].displayName`: Name
- `value[].isDefault`: Is Default (boolean)
- `value[].isShared`: Is Shared (boolean)
- `value[].userRole`: Your Role
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)
- `value[].createdBy`: Created By
- `value[].createdBy.user`: User
- `value[].createdBy.user.displayName`: Name
- `value[].lastModifiedBy`: Last Modified By
- `value[].lastModifiedBy.user`: User
- `value[].lastModifiedBy.user.displayName`: Name
- `value[].links`: Links
- `value[].links.oneNoteClientUrl`: OneNote App Link
- `value[].links.oneNoteClientUrl.href`: URL
- `value[].links.oneNoteWebUrl`: OneNote Web Link
- `value[].links.oneNoteWebUrl.href`: URL (url)
- `value[].sectionsUrl`: Sections API URL (url)
- `value[].sectionGroupsUrl`: Section Groups API URL (url)
- `value[].self`: API URL (url)

### `microsoft_onenote_get_notebook`

**Get Notebook.** Gets one OneNote notebook (ID from List Notebooks) with its name, owner, sharing state and links. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notebookId` | string | yes |  | Notebook ID. OneNote notebook ID. Use List Notebooks or Get Recent Notebooks to find it. |

Output fields:

- `id`: Notebook ID
- `displayName`: Name
- `isDefault`: Is Default (boolean)
- `isShared`: Is Shared (boolean)
- `userRole`: Your Role
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Name
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Name
- `links`: Links
- `links.oneNoteClientUrl`: OneNote App Link
- `links.oneNoteClientUrl.href`: URL
- `links.oneNoteWebUrl`: OneNote Web Link
- `links.oneNoteWebUrl.href`: URL (url)
- `sectionsUrl`: Sections API URL (url)
- `sectionGroupsUrl`: Section Groups API URL (url)
- `self`: API URL (url)

### `microsoft_onenote_create_notebook`

**Create Notebook.** Creates a OneNote notebook and returns it with its ID. Fails if a notebook with the same name exists. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `displayName` | string | yes |  | Name. Notebook name, unique among your notebooks, at most 128 characters, without ?*/:<>\|'" characters. |

Output fields:

- `id`: Notebook ID
- `displayName`: Name
- `isDefault`: Is Default (boolean)
- `isShared`: Is Shared (boolean)
- `userRole`: Your Role
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Name
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Name
- `links`: Links
- `links.oneNoteClientUrl`: OneNote App Link
- `links.oneNoteClientUrl.href`: URL
- `links.oneNoteWebUrl`: OneNote Web Link
- `links.oneNoteWebUrl.href`: URL (url)
- `sectionsUrl`: Sections API URL (url)
- `sectionGroupsUrl`: Section Groups API URL (url)
- `self`: API URL (url)

### `microsoft_onenote_copy_notebook`

**Copy Notebook.** Starts copying a notebook (ID from List Notebooks) to your OneDrive. Returns the copy operation; poll Get Operation with its id until it succeeds to get the new notebook. Work or school accounts only. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notebookId` | string | yes |  | Notebook ID. OneNote notebook ID. Use List Notebooks or Get Recent Notebooks to find it. |
| `renameAs` | string | no |  | New Name. Name of the copy. Defaults to the original name. |
| `notebookFolder` | string | no |  | Notebook Folder. Folder in your OneDrive to put the copy in. Created if missing. Defaults to Notebooks. |

Output fields:

- `id`: Operation ID
- `status`: Status
- `createdDateTime`: Started At (datetime)
- `lastActionDateTime`: Last Updated At (datetime)

### `microsoft_onenote_get_notebook_from_web_url`

**Get Notebook from Web URL.** Resolves a OneNote notebook web URL (the oneNoteWebUrl a link or Get Recent Notebooks gives) to the notebook with its ID, so other actions can use it. Work or school accounts only. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `webUrl` | string | yes |  | Web URL. The notebook web URL, for example its OneNote for the web link. |

Output fields:

- `id`: Notebook ID
- `name`: Name
- `isDefault`: Is Default (boolean)
- `isShared`: Is Shared (boolean)
- `userRole`: Your Role
- `createdTime`: Created At (datetime)
- `lastModifiedTime`: Last Modified At (datetime)
- `createdBy`: Created By
- `createdByIdentity`: Created By Identity
- `lastModifiedBy`: Last Modified By
- `lastModifiedByIdentity`: Last Modified By Identity
- `links`: Links
- `links.oneNoteClientUrl`: OneNote App Link
- `links.oneNoteClientUrl.href`: URL
- `links.oneNoteWebUrl`: OneNote Web Link
- `links.oneNoteWebUrl.href`: URL (url)
- `sectionsUrl`: Sections API URL (url)
- `sectionGroupsUrl`: Section Groups API URL (url)
- `self`: API URL (url)

### `microsoft_onenote_get_recent_notebooks`

**Get Recent Notebooks.** Lists the notebooks you opened recently, including ones other people shared with you, with their names, last access time and web links. Use Get Notebook from Web URL to get a listed notebook's ID. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `includePersonalNotebooks` | string | yes | `"true"` | Include Personal Notebooks. Whether to include notebooks from your personal Microsoft account. One of `"true"`, `"false"`. |

Output fields:

- `value`: Recent Notebooks
- `value[].displayName`: Name
- `value[].lastAccessedTime`: Last Opened At (datetime)
- `value[].sourceService`: Source Service
- `value[].links`: Links
- `value[].links.oneNoteClientUrl`: OneNote App Link
- `value[].links.oneNoteClientUrl.href`: URL
- `value[].links.oneNoteWebUrl`: OneNote Web Link
- `value[].links.oneNoteWebUrl.href`: URL (url)

### `microsoft_onenote_list_section_groups`

**List Section Groups.** Lists OneNote section groups with their IDs, names and parents, one page at a time. Set Notebook ID (from List Notebooks) for one notebook's top-level groups, or Parent Section Group ID for the groups nested in a group; leave both empty for every section group. Set at most one of them. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notebookId` | string | no |  | Notebook ID. OneNote notebook ID. Use List Notebooks or Get Recent Notebooks to find it. |
| `parentSectionGroupId` | string | no |  | Parent Section Group ID. Lists the section groups nested in this section group. Use List Section Groups to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `skip` | number | no |  | Skip. Number of items to skip, for the next page. Send the same filters with Skip set to the previous Skip plus Limit. |

Output fields:

- `value`: Section Groups
- `value[].id`: Section Group ID
- `value[].displayName`: Name
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)
- `value[].createdBy`: Created By
- `value[].createdBy.user`: User
- `value[].createdBy.user.displayName`: Name
- `value[].lastModifiedBy`: Last Modified By
- `value[].lastModifiedBy.user`: User
- `value[].lastModifiedBy.user.displayName`: Name
- `value[].sectionsUrl`: Sections API URL (url)
- `value[].sectionGroupsUrl`: Section Groups API URL (url)
- `value[].self`: API URL (url)
- `value[].parentNotebook`: Parent Notebook
- `value[].parentNotebook.id`: ID
- `value[].parentNotebook.displayName`: Name
- `value[].parentNotebook.self`: API URL (url)
- `value[].parentSectionGroup`: Parent Section Group
- `value[].parentSectionGroup.id`: ID
- `value[].parentSectionGroup.displayName`: Name
- `value[].parentSectionGroup.self`: API URL (url)

### `microsoft_onenote_get_section_group`

**Get Section Group.** Gets one OneNote section group (ID from List Section Groups) with its name, parent notebook and parent section group. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sectionGroupId` | string | yes |  | Section Group ID. OneNote section group ID. Use List Section Groups to find it. |

Output fields:

- `id`: Section Group ID
- `displayName`: Name
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Name
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Name
- `sectionsUrl`: Sections API URL (url)
- `sectionGroupsUrl`: Section Groups API URL (url)
- `self`: API URL (url)
- `parentNotebook`: Parent Notebook
- `parentNotebook.id`: Notebook ID
- `parentNotebook.displayName`: Name
- `parentNotebook.isDefault`: Is Default (boolean)
- `parentNotebook.isShared`: Is Shared (boolean)
- `parentNotebook.userRole`: Your Role
- `parentNotebook.createdDateTime`: Created At (datetime)
- `parentNotebook.lastModifiedDateTime`: Last Modified At (datetime)
- `parentNotebook.createdBy`: Created By
- `parentNotebook.createdBy.user`: User
- `parentNotebook.createdBy.user.displayName`: Name
- `parentNotebook.lastModifiedBy`: Last Modified By
- `parentNotebook.lastModifiedBy.user`: User
- `parentNotebook.lastModifiedBy.user.displayName`: Name
- `parentNotebook.links`: Links
- `parentNotebook.links.oneNoteClientUrl`: OneNote App Link
- `parentNotebook.links.oneNoteClientUrl.href`: URL
- `parentNotebook.links.oneNoteWebUrl`: OneNote Web Link
- `parentNotebook.links.oneNoteWebUrl.href`: URL (url)
- `parentNotebook.sectionsUrl`: Sections API URL (url)
- `parentNotebook.sectionGroupsUrl`: Section Groups API URL (url)
- `parentNotebook.self`: API URL (url)
- `parentSectionGroup`: Parent Section Group
- `parentSectionGroup.id`: Section Group ID
- `parentSectionGroup.displayName`: Name
- `parentSectionGroup.createdDateTime`: Created At (datetime)
- `parentSectionGroup.lastModifiedDateTime`: Last Modified At (datetime)
- `parentSectionGroup.createdBy`: Created By
- `parentSectionGroup.createdBy.user`: User
- `parentSectionGroup.createdBy.user.displayName`: Name
- `parentSectionGroup.lastModifiedBy`: Last Modified By
- `parentSectionGroup.lastModifiedBy.user`: User
- `parentSectionGroup.lastModifiedBy.user.displayName`: Name
- `parentSectionGroup.sectionsUrl`: Sections API URL (url)
- `parentSectionGroup.sectionGroupsUrl`: Section Groups API URL (url)
- `parentSectionGroup.self`: API URL (url)

### `microsoft_onenote_create_section_group`

**Create Section Group.** Creates a section group in a notebook (Notebook ID from List Notebooks) or nested in another section group (Parent Section Group ID from List Section Groups) and returns it with its ID. Set exactly one of the two. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `displayName` | string | yes |  | Name. Section group name, unique in its parent, at most 50 characters, without ?*/:<>\|&#'%~ characters. |
| `notebookId` | string | no |  | Notebook ID. OneNote notebook ID. Use List Notebooks or Get Recent Notebooks to find it. |
| `parentSectionGroupId` | string | no |  | Parent Section Group ID. Creates the new group inside this section group. Use List Section Groups to find it. |

Output fields:

- `id`: Section Group ID
- `displayName`: Name
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Name
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Name
- `sectionsUrl`: Sections API URL (url)
- `sectionGroupsUrl`: Section Groups API URL (url)
- `self`: API URL (url)

### `microsoft_onenote_list_sections`

**List Sections.** Lists OneNote sections with their IDs, names and links, one page at a time. Set Notebook ID (from List Notebooks) for one notebook's top-level sections, or Section Group ID (from List Section Groups) for one group's; leave both empty for every section. Set at most one of them. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `notebookId` | string | no |  | Notebook ID. OneNote notebook ID. Use List Notebooks or Get Recent Notebooks to find it. |
| `sectionGroupId` | string | no |  | Section Group ID. OneNote section group ID. Use List Section Groups to find it. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `skip` | number | no |  | Skip. Number of items to skip, for the next page. Send the same filters with Skip set to the previous Skip plus Limit. |

Output fields:

- `value`: Sections
- `value[].id`: Section ID
- `value[].displayName`: Name
- `value[].isDefault`: Is Default (boolean)
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)
- `value[].createdBy`: Created By
- `value[].createdBy.user`: User
- `value[].createdBy.user.displayName`: Name
- `value[].lastModifiedBy`: Last Modified By
- `value[].lastModifiedBy.user`: User
- `value[].lastModifiedBy.user.displayName`: Name
- `value[].pagesUrl`: Pages API URL (url)
- `value[].self`: API URL (url)
- `value[].parentNotebook`: Parent Notebook
- `value[].parentNotebook.id`: ID
- `value[].parentNotebook.displayName`: Name
- `value[].parentNotebook.self`: API URL (url)
- `value[].parentSectionGroup`: Parent Section Group
- `value[].parentSectionGroup.id`: ID
- `value[].parentSectionGroup.displayName`: Name
- `value[].parentSectionGroup.self`: API URL (url)

### `microsoft_onenote_get_section`

**Get Section.** Gets one OneNote section (ID from List Sections) with its name, links, parent notebook and parent section group. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sectionId` | string | yes |  | Section ID. OneNote section ID. Use List Sections to find it. |

Output fields:

- `id`: Section ID
- `displayName`: Name
- `isDefault`: Is Default (boolean)
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Name
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Name
- `pagesUrl`: Pages API URL (url)
- `self`: API URL (url)
- `parentNotebook`: Parent Notebook
- `parentNotebook.id`: Notebook ID
- `parentNotebook.displayName`: Name
- `parentNotebook.isDefault`: Is Default (boolean)
- `parentNotebook.isShared`: Is Shared (boolean)
- `parentNotebook.userRole`: Your Role
- `parentNotebook.createdDateTime`: Created At (datetime)
- `parentNotebook.lastModifiedDateTime`: Last Modified At (datetime)
- `parentNotebook.createdBy`: Created By
- `parentNotebook.createdBy.user`: User
- `parentNotebook.createdBy.user.displayName`: Name
- `parentNotebook.lastModifiedBy`: Last Modified By
- `parentNotebook.lastModifiedBy.user`: User
- `parentNotebook.lastModifiedBy.user.displayName`: Name
- `parentNotebook.links`: Links
- `parentNotebook.links.oneNoteClientUrl`: OneNote App Link
- `parentNotebook.links.oneNoteClientUrl.href`: URL
- `parentNotebook.links.oneNoteWebUrl`: OneNote Web Link
- `parentNotebook.links.oneNoteWebUrl.href`: URL (url)
- `parentNotebook.sectionsUrl`: Sections API URL (url)
- `parentNotebook.sectionGroupsUrl`: Section Groups API URL (url)
- `parentNotebook.self`: API URL (url)
- `parentSectionGroup`: Parent Section Group
- `parentSectionGroup.id`: Section Group ID
- `parentSectionGroup.displayName`: Name
- `parentSectionGroup.createdDateTime`: Created At (datetime)
- `parentSectionGroup.lastModifiedDateTime`: Last Modified At (datetime)
- `parentSectionGroup.createdBy`: Created By
- `parentSectionGroup.createdBy.user`: User
- `parentSectionGroup.createdBy.user.displayName`: Name
- `parentSectionGroup.lastModifiedBy`: Last Modified By
- `parentSectionGroup.lastModifiedBy.user`: User
- `parentSectionGroup.lastModifiedBy.user.displayName`: Name
- `parentSectionGroup.sectionsUrl`: Sections API URL (url)
- `parentSectionGroup.sectionGroupsUrl`: Section Groups API URL (url)
- `parentSectionGroup.self`: API URL (url)

### `microsoft_onenote_create_section`

**Create Section.** Creates a section in a notebook (Notebook ID from List Notebooks) or in a section group (Section Group ID from List Section Groups) and returns it with its ID. Set exactly one of the two. Fails if the parent already has a section with that name. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `displayName` | string | yes |  | Name. Section name, unique in its parent, at most 50 characters, without ?*/:<>\|&#'%~ characters. |
| `notebookId` | string | no |  | Notebook ID. OneNote notebook ID. Use List Notebooks or Get Recent Notebooks to find it. |
| `sectionGroupId` | string | no |  | Section Group ID. OneNote section group ID. Use List Section Groups to find it. |

Output fields:

- `id`: Section ID
- `displayName`: Name
- `isDefault`: Is Default (boolean)
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdBy`: Created By
- `createdBy.user`: User
- `createdBy.user.displayName`: Name
- `lastModifiedBy`: Last Modified By
- `lastModifiedBy.user`: User
- `lastModifiedBy.user.displayName`: Name
- `pagesUrl`: Pages API URL (url)
- `self`: API URL (url)
- `links`: Links
- `links.oneNoteClientUrl`: OneNote App Link
- `links.oneNoteClientUrl.href`: URL
- `links.oneNoteWebUrl`: OneNote Web Link
- `links.oneNoteWebUrl.href`: URL (url)

### `microsoft_onenote_copy_section_to_notebook`

**Copy Section to Notebook.** Starts copying a section (ID from List Sections) into a notebook (ID from List Notebooks). Returns the copy operation; poll Get Operation with its id until it succeeds to get the new section. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sectionId` | string | yes |  | Section ID. OneNote section ID. Use List Sections to find it. |
| `destinationId` | string | yes |  | Destination Notebook ID. Notebook to copy the section into. Use List Notebooks to find it. |
| `renameAs` | string | no |  | New Name. Name of the copy. Defaults to the original name. |

Output fields:

- `id`: Operation ID
- `status`: Status
- `createdDateTime`: Started At (datetime)
- `lastActionDateTime`: Last Updated At (datetime)

### `microsoft_onenote_copy_section_to_section_group`

**Copy Section to Section Group.** Starts copying a section (ID from List Sections) into a section group (ID from List Section Groups). Returns the copy operation; poll Get Operation with its id until it succeeds to get the new section. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sectionId` | string | yes |  | Section ID. OneNote section ID. Use List Sections to find it. |
| `destinationId` | string | yes |  | Destination Section Group ID. Section group to copy the section into. Use List Section Groups to find it. |
| `renameAs` | string | no |  | New Name. Name of the copy. Defaults to the original name. |

Output fields:

- `id`: Operation ID
- `status`: Status
- `createdDateTime`: Started At (datetime)
- `lastActionDateTime`: Last Updated At (datetime)

### `microsoft_onenote_list_pages`

**List Pages.** Lists OneNote pages with their IDs, titles, dates and links, one page of results at a time (at most 100). Set Section ID (from List Sections) for one section's pages, otherwise lists pages across all sections. Title Contains filters by title, case-insensitively. Use Get Page Content for a page's body. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `sectionId` | string | no |  | Section ID. OneNote section ID. Use List Sections to find it. |
| `titleContains` | string | no |  | Title Contains. Only pages whose title contains this text, ignoring case. |
| `orderBy` | string | no |  | Order By. Sort order. Defaults to last modified, newest first. One of `"lastModifiedDateTime desc"`, `"lastModifiedDateTime asc"`, `"createdDateTime desc"`, `"createdDateTime asc"`, `"title asc"`, `"title desc"`. |
| `limit` | number | no | `20` | Limit. Maximum number of items to return, from 1 to 100. Defaults to 20. |
| `skip` | number | no |  | Skip. Number of items to skip, for the next page. Send the same filters with Skip set to the previous Skip plus Limit. |

Output fields:

- `value`: Pages
- `value[].id`: Page ID
- `value[].title`: Title
- `value[].createdDateTime`: Created At (datetime)
- `value[].lastModifiedDateTime`: Last Modified At (datetime)
- `value[].createdByAppId`: Created By App ID
- `value[].links`: Links
- `value[].links.oneNoteClientUrl`: OneNote App Link
- `value[].links.oneNoteClientUrl.href`: URL
- `value[].links.oneNoteWebUrl`: OneNote Web Link
- `value[].links.oneNoteWebUrl.href`: URL (url)
- `value[].contentUrl`: Content API URL (url)
- `value[].self`: API URL (url)
- `value[].parentSection`: Parent Section
- `value[].parentSection.id`: ID
- `value[].parentSection.displayName`: Name
- `value[].parentSection.self`: API URL (url)

### `microsoft_onenote_get_page`

**Get Page.** Gets one OneNote page's metadata (ID from List Pages): title, dates, links, parent notebook and parent section. Use Get Page Content for its HTML body or Get Page Preview for a short text preview. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. OneNote page ID. Use List Pages to find it. |

Output fields:

- `id`: Page ID
- `title`: Title
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdByAppId`: Created By App ID
- `links`: Links
- `links.oneNoteClientUrl`: OneNote App Link
- `links.oneNoteClientUrl.href`: URL
- `links.oneNoteWebUrl`: OneNote Web Link
- `links.oneNoteWebUrl.href`: URL (url)
- `contentUrl`: Content API URL (url)
- `self`: API URL (url)
- `parentNotebook`: Parent Notebook
- `parentNotebook.id`: Notebook ID
- `parentNotebook.displayName`: Name
- `parentNotebook.isDefault`: Is Default (boolean)
- `parentNotebook.isShared`: Is Shared (boolean)
- `parentNotebook.userRole`: Your Role
- `parentNotebook.createdDateTime`: Created At (datetime)
- `parentNotebook.lastModifiedDateTime`: Last Modified At (datetime)
- `parentNotebook.createdBy`: Created By
- `parentNotebook.createdBy.user`: User
- `parentNotebook.createdBy.user.displayName`: Name
- `parentNotebook.lastModifiedBy`: Last Modified By
- `parentNotebook.lastModifiedBy.user`: User
- `parentNotebook.lastModifiedBy.user.displayName`: Name
- `parentNotebook.links`: Links
- `parentNotebook.links.oneNoteClientUrl`: OneNote App Link
- `parentNotebook.links.oneNoteClientUrl.href`: URL
- `parentNotebook.links.oneNoteWebUrl`: OneNote Web Link
- `parentNotebook.links.oneNoteWebUrl.href`: URL (url)
- `parentNotebook.sectionsUrl`: Sections API URL (url)
- `parentNotebook.sectionGroupsUrl`: Section Groups API URL (url)
- `parentNotebook.self`: API URL (url)
- `parentSection`: Parent Section
- `parentSection.id`: Section ID
- `parentSection.displayName`: Name
- `parentSection.isDefault`: Is Default (boolean)
- `parentSection.createdDateTime`: Created At (datetime)
- `parentSection.lastModifiedDateTime`: Last Modified At (datetime)
- `parentSection.createdBy`: Created By
- `parentSection.createdBy.user`: User
- `parentSection.createdBy.user.displayName`: Name
- `parentSection.lastModifiedBy`: Last Modified By
- `parentSection.lastModifiedBy.user`: User
- `parentSection.lastModifiedBy.user.displayName`: Name
- `parentSection.pagesUrl`: Pages API URL (url)
- `parentSection.self`: API URL (url)

### `microsoft_onenote_get_page_content`

**Get Page Content.** Gets a OneNote page's body as HTML (page ID from List Pages). Set Include Element IDs to true to get the data-id and id attributes Update Page Content needs as targets. Images and files appear as resource URLs; use Get Resource Content to download one. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. OneNote page ID. Use List Pages to find it. |
| `includeIds` | string | no |  | Include Element IDs. Whether to add the element IDs that Update Page Content can target. One of `"true"`, `"false"`. |

Output fields:

- `pageId`: Page ID
- `content`: Content (html)

### `microsoft_onenote_get_page_preview`

**Get Page Preview.** Gets a short plain-text preview (up to about 300 characters) and preview image link of a OneNote page (ID from List Pages). Cheaper than Get Page Content when you only need to tell pages apart. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. OneNote page ID. Use List Pages to find it. |

Output fields:

- `previewText`: Preview Text
- `links`: Links
- `links.previewImageUrl`: Preview Image URL

### `microsoft_onenote_create_page`

**Create Page.** Creates a OneNote page with a title and an HTML body and returns it with its ID. Set Section ID (from List Sections) to choose the section; without it the page goes to the default section of your default notebook. Use Update Page Content to change an existing page. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | yes |  | Title. Page title. |
| `content` | string | no |  | Content. Page body as HTML, for example <p>Text</p>, <h1>, <ul><li>, <table>, <img src="https://...">. Only the body: the title and HTML wrapper are added for you. |
| `sectionId` | string | no |  | Section ID. OneNote section ID. Use List Sections to find it. |

Output fields:

- `id`: Page ID
- `title`: Title
- `createdDateTime`: Created At (datetime)
- `lastModifiedDateTime`: Last Modified At (datetime)
- `createdByAppId`: Created By App ID
- `links`: Links
- `links.oneNoteClientUrl`: OneNote App Link
- `links.oneNoteClientUrl.href`: URL
- `links.oneNoteWebUrl`: OneNote Web Link
- `links.oneNoteWebUrl.href`: URL (url)
- `contentUrl`: Content API URL (url)
- `self`: API URL (url)

### `microsoft_onenote_update_page_content`

**Update Page Content.** Applies one or more changes to a OneNote page (ID from List Pages): append, prepend, insert or replace HTML at a target. Target "body" or "title", or an element ID from Get Page Content with Include Element IDs set to true. Not idempotent: repeating an append adds the content again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. OneNote page ID. Use List Pages to find it. |
| `changes` | array | yes |  | Changes. The changes to apply, in order. Each item: { `target`, `action`, `position`?, `content` }. |

Output fields:

- `pageId`: Page ID
- `appliedChanges`: Changes Applied (number)

### `microsoft_onenote_delete_page`

**Delete Page.** Permanently deletes a OneNote page (ID from List Pages). It goes to the notebook's recycle bin in the OneNote apps but can't be restored through this connection. A second call for the same page fails with not found. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. OneNote page ID. Use List Pages to find it. |

Output fields:

- `pageId`: Page ID
- `deleted`: Deleted (boolean)

### `microsoft_onenote_copy_page_to_section`

**Copy Page to Section.** Starts copying a page (ID from List Pages) into a section (ID from List Sections). Returns the copy operation; poll Get Operation with its id until it succeeds to get the new page. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Page ID. OneNote page ID. Use List Pages to find it. |
| `destinationId` | string | yes |  | Destination Section ID. Section to copy the page into. Use List Sections to find it. |

Output fields:

- `id`: Operation ID
- `status`: Status
- `createdDateTime`: Started At (datetime)
- `lastActionDateTime`: Last Updated At (datetime)

### `microsoft_onenote_get_resource_content`

**Get Resource Content.** Downloads an image or attached file from a OneNote page and returns it as a file. The resource ID is the part after /resources/ in a src or data attribute of Get Page Content's HTML. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `resourceId` | string | yes |  | Resource ID. The ID after /resources/ in an image src or file data URL from Get Page Content. |
| `fileName` | string | no |  | File Name. Name for the downloaded file, with its extension. Defaults to the resource ID. |

Output fields:

- `resourceId`: Resource ID
- `fileName`: File Name
- `size`: Size (filesize)
- `file`: File (url)

### `microsoft_onenote_get_operation`

**Get Operation.** Reads the status of a copy started by Copy Notebook, Copy Section to Notebook, Copy Section to Section Group or Copy Page to Section, once. Status is NotStarted, Running, Completed or Failed; when Completed, resourceLocation points to the new item. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `operationId` | string | yes |  | Operation ID. The operation ID a copy action returned. |

Output fields:

- `id`: Operation ID
- `status`: Status
- `createdDateTime`: Started At (datetime)
- `lastActionDateTime`: Last Updated At (datetime)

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
