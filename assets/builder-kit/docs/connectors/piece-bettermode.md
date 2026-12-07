# Bettermode

Feature-rich engagement platform. Browse beautifully designed templates, each flexible for precise customization to your needs.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-bettermode'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Bettermode

> Connect with the email and password of a Bettermode member.
>
> 1. Pick the region your community is hosted in (EU communities use api.bettermode.de).
> 2. Enter the community domain, for example community.example.com (https:// is optional).
> 3. Use the email and password of the member the flows should act as. Admin actions (badges, suspending or deleting members, moderation) need an admin account.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `region` | string | yes |  | Region. The region of your Bettermode account. One of `"https://api.bettermode.com"`, `"https://api.bettermode.de"`. |
| `domain` | string | yes |  | BetterMode Domain. The domain of your community, for example community.example.com. |
| `email` | string | yes |  | Email. Email address for your Bettermode account. |
| `password` | string | yes |  | Password. Password for your Bettermode account. |

## Actions

### `create_discussion`

**Create Discussion Post.** Publishes a new post of the community post type named exactly "Discussion" into a space the connected member has joined. Agents should use List Post Types and Create Post instead. Each call creates a separate post, so retries duplicate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. The space to post in. Lists the spaces the connected member has joined. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. The title of the discussion. |
| `content` | string | yes |  | Content. The content of the discussion. HTML is supported. |
| `tagNames` | string | no |  | Tags. Comma-separated tag names to add, for example onboarding, feedback. Leave empty for no tags. |
| `locked` | boolean | no | `false` | Locked. If the discussion should be locked. |

Output fields:

- `createdAt`: Created At (legacy key) (datetime)
- `id`: Post ID
- `title`: Title
- `slug`: Slug
- `url`: URL (url)
- `status`: Status
- `space_id`: Space ID
- `space_name`: Space Name
- `post_type_id`: Post Type ID
- `post_type_name`: Post Type Name
- `owner_id`: Author Member ID
- `owner_name`: Author Name
- `replied_to_id`: Replied To Post ID
- `content_html`: Content (HTML) (html)
- `text_content`: Text Content
- `short_content`: Short Content
- `tags`: Tags
- `tag_ids`: Tag IDs
- `replies_count`: Replies Count (number)
- `reactions_count`: Reactions Count (number)
- `locked`: Locked (boolean)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `create_question`

**Create Question Post.** Publishes a new post of the community post type named exactly "Question" into a space the connected member has joined. Agents should use List Post Types and Create Post instead. Each call creates a separate post, so retries duplicate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `spaceId` | string | yes |  | Space. The space to post in. Lists the spaces the connected member has joined. A value the product loads from the provider, such as an id; write the value itself. |
| `title` | string | yes |  | Title. The title of the question. |
| `content` | string | yes |  | Content. The content of the question. HTML is supported. |
| `tagNames` | string | no |  | Tags. Comma-separated tag names to add, for example onboarding, feedback. Leave empty for no tags. |
| `locked` | boolean | no | `false` | Locked. If the question should be locked. |

Output fields:

- `createdAt`: Created At (legacy key) (datetime)
- `id`: Post ID
- `title`: Title
- `slug`: Slug
- `url`: URL (url)
- `status`: Status
- `space_id`: Space ID
- `space_name`: Space Name
- `post_type_id`: Post Type ID
- `post_type_name`: Post Type Name
- `owner_id`: Author Member ID
- `owner_name`: Author Name
- `replied_to_id`: Replied To Post ID
- `content_html`: Content (HTML) (html)
- `text_content`: Text Content
- `short_content`: Short Content
- `tags`: Tags
- `tag_ids`: Tag IDs
- `replies_count`: Replies Count (number)
- `reactions_count`: Reactions Count (number)
- `locked`: Locked (boolean)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `assign_badge`

**Assign Badge To Member.** Grants an existing badge to the member whose email matches exactly. Agents should use Find Member by Email and Assign Badge to Member instead. Fails when no member has that exact email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `badgeId` | string | yes |  | Badge. The badge to assign or revoke. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. The exact email of the member. The connected account must be an admin to look members up by email. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `badge_id`: Badge ID
- `member_id`: Member ID
- `member_name`: Member Name
- `member_email`: Member Email (email)

### `revoke_badge`

**Revoke Badge From Member.** Removes a badge from the member whose email matches exactly. Agents should use Find Member by Email and Revoke Badge from Member instead. Fails when no member has that exact email. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `badgeId` | string | yes |  | Badge. The badge to assign or revoke. A value the product loads from the provider, such as an id; write the value itself. |
| `email` | string | yes |  | Email. The exact email of the member. The connected account must be an admin to look members up by email. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `badge_id`: Badge ID
- `member_id`: Member ID
- `member_name`: Member Name
- `member_email`: Member Email (email)

### `get_current_member`

**Get Current Member.** Returns the Bettermode member this connection acts as (ID, name, email, role). Use first to learn your own member ID or check whether the connection has an admin role. Read-only, safe to retry. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: Member ID
- `name`: Name
- `email`: Email (email)
- `username`: Username
- `tagline`: Tagline
- `status`: Status
- `role_id`: Role ID
- `role_name`: Role Name
- `url`: Profile URL (url)
- `created_at`: Joined At (datetime)

### `get_network`

**Get Community.** Returns the connected Bettermode community: ID, name, domain, plan and member count. Use to confirm which community you are working in or check the plan before plan-gated actions (events, chat, badges). Read-only, safe to retry. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: Community ID
- `name`: Name
- `domain`: Domain
- `description`: Description
- `plan_name`: Plan
- `members_count`: Members Count (number)
- `created_at`: Created At (datetime)

### `list_spaces`

**List Spaces.** Lists community spaces (ID, name, slug, privacy, counts), one page at a time; filter by name with Search. Use to find the Space ID needed by Create Post, List Posts or space membership actions. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search. Only return spaces whose name matches this text. |
| `member_id` | string | no |  | Member ID. Only return spaces this member has joined. |
| `limit` | number | no | `20` | Limit. How many items to return (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. The next_cursor value from a previous call, to fetch the next page. Leave empty for the first page. |

Output fields:

- `items`: Spaces
- `items[].id`: Space ID
- `items[].name`: Name
- `items[].slug`: Slug
- `items[].url`: URL (url)
- `items[].description`: Description
- `items[].type`: Type
- `items[].private`: Private (boolean)
- `items[].hidden`: Hidden (boolean)
- `items[].members_count`: Members Count (number)
- `items[].posts_count`: Posts Count (number)
- `items[].created_at`: Created At (datetime)
- `next_cursor`: Next Cursor
- `has_more`: Has More (boolean)
- `total_count`: Total Count (number)

### `get_space`

**Get Space.** Returns one space by its ID or by its URL slug (give exactly one). Use when you have a space link or ID and need its details. Read-only, safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `space_id` | string | no |  | Space ID. The space ID. Give this or the slug. |
| `slug` | string | no |  | Space Slug. The slug from the space URL. Give this or the ID. |

Output fields:

- `id`: Space ID
- `name`: Name
- `slug`: Slug
- `url`: URL (url)
- `description`: Description
- `type`: Type
- `private`: Private (boolean)
- `hidden`: Hidden (boolean)
- `members_count`: Members Count (number)
- `posts_count`: Posts Count (number)
- `created_at`: Created At (datetime)

### `list_space_members`

**List Space Members.** Lists members of one space with their space role, one page at a time. Use to check who belongs to a space before adding or removing members. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `space_id` | string | yes |  | Space ID. The space ID (from List Spaces). |
| `limit` | number | no | `20` | Limit. How many items to return (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. The next_cursor value from a previous call, to fetch the next page. Leave empty for the first page. |

Output fields:

- `items`: Space Members
- `items[].member_id`: Member ID
- `items[].member_name`: Member Name
- `items[].member_email`: Member Email (email)
- `items[].member_username`: Member Username
- `items[].role_id`: Space Role ID
- `items[].role_name`: Space Role Name
- `next_cursor`: Next Cursor
- `has_more`: Has More (boolean)
- `total_count`: Total Count (number)

### `add_member_to_space`

**Add Members to Space.** Adds members (by member ID) to a space, optionally with a space role ID. Use after Find Member by Email when you only have an email. Needs space or community admin rights. Safe to retry: re-adding a member already in the space succeeds and leaves them out of the returned items. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `space_id` | string | yes |  | Space ID. The space ID (from List Spaces). |
| `member_ids` | array | yes |  | Member IDs. Member IDs to add (1-50). |
| `role_id` | string | no |  | Space Role ID. Optional space role ID. Leave empty for the default member role. |

Output fields:

- `space_id`: Space ID
- `member_ids`: Member IDs
- `items`: Space Members
- `items[].member_id`: Member ID
- `items[].member_name`: Member Name
- `items[].member_email`: Member Email (email)
- `items[].member_username`: Member Username
- `items[].role_id`: Space Role ID
- `items[].role_name`: Space Role Name

### `remove_member_from_space`

**Remove Members from Space.** Removes members (by member ID) from a space; they lose access to a private space until re-added. Only call when the user asked to remove these exact members. Needs space or community admin rights. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `space_id` | string | yes |  | Space ID. The space ID (from List Spaces). |
| `member_ids` | array | yes |  | Member IDs. Member IDs to remove (1-50). |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `space_id`: Space ID
- `member_ids`: Member IDs

### `list_post_types`

**List Post Types.** Lists post types with their IDs, one page at a time. Use to get the Post Type ID that Create Post needs; set Context to reply to get reply/comment types. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `context` | string | no |  | Context. post for top-level post types, reply for reply types. Leave empty for both. One of `"post"`, `"reply"`. |
| `query` | string | no |  | Search. Filter post types by name. |
| `limit` | number | no | `20` | Limit. How many items to return (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. The next_cursor value from a previous call, to fetch the next page. Leave empty for the first page. |

Output fields:

- `items`: Post Types
- `items[].id`: Post Type ID
- `items[].name`: Name
- `items[].plural_name`: Plural Name
- `items[].slug`: Slug
- `items[].context`: Context
- `items[].archived`: Archived (boolean)
- `next_cursor`: Next Cursor
- `has_more`: Has More (boolean)
- `total_count`: Total Count (number)

### `list_posts`

**List Posts.** Lists posts (newest activity order chosen by Order By) one page at a time, optionally only in given spaces or of given post types. Use to browse recent posts; use Search Posts for keyword search. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `space_ids` | array | no |  | Space IDs. Only posts in these spaces. |
| `post_type_ids` | array | no |  | Post Type IDs. Only posts of these post types (from List Post Types). |
| `order_by` | string | no |  | Order By. Sort field. Defaults to createdAt. One of `"createdAt"`, `"publishedAt"`, `"lastActivityAt"`, `"updatedAt"`, `"repliesCount"`, `"reactionsCount"`. |
| `reverse` | boolean | no |  | Reverse Order. Reverse the sort direction. |
| `limit` | number | no | `20` | Limit. How many items to return (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. The next_cursor value from a previous call, to fetch the next page. Leave empty for the first page. |

Output fields:

- `items`: Posts
- `items[].id`: Post ID
- `items[].title`: Title
- `items[].slug`: Slug
- `items[].url`: URL (url)
- `items[].status`: Status
- `items[].space_id`: Space ID
- `items[].space_name`: Space Name
- `items[].post_type_id`: Post Type ID
- `items[].post_type_name`: Post Type Name
- `items[].owner_id`: Author Member ID
- `items[].owner_name`: Author Name
- `items[].replied_to_id`: Replied To Post ID
- `items[].content_html`: Content (HTML) (html)
- `items[].text_content`: Text Content
- `items[].short_content`: Short Content
- `items[].tags`: Tags
- `items[].tag_ids`: Tag IDs
- `items[].replies_count`: Replies Count (number)
- `items[].reactions_count`: Reactions Count (number)
- `items[].locked`: Locked (boolean)
- `items[].hidden`: Hidden (boolean)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `items[].published_at`: Published At (datetime)
- `next_cursor`: Next Cursor
- `has_more`: Has More (boolean)
- `total_count`: Total Count (number)

### `search_posts`

**Search Posts.** Full-text search over posts the connected member can see, one page at a time. Use when you know words from the title or content; use List Posts to browse a space. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Search Text. Words to search for. |
| `limit` | number | no | `20` | Limit. How many items to return (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. The next_cursor value from a previous call, to fetch the next page. Leave empty for the first page. |

Output fields:

- `items`: Posts
- `items[].id`: Post ID
- `items[].title`: Title
- `items[].slug`: Slug
- `items[].url`: URL (url)
- `items[].status`: Status
- `items[].space_id`: Space ID
- `items[].space_name`: Space Name
- `items[].post_type_id`: Post Type ID
- `items[].post_type_name`: Post Type Name
- `items[].owner_id`: Author Member ID
- `items[].owner_name`: Author Name
- `items[].replied_to_id`: Replied To Post ID
- `items[].content_html`: Content (HTML) (html)
- `items[].text_content`: Text Content
- `items[].short_content`: Short Content
- `items[].tags`: Tags
- `items[].tag_ids`: Tag IDs
- `items[].replies_count`: Replies Count (number)
- `items[].reactions_count`: Reactions Count (number)
- `items[].locked`: Locked (boolean)
- `items[].hidden`: Hidden (boolean)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `items[].published_at`: Published At (datetime)
- `next_cursor`: Next Cursor
- `has_more`: Has More (boolean)
- `total_count`: Total Count (number)

### `get_post`

**Get Post.** Returns one post or reply by ID with title, HTML content, tags, author and counts. Use to read a post before replying to or updating it. Read-only, safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post ID. |

Output fields:

- `id`: Post ID
- `title`: Title
- `slug`: Slug
- `url`: URL (url)
- `status`: Status
- `space_id`: Space ID
- `space_name`: Space Name
- `post_type_id`: Post Type ID
- `post_type_name`: Post Type Name
- `owner_id`: Author Member ID
- `owner_name`: Author Name
- `replied_to_id`: Replied To Post ID
- `content_html`: Content (HTML) (html)
- `text_content`: Text Content
- `short_content`: Short Content
- `tags`: Tags
- `tag_ids`: Tag IDs
- `replies_count`: Replies Count (number)
- `reactions_count`: Reactions Count (number)
- `locked`: Locked (boolean)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `create_post`

**Create Post.** Publishes a new post in a space with a title, HTML content and optional tags. Needs the Space ID (List Spaces) and Post Type ID (List Post Types). Each call creates a separate post, so retries duplicate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `space_id` | string | yes |  | Space ID. The space to post in. |
| `post_type_id` | string | yes |  | Post Type ID. The post type ID (from List Post Types). |
| `title` | string | yes |  | Title. The post title. |
| `content` | string | yes |  | Content. The post body. HTML is supported. |
| `tag_names` | array | no |  | Tags. Tag names to add. New names create tags. |
| `locked` | boolean | no |  | Locked. Lock the post so nobody can reply. |

Output fields:

- `id`: Post ID
- `title`: Title
- `slug`: Slug
- `url`: URL (url)
- `status`: Status
- `space_id`: Space ID
- `space_name`: Space Name
- `post_type_id`: Post Type ID
- `post_type_name`: Post Type Name
- `owner_id`: Author Member ID
- `owner_name`: Author Name
- `replied_to_id`: Replied To Post ID
- `content_html`: Content (HTML) (html)
- `text_content`: Text Content
- `short_content`: Short Content
- `tags`: Tags
- `tag_ids`: Tag IDs
- `replies_count`: Replies Count (number)
- `reactions_count`: Reactions Count (number)
- `locked`: Locked (boolean)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `update_post`

**Update Post.** Updates only the fields you give on an existing post or reply: title, HTML content, tags (replaces the tag list; Clear Tags removes all) and lock state. Use Get Post first if you need the current text. Setting the same values again changes nothing, so retries are safe. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post to update. |
| `title` | string | no |  | Title. New title. Leave empty to keep it. |
| `content` | string | no |  | Content. New HTML body. Leave empty to keep it. |
| `tag_names` | array | no |  | Tags. Replaces all tags with these names. Leave empty to keep the tags. |
| `clear_tags` | boolean | no |  | Clear Tags. Remove all tags. |
| `lock` | string | no |  | Lock State. Lock or unlock replies. Leave empty to keep it. One of `"lock"`, `"unlock"`. |

Output fields:

- `id`: Post ID
- `title`: Title
- `slug`: Slug
- `url`: URL (url)
- `status`: Status
- `space_id`: Space ID
- `space_name`: Space Name
- `post_type_id`: Post Type ID
- `post_type_name`: Post Type Name
- `owner_id`: Author Member ID
- `owner_name`: Author Name
- `replied_to_id`: Replied To Post ID
- `content_html`: Content (HTML) (html)
- `text_content`: Text Content
- `short_content`: Short Content
- `tags`: Tags
- `tag_ids`: Tag IDs
- `replies_count`: Replies Count (number)
- `reactions_count`: Reactions Count (number)
- `locked`: Locked (boolean)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `delete_post`

**Delete Post.** Permanently deletes a post or reply and its replies. Only call when the user asked to delete this exact post; use Hide Post to take it out of view reversibly. A second call fails because the post is gone. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post to delete. |

Output fields:

- `id`: Deleted ID
- `deleted`: Deleted (boolean)
- `status`: Bettermode Status

### `list_replies`

**List Replies.** Lists replies to one post (or to one reply, for nested threads), one page at a time. Use to read a discussion before answering. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post whose replies to list. |
| `limit` | number | no | `20` | Limit. How many items to return (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. The next_cursor value from a previous call, to fetch the next page. Leave empty for the first page. |

Output fields:

- `items`: Posts
- `items[].id`: Post ID
- `items[].title`: Title
- `items[].slug`: Slug
- `items[].url`: URL (url)
- `items[].status`: Status
- `items[].space_id`: Space ID
- `items[].space_name`: Space Name
- `items[].post_type_id`: Post Type ID
- `items[].post_type_name`: Post Type Name
- `items[].owner_id`: Author Member ID
- `items[].owner_name`: Author Name
- `items[].replied_to_id`: Replied To Post ID
- `items[].content_html`: Content (HTML) (html)
- `items[].text_content`: Text Content
- `items[].short_content`: Short Content
- `items[].tags`: Tags
- `items[].tag_ids`: Tag IDs
- `items[].replies_count`: Replies Count (number)
- `items[].reactions_count`: Reactions Count (number)
- `items[].locked`: Locked (boolean)
- `items[].hidden`: Hidden (boolean)
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `items[].published_at`: Published At (datetime)
- `next_cursor`: Next Cursor
- `has_more`: Has More (boolean)
- `total_count`: Total Count (number)

### `create_reply`

**Create Reply.** Posts a reply (comment or answer) with HTML content under a post or reply. The reply type defaults to the first reply type the parent allows. Each call adds a new reply, so retries duplicate. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post or reply to answer. |
| `content` | string | yes |  | Content. The reply body. HTML is supported. |
| `reply_post_type_id` | string | no |  | Reply Post Type ID. Optional reply type ID (List Post Types with Context reply). Defaults to the type the parent allows. |

Output fields:

- `id`: Post ID
- `title`: Title
- `slug`: Slug
- `url`: URL (url)
- `status`: Status
- `space_id`: Space ID
- `space_name`: Space Name
- `post_type_id`: Post Type ID
- `post_type_name`: Post Type Name
- `owner_id`: Author Member ID
- `owner_name`: Author Name
- `replied_to_id`: Replied To Post ID
- `content_html`: Content (HTML) (html)
- `text_content`: Text Content
- `short_content`: Short Content
- `tags`: Tags
- `tag_ids`: Tag IDs
- `replies_count`: Replies Count (number)
- `reactions_count`: Reactions Count (number)
- `locked`: Locked (boolean)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `add_reaction`

**Add Reaction.** Adds a reaction (for example +1, heart, or an upvote key the post type allows) to a post as the connected member. Use Remove Reaction to undo. Not verified as retry-safe. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post to react to. |
| `reaction` | string | yes |  | Reaction. The reaction key, for example +1 or heart. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `post_id`: Post ID
- `reaction`: Reaction

### `remove_reaction`

**Remove Reaction.** Removes a reaction the connected member added to a post. Use to undo Add Reaction. Not verified as retry-safe: removing a reaction that is not there may error. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post. |
| `reaction` | string | yes |  | Reaction. The reaction key to remove. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `post_id`: Post ID
- `reaction`: Reaction

### `pin_post`

**Pin Post.** Pins a post to the top of its space. Use Unpin Post to undo. Needs moderator or admin rights. Not verified as retry-safe. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post ID. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `post_id`: Post ID

### `unpin_post`

**Unpin Post.** Removes a pinned post from the top of its space. Needs moderator or admin rights. Not verified as retry-safe. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post ID. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `post_id`: Post ID

### `hide_post`

**Hide Post.** Hides a post from regular members without deleting it; use Unhide Post to restore it. Prefer this over Delete Post when unsure. Needs moderator or admin rights. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post ID. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `post_id`: Post ID

### `unhide_post`

**Unhide Post.** Makes a hidden post visible to members again. Needs moderator or admin rights. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post ID. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `post_id`: Post ID

### `move_post`

**Move Post.** Moves a post (with its replies) to another space. The target space must accept the post type. Not verified as retry-safe. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `post_id` | string | yes |  | Post ID. The post to move. |
| `space_id` | string | yes |  | Target Space ID. The space to move it to. |

Output fields:

- `id`: Post ID
- `title`: Title
- `slug`: Slug
- `url`: URL (url)
- `status`: Status
- `space_id`: Space ID
- `space_name`: Space Name
- `post_type_id`: Post Type ID
- `post_type_name`: Post Type Name
- `owner_id`: Author Member ID
- `owner_name`: Author Name
- `replied_to_id`: Replied To Post ID
- `content_html`: Content (HTML) (html)
- `text_content`: Text Content
- `short_content`: Short Content
- `tags`: Tags
- `tag_ids`: Tag IDs
- `replies_count`: Replies Count (number)
- `reactions_count`: Reactions Count (number)
- `locked`: Locked (boolean)
- `hidden`: Hidden (boolean)
- `created_at`: Created At (datetime)
- `updated_at`: Updated At (datetime)
- `published_at`: Published At (datetime)

### `list_tags`

**List Tags.** Lists post tags one page at a time, optionally only those used in a space or matching a name. Use to reuse existing tag names when creating or updating posts. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `space_id` | string | no |  | Space ID. Only tags of this space. |
| `query` | string | no |  | Search. Filter tags by name. |
| `limit` | number | no | `20` | Limit. How many items to return (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. The next_cursor value from a previous call, to fetch the next page. Leave empty for the first page. |

Output fields:

- `items`: Tags
- `items[].id`: Tag ID
- `items[].title`: Title
- `items[].slug`: Slug
- `items[].description`: Description
- `next_cursor`: Next Cursor
- `has_more`: Has More (boolean)
- `total_count`: Total Count (number)

### `find_member_by_email`

**Find Member by Email.** Looks up the one member whose email equals the given address (case-insensitive exact match, never a partial match). Returns found false when nobody matches. Use before badge, space or member actions that need a Member ID. Needs an admin connection to see emails. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `email` | string | yes |  | Email. The exact email address. |

Output fields:

- `found`: Found (boolean)
- `member`: Member
- `member.id`: Member ID
- `member.name`: Name
- `member.email`: Email (email)
- `member.username`: Username
- `member.tagline`: Tagline
- `member.status`: Status
- `member.role_id`: Role ID
- `member.role_name`: Role Name
- `member.url`: Profile URL (url)
- `member.created_at`: Joined At (datetime)

### `get_member`

**Get Member.** Returns one member by member ID, username or external ID (give exactly one). Use Find Member by Email when you only have an email. Read-only, safe to retry. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `member_id` | string | no |  | Member ID. The member ID. |
| `username` | string | no |  | Username. The member username. |
| `external_id` | string | no |  | External ID. The external ID set by your SSO or integration. |

Output fields:

- `id`: Member ID
- `name`: Name
- `email`: Email (email)
- `username`: Username
- `tagline`: Tagline
- `status`: Status
- `role_id`: Role ID
- `role_name`: Role Name
- `url`: Profile URL (url)
- `created_at`: Joined At (datetime)

### `list_members`

**List Members.** Lists community members one page at a time, optionally by status or a name search (search is fuzzy; use Find Member by Email for an exact email). Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search. Fuzzy search on name, username or email. |
| `status` | array | no |  | Status. Only members with these statuses. One of `"VERIFIED"`, `"UNVERIFIED"`, `"Suspended"`. |
| `limit` | number | no | `20` | Limit. How many items to return (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. The next_cursor value from a previous call, to fetch the next page. Leave empty for the first page. |

Output fields:

- `items`: Members
- `items[].id`: Member ID
- `items[].name`: Name
- `items[].email`: Email (email)
- `items[].username`: Username
- `items[].tagline`: Tagline
- `items[].status`: Status
- `items[].role_id`: Role ID
- `items[].role_name`: Role Name
- `items[].url`: Profile URL (url)
- `items[].created_at`: Joined At (datetime)
- `next_cursor`: Next Cursor
- `has_more`: Has More (boolean)
- `total_count`: Total Count (number)

### `update_member`

**Update Member.** Updates only the profile fields you give (name, username, tagline, external ID, role ID); Clear Tagline blanks the tagline. Leave Member ID empty to update the connected member; other members need an admin connection. Setting the same values again changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `member_id` | string | no |  | Member ID. The member to update. Leave empty for the connected member. |
| `name` | string | no |  | Name. New display name. |
| `username` | string | no |  | Username. New username. |
| `tagline` | string | no |  | Tagline. New tagline. |
| `clear_tagline` | boolean | no |  | Clear Tagline. Remove the tagline. |
| `external_id` | string | no |  | External ID. New external ID. |
| `role_id` | string | no |  | Role ID. New community role ID (admin only). |

Output fields:

- `id`: Member ID
- `name`: Name
- `email`: Email (email)
- `username`: Username
- `tagline`: Tagline
- `status`: Status
- `role_id`: Role ID
- `role_name`: Role Name
- `url`: Profile URL (url)
- `created_at`: Joined At (datetime)

### `invite_members`

**Invite Members.** Sends invitation emails to join the community (up to 20 addresses), with an optional message. Real emails go out: only call when the user asked to invite these people. Each call sends new invitations, so retries send duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `emails` | array | yes |  | Emails. Email addresses to invite (1-20). |
| `invitation_message` | string | no |  | Invitation Message. Optional personal message in the email. |
| `role_id` | string | no |  | Role ID. Optional community role ID for the invitees. |
| `default_space_ids` | array | no |  | Default Space IDs. Optional spaces the invitees join. |

Output fields:

- `items`: Invitations
- `items[].id`: Invitation ID
- `items[].invitee_email`: Invitee Email (email)
- `items[].invitee_name`: Invitee Name
- `items[].status`: Status
- `items[].expires_at`: Expires At (datetime)
- `items[].created_at`: Created At (datetime)
- `count`: Invitations Sent (number)

### `suspend_member`

**Suspend Member.** Suspends a member: they are logged out and cannot sign in or post until unsuspended. Admin only. Only call when the user explicitly asked to suspend this exact member. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `member_id` | string | yes |  | Member ID. The member ID. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `member_id`: Member ID

### `unsuspend_member`

**Unsuspend Member.** Lifts a suspension so the member can sign in again. Admin only. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `member_id` | string | yes |  | Member ID. The member ID. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `member_id`: Member ID

### `delete_member`

**Delete Member.** Permanently deletes a member account from the community; this cannot be undone. Admin only. Only call when the user explicitly asked to delete this exact member; prefer Suspend Member when unsure. Needs authentication.

Kind: destructive, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `member_id` | string | yes |  | Member ID. The member to delete. |

Output fields:

- `id`: Deleted ID
- `deleted`: Deleted (boolean)
- `status`: Bettermode Status

### `send_direct_message`

**Send Direct Message.** Sends a private chat message from the connected member to another member. Needs chat enabled on the community plan. Each call sends a new message, so retries send duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `recipient_id` | string | yes |  | Recipient Member ID. The member to message. |
| `content` | string | yes |  | Message. The message text. |

Output fields:

- `message_id`: Message ID
- `chat_id`: Chat ID
- `recipient_id`: Recipient Member ID
- `content`: Content
- `sent_at`: Sent At (datetime)

### `list_badges`

**List Badges.** Lists every badge of the community with its ID and name. Use to get the Badge ID for Assign Badge to Member or Revoke Badge from Member. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Badges
- `items[].id`: Badge ID
- `items[].name`: Name
- `items[].short_description`: Short Description
- `items[].type`: Type
- `items[].active`: Active (boolean)
- `count`: Badge Count (number)

### `assign_badge_to_member`

**Assign Badge to Member.** Gives an existing badge to a member, both by ID (List Badges, Find Member by Email). Admin only. Safe to retry: assigning a badge the member already holds succeeds again with no change. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `badge_id` | string | yes |  | Badge ID. The badge ID (from List Badges). |
| `member_id` | string | yes |  | Member ID. The member ID. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `badge_id`: Badge ID
- `member_id`: Member ID

### `revoke_badge_from_member`

**Revoke Badge from Member.** Removes a badge from a member, both by ID; it can be assigned again later. Admin only. Safe to retry: revoking a badge the member does not hold succeeds with no change. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `badge_id` | string | yes |  | Badge ID. The badge ID (from List Badges). |
| `member_id` | string | yes |  | Member ID. The member ID. |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `badge_id`: Badge ID
- `member_id`: Member ID

### `list_events`

**List Events.** Lists events one page at a time, optionally only in some spaces or with a status. Use to find an Event ID for Register for Event. Events need a plan that includes them. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `space_ids` | array | no |  | Space IDs. Only events in these spaces. |
| `status` | string | no |  | Status. Only events with this status. One of `"published"`, `"draft"`, `"deleted"`. |
| `limit` | number | no | `20` | Limit. How many items to return (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. The next_cursor value from a previous call, to fetch the next page. Leave empty for the first page. |

Output fields:

- `items`: Events
- `items[].id`: Event ID
- `items[].title`: Title
- `items[].slug`: Slug
- `items[].url`: URL (url)
- `items[].status`: Status
- `items[].space_id`: Space ID
- `items[].start_time`: Start Time (datetime)
- `items[].end_time`: End Time (datetime)
- `items[].time_zone`: Time Zone
- `items[].capacity`: Capacity (number)
- `items[].registrations_count`: Registrations Count (number)
- `items[].created_at`: Created At (datetime)
- `next_cursor`: Next Cursor
- `has_more`: Has More (boolean)
- `total_count`: Total Count (number)

### `register_member_for_event`

**Register for Event.** Registers the connected member (not another member) for an event by Event ID. Events need a plan that includes them. Not verified as retry-safe: registering twice may error. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `event_id` | string | yes |  | Event ID. The event ID (from List Events). |

Output fields:

- `success`: Success (boolean)
- `status`: Bettermode Status
- `event_id`: Event ID

### `list_moderation_items`

**List Moderation Items.** Lists moderation queue items (reported or auto-flagged posts and members) one page at a time, optionally by status or space. Admin or moderator only. Read-only, safe to retry. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `status` | string | no |  | Status. Only items with this status. REVIEW = waiting for a moderator. One of `"REVIEW"`, `"ACCEPTED"`, `"REJECTED"`, `"PendingConfirmation"`. |
| `space_id` | string | no |  | Space ID. Only items in this space. |
| `limit` | number | no | `20` | Limit. How many items to return (1-100). Defaults to 20. |
| `cursor` | string | no |  | Cursor. The next_cursor value from a previous call, to fetch the next page. Leave empty for the first page. |

Output fields:

- `items`: Moderation Items
- `items[].id`: Moderation Item ID
- `items[].status`: Status
- `items[].flagged_by`: Flagged By
- `items[].description`: Description
- `items[].member_id`: Member ID
- `items[].space_id`: Space ID
- `items[].created_at`: Created At (datetime)
- `items[].updated_at`: Updated At (datetime)
- `next_cursor`: Next Cursor
- `has_more`: Has More (boolean)
- `total_count`: Total Count (number)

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
