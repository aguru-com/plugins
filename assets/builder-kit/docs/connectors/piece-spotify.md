# Spotify

Music for everyone

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-spotify'
```

Categories: integration. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `OAUTH2`: Connection

> Connect with your own Spotify app:
>
> 1. Go to the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) and log in. The account that owns the app needs **Spotify Premium**, otherwise Spotify stops the app.
> 2. Click **Create app**, give it a name and description, and tick **Web API**.
> 3. Under **Redirect URIs**, add the Redirect URL shown below. Spotify only accepts HTTPS addresses (or a loopback IP); `http://localhost` is rejected.
> 4. Save, then open **Settings** and copy the **Client ID** and **Client secret** into the fields below.
> 5. New apps run in **Development mode**: open **User Management** and add the email of every Spotify account that will connect (up to 5). Development-mode apps also get fewer catalog fields, a search limit of 10 results, and can only read the items of playlists the user owns or collaborates on.
>
> Player controls (play, pause, skip, volume, queue) need Spotify Premium and an open Spotify app or web player on some device.

## Actions

### `search`

**Search.** Searches the Spotify catalog by keyword and returns matching items, scoped to the object types you select (tracks, artists, albums, playlists, shows, episodes). Use it to resolve a name or phrase into Spotify URIs/IDs before playing, queueing or adding to a playlist. Development-mode Spotify apps return at most 10 results per type. Read-only and repeatable; supports limit/offset paging. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `search_text` | string | yes |  | Search Text. Words to look for, such as an artist or song name. |
| `types` | array | yes |  | Result Types. Kinds of items to return. One of `"album"`, `"artist"`, `"playlist"`, `"track"`, `"show"`, `"episode"`. |
| `limit` | number | no | `5` | Limit. Results per type, from 1 to 50; development-mode apps allow up to 10. |
| `offset` | number | no |  | Offset. How many results to skip, up to 1,000. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `tracks`: Tracks
- `tracks[].id`: Track ID
- `tracks[].name`: Track Name
- `tracks[].uri`: Track URI
- `tracks[].type`: Type
- `tracks[].duration_ms`: Duration (ms) (number)
- `tracks[].explicit`: Explicit (boolean)
- `tracks[].track_number`: Track Number (number)
- `tracks[].disc_number`: Disc Number (number)
- `tracks[].is_local`: Is Local File (boolean)
- `tracks[].is_playable`: Is Playable (boolean)
- `tracks[].artists`: Artists
- `tracks[].artists[].id`: Artist ID
- `tracks[].artists[].name`: Artist Name
- `tracks[].artists[].uri`: Artist URI
- `tracks[].artists[].external_urls`: Links
- `tracks[].artists[].external_urls.spotify`: Spotify URL (url)
- `tracks[].external_urls`: Links
- `tracks[].external_urls.spotify`: Spotify URL (url)
- `tracks[].album`: Album
- `tracks[].album.id`: Album ID
- `tracks[].album.name`: Album Name
- `tracks[].album.uri`: Album URI
- `tracks[].album.album_type`: Album Type
- `tracks[].album.total_tracks`: Total Tracks (number)
- `tracks[].album.release_date`: Release Date
- `tracks[].album.release_date_precision`: Release Date Precision
- `tracks[].album.artists`: Artists
- `tracks[].album.artists[].id`: Artist ID
- `tracks[].album.artists[].name`: Artist Name
- `tracks[].album.artists[].uri`: Artist URI
- `tracks[].album.artists[].external_urls`: Links
- `tracks[].album.artists[].external_urls.spotify`: Spotify URL (url)
- `tracks[].album.images`: Images
- `tracks[].album.images[].url`: Image URL (image)
- `tracks[].album.images[].height`: Height (number)
- `tracks[].album.images[].width`: Width (number)
- `tracks[].album.external_urls`: Links
- `tracks[].album.external_urls.spotify`: Spotify URL (url)
- `artists`: Artists
- `artists[].id`: Artist ID
- `artists[].name`: Artist Name
- `artists[].uri`: Artist URI
- `artists[].external_urls`: Links
- `artists[].external_urls.spotify`: Spotify URL (url)
- `artists[].images`: Images
- `artists[].images[].url`: Image URL (image)
- `artists[].images[].height`: Height (number)
- `artists[].images[].width`: Width (number)
- `albums`: Albums
- `albums[].id`: Album ID
- `albums[].name`: Album Name
- `albums[].uri`: Album URI
- `albums[].album_type`: Album Type
- `albums[].total_tracks`: Total Tracks (number)
- `albums[].release_date`: Release Date
- `albums[].release_date_precision`: Release Date Precision
- `albums[].artists`: Artists
- `albums[].artists[].id`: Artist ID
- `albums[].artists[].name`: Artist Name
- `albums[].artists[].uri`: Artist URI
- `albums[].artists[].external_urls`: Links
- `albums[].artists[].external_urls.spotify`: Spotify URL (url)
- `albums[].images`: Images
- `albums[].images[].url`: Image URL (image)
- `albums[].images[].height`: Height (number)
- `albums[].images[].width`: Width (number)
- `albums[].external_urls`: Links
- `albums[].external_urls.spotify`: Spotify URL (url)
- `playlists`: Playlists
- `playlists[].id`: Playlist ID
- `playlists[].name`: Playlist Name
- `playlists[].uri`: Playlist URI
- `playlists[].description`: Description
- `playlists[].public`: Public (boolean)
- `playlists[].collaborative`: Collaborative (boolean)
- `playlists[].snapshot_id`: Snapshot ID
- `playlists[].owner`: Owner
- `playlists[].owner.id`: User ID
- `playlists[].owner.display_name`: Display Name
- `playlists[].owner.uri`: User URI
- `playlists[].owner.external_urls`: Links
- `playlists[].owner.external_urls.spotify`: Spotify URL (url)
- `playlists[].followers`: Followers
- `playlists[].followers.total`: Follower Count (number)
- `playlists[].items`: Items Summary
- `playlists[].items.total`: Total Items (number)
- `playlists[].images`: Images
- `playlists[].images[].url`: Image URL (image)
- `playlists[].images[].height`: Height (number)
- `playlists[].images[].width`: Width (number)
- `playlists[].external_urls`: Links
- `playlists[].external_urls.spotify`: Spotify URL (url)
- `shows`: Shows
- `shows[].id`: Show ID
- `shows[].name`: Show Name
- `shows[].uri`: Show URI
- `shows[].description`: Description
- `shows[].media_type`: Media Type
- `shows[].total_episodes`: Total Episodes (number)
- `shows[].explicit`: Explicit (boolean)
- `shows[].images`: Images
- `shows[].images[].url`: Image URL (image)
- `shows[].images[].height`: Height (number)
- `shows[].images[].width`: Width (number)
- `shows[].external_urls`: Links
- `shows[].external_urls.spotify`: Spotify URL (url)
- `episodes`: Episodes
- `episodes[].id`: Episode ID
- `episodes[].name`: Episode Name
- `episodes[].uri`: Episode URI
- `episodes[].type`: Type
- `episodes[].description`: Description
- `episodes[].duration_ms`: Duration (ms) (number)
- `episodes[].release_date`: Release Date
- `episodes[].explicit`: Explicit (boolean)
- `episodes[].language`: Language
- `episodes[].resume_point`: Resume Point
- `episodes[].resume_point.fully_played`: Fully Played (boolean)
- `episodes[].resume_point.resume_position_ms`: Resume Position (ms) (number)
- `episodes[].images`: Images
- `episodes[].images[].url`: Image URL (image)
- `episodes[].images[].height`: Height (number)
- `episodes[].images[].width`: Width (number)
- `episodes[].external_urls`: Links
- `episodes[].external_urls.spotify`: Spotify URL (url)

### `get_playback_state`

**Get Playback State.** Reads the current user's playback state: whether something is playing, the current track or episode, progress, device, volume, shuffle and repeat. Use it to answer "what is playing" or to inspect the device before issuing playback commands. When nothing is playing it returns is_playing false with device and item null. Read-only and repeatable; works without Premium. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `is_playing`: Is Playing (boolean)
- `progress_ms`: Progress (ms) (number)
- `timestamp`: Timestamp (epoch ms) (number)
- `shuffle_state`: Shuffle (boolean)
- `smart_shuffle`: Smart Shuffle (boolean)
- `actions`: Player Actions
- `actions.disallows`: Disallowed Actions (an object whose keys vary)
- `repeat_state`: Repeat Mode
- `currently_playing_type`: Playing Type
- `device`: Device
- `device.id`: Device ID
- `device.name`: Device Name
- `device.type`: Device Type
- `device.is_active`: Is Active (boolean)
- `device.is_private_session`: Private Session (boolean)
- `device.is_restricted`: Restricted (boolean)
- `device.volume_percent`: Volume (%) (number)
- `device.supports_volume`: Supports Volume (boolean)
- `context`: Context
- `context.type`: Context Type
- `context.uri`: Context URI
- `item`: Item
- `item.id`: ID
- `item.name`: Name
- `item.uri`: URI
- `item.type`: Type
- `item.duration_ms`: Duration (ms) (number)
- `item.explicit`: Explicit (boolean)
- `item.is_local`: Is Local File (boolean)
- `item.is_playable`: Is Playable (boolean)
- `item.artists`: Artists
- `item.artists[].id`: Artist ID
- `item.artists[].name`: Artist Name
- `item.artists[].uri`: Artist URI
- `item.artists[].external_urls`: Links
- `item.artists[].external_urls.spotify`: Spotify URL (url)
- `item.album`: Album
- `item.album.id`: Album ID
- `item.album.name`: Album Name
- `item.album.uri`: Album URI
- `item.album.album_type`: Album Type
- `item.album.total_tracks`: Total Tracks (number)
- `item.album.release_date`: Release Date
- `item.album.release_date_precision`: Release Date Precision
- `item.album.artists`: Artists
- `item.album.artists[].id`: Artist ID
- `item.album.artists[].name`: Artist Name
- `item.album.artists[].uri`: Artist URI
- `item.album.artists[].external_urls`: Links
- `item.album.artists[].external_urls.spotify`: Spotify URL (url)
- `item.album.images`: Images
- `item.album.images[].url`: Image URL (image)
- `item.album.images[].height`: Height (number)
- `item.album.images[].width`: Width (number)
- `item.album.external_urls`: Links
- `item.album.external_urls.spotify`: Spotify URL (url)
- `item.show`: Show
- `item.show.id`: Show ID
- `item.show.name`: Show Name
- `item.show.uri`: Show URI
- `item.show.description`: Description
- `item.show.media_type`: Media Type
- `item.show.total_episodes`: Total Episodes (number)
- `item.show.explicit`: Explicit (boolean)
- `item.show.images`: Images
- `item.show.images[].url`: Image URL (image)
- `item.show.images[].height`: Height (number)
- `item.show.images[].width`: Width (number)
- `item.show.external_urls`: Links
- `item.show.external_urls.spotify`: Spotify URL (url)
- `item.external_urls`: Links
- `item.external_urls.spotify`: Spotify URL (url)

### `play`

**Play / Resume.** Starts or resumes playback on the active (or a specified) Spotify device, either for a context URI (album, artist, playlist or show) or for an explicit list of track/episode URIs, never both. With a context you can start at an offset position or URI. Needs Spotify Premium and an open Spotify app. Not idempotent: each call re-issues the playback command and can restart or re-seek the player. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `device_id` | string | no |  | Device. Empty uses the active device, which needs Spotify open. A value the product loads from the provider, such as an id; write the value itself. |
| `context_uri` | string | no |  | Play From. Album, artist, playlist, show or audiobook URI or link. |
| `tracks` | array | no |  | Tracks. Track or episode URIs or links, played in order. |
| `position_ms` | number | no |  | Position. Milliseconds into the first item, e.g. 90000 for 1:30. |
| `offset_position` | number | no |  | Start At Position. Position in the album or playlist, counting from 0. |
| `offset_uri` | string | no |  | Start At Item. Track or episode URI or link to start at. |

Output fields:

- `success`: Success (boolean)
- `device_id`: Device ID

### `pause`

**Pause.** Pauses playback on the active (or a specified) Spotify device. Use it to stop the currently playing track; needs Spotify Premium and an active device. Not idempotent: pausing a player that is already paused fails with a 403 "Restriction violated" error, so check Get Playback State before retrying. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `device_id` | string | no |  | Device. Empty uses the active device, which needs Spotify open. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `device_id`: Device ID

### `set_volume`

**Set Volume.** Sets the playback volume on the active (or a specified) Spotify device to an absolute level from 0 to 100. Use it to adjust loudness; needs Spotify Premium and a device that supports volume control. Idempotent: setting the same level repeatedly yields the same volume. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `volume` | number | yes | `50` | Volume. Volume in percent, from 0 to 100. |
| `device_id` | string | no |  | Device. Empty uses the active device, which needs Spotify open. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `device_id`: Device ID
- `volume_percent`: Volume (%) (number)

### `get_playlists`

**Get Playlists.** Lists the current user's own and followed playlists. Use it to discover a playlist's id before reading, updating, or modifying it. By default returns one page (limit/offset); enable All to page through every playlist (up to 5,000) in one call. Read-only and repeatable. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `offset` | number | no |  | Offset. How many items to skip, starting from 0. |
| `limit` | number | no | `20` | Limit. How many to return, from 1 to 50. |
| `all` | boolean | no | `false` | Fetch All Pages. Gets every page, up to 5,000 items. |

Output fields:

- `total`: Total (number)
- `limit`: Limit (number)
- `offset`: Offset (number)
- `next`: Next Page URL (url)
- `has_more`: More Items Not Fetched (boolean)
- `items`: Playlists
- `items[].id`: Playlist ID
- `items[].name`: Playlist Name
- `items[].uri`: Playlist URI
- `items[].description`: Description
- `items[].public`: Public (boolean)
- `items[].collaborative`: Collaborative (boolean)
- `items[].snapshot_id`: Snapshot ID
- `items[].owner`: Owner
- `items[].owner.id`: User ID
- `items[].owner.display_name`: Display Name
- `items[].owner.uri`: User URI
- `items[].owner.external_urls`: Links
- `items[].owner.external_urls.spotify`: Spotify URL (url)
- `items[].followers`: Followers
- `items[].followers.total`: Follower Count (number)
- `items[].items`: Items Summary
- `items[].items.total`: Total Items (number)
- `items[].images`: Images
- `items[].images[].url`: Image URL (image)
- `items[].images[].height`: Height (number)
- `items[].images[].width`: Width (number)
- `items[].external_urls`: Links
- `items[].external_urls.spotify`: Spotify URL (url)

### `get_playlist_info`

**Get Playlist Info.** Retrieves the details of a single playlist (name, description, owner, visibility, snapshot id and the first page of items) by its playlist id, URI or link. Use it to inspect playlist metadata once you have the id. Development-mode Spotify apps only return the items for playlists the user owns or collaborates on. Read-only and repeatable. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `playlist_id` | string | yes |  | Playlist. Pick a playlist, or enter its ID, URI or open.spotify.com link. A value the product loads from the provider, such as an id; write the value itself. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `id`: Playlist ID
- `name`: Playlist Name
- `uri`: Playlist URI
- `description`: Description
- `public`: Public (boolean)
- `collaborative`: Collaborative (boolean)
- `snapshot_id`: Snapshot ID
- `owner`: Owner
- `owner.id`: User ID
- `owner.display_name`: Display Name
- `owner.uri`: User URI
- `owner.external_urls`: Links
- `owner.external_urls.spotify`: Spotify URL (url)
- `followers`: Followers
- `followers.total`: Follower Count (number)
- `images`: Images
- `images[].url`: Image URL (image)
- `images[].height`: Height (number)
- `images[].width`: Width (number)
- `external_urls`: Links
- `external_urls.spotify`: Spotify URL (url)
- `items`: Items
- `items.total`: Total Items (number)
- `items.items`: Items
- `items.items[].added_at`: Added At (datetime)
- `items.items[].added_by`: Added By
- `items.items[].added_by.id`: User ID
- `items.items[].is_local`: Is Local File (boolean)
- `items.items[].item`: Item
- `items.items[].item.id`: ID
- `items.items[].item.name`: Name
- `items.items[].item.uri`: URI
- `items.items[].item.type`: Type
- `items.items[].item.duration_ms`: Duration (ms) (number)
- `items.items[].item.explicit`: Explicit (boolean)
- `items.items[].item.is_local`: Is Local File (boolean)
- `items.items[].item.is_playable`: Is Playable (boolean)
- `items.items[].item.artists`: Artists
- `items.items[].item.artists[].id`: Artist ID
- `items.items[].item.artists[].name`: Artist Name
- `items.items[].item.artists[].uri`: Artist URI
- `items.items[].item.artists[].external_urls`: Links
- `items.items[].item.artists[].external_urls.spotify`: Spotify URL (url)
- `items.items[].item.album`: Album
- `items.items[].item.album.id`: Album ID
- `items.items[].item.album.name`: Album Name
- `items.items[].item.album.uri`: Album URI
- `items.items[].item.album.album_type`: Album Type
- `items.items[].item.album.total_tracks`: Total Tracks (number)
- `items.items[].item.album.release_date`: Release Date
- `items.items[].item.album.release_date_precision`: Release Date Precision
- `items.items[].item.album.artists`: Artists
- `items.items[].item.album.artists[].id`: Artist ID
- `items.items[].item.album.artists[].name`: Artist Name
- `items.items[].item.album.artists[].uri`: Artist URI
- `items.items[].item.album.artists[].external_urls`: Links
- `items.items[].item.album.artists[].external_urls.spotify`: Spotify URL (url)
- `items.items[].item.album.images`: Images
- `items.items[].item.album.images[].url`: Image URL (image)
- `items.items[].item.album.images[].height`: Height (number)
- `items.items[].item.album.images[].width`: Width (number)
- `items.items[].item.album.external_urls`: Links
- `items.items[].item.album.external_urls.spotify`: Spotify URL (url)
- `items.items[].item.show`: Show
- `items.items[].item.show.id`: Show ID
- `items.items[].item.show.name`: Show Name
- `items.items[].item.show.uri`: Show URI
- `items.items[].item.show.description`: Description
- `items.items[].item.show.media_type`: Media Type
- `items.items[].item.show.total_episodes`: Total Episodes (number)
- `items.items[].item.show.explicit`: Explicit (boolean)
- `items.items[].item.show.images`: Images
- `items.items[].item.show.images[].url`: Image URL (image)
- `items.items[].item.show.images[].height`: Height (number)
- `items.items[].item.show.images[].width`: Width (number)
- `items.items[].item.show.external_urls`: Links
- `items.items[].item.show.external_urls.spotify`: Spotify URL (url)
- `items.items[].item.external_urls`: Links
- `items.items[].item.external_urls.spotify`: Spotify URL (url)

### `get_playlist_items`

**Get Playlist Items.** Lists the tracks and episodes in a playlist, identified by its playlist id, URI or link. Each entry carries the media under both item and track. By default returns one page (limit/offset); enable All to page through every item (up to 5,000) in one call. Development-mode Spotify apps can only read playlists the user owns or collaborates on. Read-only and repeatable. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `playlist_id` | string | yes |  | Playlist. Pick a playlist, or enter its ID, URI or open.spotify.com link. A value the product loads from the provider, such as an id; write the value itself. |
| `offset` | number | no |  | Offset. How many items to skip, starting from 0. |
| `limit` | number | no | `20` | Limit. How many to return, from 1 to 50. |
| `all` | boolean | no | `false` | Fetch All Pages. Gets every page, up to 5,000 items. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `total`: Total (number)
- `limit`: Limit (number)
- `offset`: Offset (number)
- `next`: Next Page URL (url)
- `has_more`: More Items Not Fetched (boolean)
- `items`: Items
- `items[].added_at`: Added At (datetime)
- `items[].added_by`: Added By
- `items[].added_by.id`: User ID
- `items[].is_local`: Is Local File (boolean)
- `items[].item`: Item
- `items[].item.id`: ID
- `items[].item.name`: Name
- `items[].item.uri`: URI
- `items[].item.type`: Type
- `items[].item.duration_ms`: Duration (ms) (number)
- `items[].item.explicit`: Explicit (boolean)
- `items[].item.is_local`: Is Local File (boolean)
- `items[].item.is_playable`: Is Playable (boolean)
- `items[].item.artists`: Artists
- `items[].item.artists[].id`: Artist ID
- `items[].item.artists[].name`: Artist Name
- `items[].item.artists[].uri`: Artist URI
- `items[].item.artists[].external_urls`: Links
- `items[].item.artists[].external_urls.spotify`: Spotify URL (url)
- `items[].item.album`: Album
- `items[].item.album.id`: Album ID
- `items[].item.album.name`: Album Name
- `items[].item.album.uri`: Album URI
- `items[].item.album.album_type`: Album Type
- `items[].item.album.total_tracks`: Total Tracks (number)
- `items[].item.album.release_date`: Release Date
- `items[].item.album.release_date_precision`: Release Date Precision
- `items[].item.album.artists`: Artists
- `items[].item.album.artists[].id`: Artist ID
- `items[].item.album.artists[].name`: Artist Name
- `items[].item.album.artists[].uri`: Artist URI
- `items[].item.album.artists[].external_urls`: Links
- `items[].item.album.artists[].external_urls.spotify`: Spotify URL (url)
- `items[].item.album.images`: Images
- `items[].item.album.images[].url`: Image URL (image)
- `items[].item.album.images[].height`: Height (number)
- `items[].item.album.images[].width`: Width (number)
- `items[].item.album.external_urls`: Links
- `items[].item.album.external_urls.spotify`: Spotify URL (url)
- `items[].item.show`: Show
- `items[].item.show.id`: Show ID
- `items[].item.show.name`: Show Name
- `items[].item.show.uri`: Show URI
- `items[].item.show.description`: Description
- `items[].item.show.media_type`: Media Type
- `items[].item.show.total_episodes`: Total Episodes (number)
- `items[].item.show.explicit`: Explicit (boolean)
- `items[].item.show.images`: Images
- `items[].item.show.images[].url`: Image URL (image)
- `items[].item.show.images[].height`: Height (number)
- `items[].item.show.images[].width`: Width (number)
- `items[].item.show.external_urls`: Links
- `items[].item.show.external_urls.spotify`: Spotify URL (url)
- `items[].item.external_urls`: Links
- `items[].item.external_urls.spotify`: Spotify URL (url)

### `get_saved_tracks`

**Get Saved Tracks.** Lists the tracks in the current user's Liked Songs, newest first. For saved albums, shows or episodes use Get Saved Items instead. By default returns one page (limit/offset); enable All to page through every saved track (up to 5,000) in one call. Read-only and repeatable. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `offset` | number | no |  | Offset. How many items to skip, starting from 0. |
| `limit` | number | no | `20` | Limit. How many to return, from 1 to 50. |
| `all` | boolean | no | `false` | Fetch All Pages. Gets every page, up to 5,000 items. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `total`: Total (number)
- `limit`: Limit (number)
- `offset`: Offset (number)
- `next`: Next Page URL (url)
- `has_more`: More Items Not Fetched (boolean)
- `items`: Saved Tracks
- `items[].added_at`: Added At (datetime)
- `items[].track`: Track
- `items[].track.id`: Track ID
- `items[].track.name`: Track Name
- `items[].track.uri`: Track URI
- `items[].track.type`: Type
- `items[].track.duration_ms`: Duration (ms) (number)
- `items[].track.explicit`: Explicit (boolean)
- `items[].track.track_number`: Track Number (number)
- `items[].track.disc_number`: Disc Number (number)
- `items[].track.is_local`: Is Local File (boolean)
- `items[].track.is_playable`: Is Playable (boolean)
- `items[].track.artists`: Artists
- `items[].track.artists[].id`: Artist ID
- `items[].track.artists[].name`: Artist Name
- `items[].track.artists[].uri`: Artist URI
- `items[].track.artists[].external_urls`: Links
- `items[].track.artists[].external_urls.spotify`: Spotify URL (url)
- `items[].track.external_urls`: Links
- `items[].track.external_urls.spotify`: Spotify URL (url)
- `items[].track.album`: Album
- `items[].track.album.id`: Album ID
- `items[].track.album.name`: Album Name
- `items[].track.album.uri`: Album URI
- `items[].track.album.album_type`: Album Type
- `items[].track.album.total_tracks`: Total Tracks (number)
- `items[].track.album.release_date`: Release Date
- `items[].track.album.release_date_precision`: Release Date Precision
- `items[].track.album.artists`: Artists
- `items[].track.album.artists[].id`: Artist ID
- `items[].track.album.artists[].name`: Artist Name
- `items[].track.album.artists[].uri`: Artist URI
- `items[].track.album.artists[].external_urls`: Links
- `items[].track.album.artists[].external_urls.spotify`: Spotify URL (url)
- `items[].track.album.images`: Images
- `items[].track.album.images[].url`: Image URL (image)
- `items[].track.album.images[].height`: Height (number)
- `items[].track.album.images[].width`: Width (number)
- `items[].track.album.external_urls`: Links
- `items[].track.album.external_urls.spotify`: Spotify URL (url)

### `create_playlist`

**Create Playlist.** Creates a new empty playlist owned by the current user with the given name and optional description. Set Public to true for a public playlist; when an agent leaves it unset or false the playlist is private. Collaborative needs Public false. Use it to set up a playlist before adding items. Not idempotent: each call creates a separate playlist even with identical input. Spotify's own reads may still report public: true for a playlist that was set private, so do not use a follow-up read to confirm visibility. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | yes |  | Name. |
| `description` | string | no |  | Description. Shown under the playlist name. |
| `public` | boolean | no |  | Public. On shows it on your profile, off keeps it private. |
| `collaborative` | boolean | no |  | Collaborative. Lets others edit it; needs Public off. |

Output fields:

- `id`: Playlist ID
- `name`: Playlist Name
- `uri`: Playlist URI
- `description`: Description
- `public`: Public (boolean)
- `collaborative`: Collaborative (boolean)
- `snapshot_id`: Snapshot ID
- `owner`: Owner
- `owner.id`: User ID
- `owner.display_name`: Display Name
- `owner.uri`: User URI
- `owner.external_urls`: Links
- `owner.external_urls.spotify`: Spotify URL (url)
- `followers`: Followers
- `followers.total`: Follower Count (number)
- `items`: Items Summary
- `items.total`: Total Items (number)
- `images`: Images
- `images[].url`: Image URL (image)
- `images[].height`: Height (number)
- `images[].width`: Width (number)
- `external_urls`: Links
- `external_urls.spotify`: Spotify URL (url)

### `update_playlist`

**Update Playlist.** Updates a playlist's metadata (name, description, public, collaborative) for the playlist identified by its id; only the fields you provide are changed, and an empty description clears it. Idempotent: applying the same values repeatedly leaves the playlist in the same state. Spotify's own reads may still report public: true for a playlist that was set private, so do not use a follow-up read to confirm visibility. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `playlist_id` | string | yes |  | Playlist. Pick a playlist, or enter its ID, URI or open.spotify.com link. A value the product loads from the provider, such as an id; write the value itself. |
| `name` | string | no |  | Name. |
| `description` | string | no |  | Description. New description for the playlist. |
| `change_sharing` | boolean | no | `false` | Change Sharing. Turn on to set Public and Collaborative. |
| `public` | boolean | no |  | Public. On shows it on your profile, off makes it private. |
| `collaborative` | boolean | no |  | Collaborative. Lets others edit it; needs Public off. |

Output fields:

- `playlist_id`: Playlist ID
- `updated`: Updated Fields

### `update_playlist_details`

**Update Playlist Details.** Changes a playlist's name, description, public or collaborative setting. Only the fields you pass are changed (an empty description clears it); leave public and collaborative out to keep their current values (pass 'yes' or 'no' to change them). A collaborative playlist must be private. Get the playlist id from Get Playlists. Idempotent: the same values leave the playlist in the same state. Spotify's own reads may still report public: true for a playlist that was set private, so do not use a follow-up read to confirm visibility. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `playlist_id` | string | yes |  | Playlist ID. Playlist ID, spotify:playlist: URI or open.spotify.com link. |
| `name` | string | no |  | Name. New playlist name. Omit to keep the current name. |
| `description` | string | no |  | Description. New description. Omit to keep it; an empty string clears it. |
| `public` | string | no |  | Public. 'yes' makes it public, 'no' private. Omit to keep the current setting. One of `"yes"`, `"no"`. |
| `collaborative` | string | no |  | Collaborative. 'yes' lets others edit (playlist must be private). Omit to keep it. One of `"yes"`, `"no"`. |

Output fields:

- `playlist_id`: Playlist ID
- `updated`: Updated Fields

### `add_playlist_items`

**Add Items to Playlist.** Adds tracks or episodes (Spotify URIs or open.spotify.com links) to a playlist, optionally at a 0-based position. Lists over 100 items are sent in batches of 100. Use it to append items; to overwrite the whole playlist use Replace Playlist Items. Not idempotent: repeating the call adds the items again, creating duplicates. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `playlist_id` | string | yes |  | Playlist. Pick a playlist, or enter its ID, URI or open.spotify.com link. A value the product loads from the provider, such as an id; write the value itself. |
| `items` | array | yes |  | Items. Track or episode URIs or links. |
| `position` | number | no |  | Position. Where to insert, counting from 0; empty adds to the end. |

Output fields:

- `playlist_id`: Playlist ID
- `snapshot_id`: Snapshot ID
- `added`: Items Added (number)

### `remove_playlist_items`

**Remove Items from Playlist.** Removes every occurrence of the given tracks or episodes (Spotify URIs or open.spotify.com links) from a playlist. Lists over 100 items are sent in batches of 100. Pass the playlist's snapshot id to remove only from that version. Idempotent in effect: removing items already absent leaves the same playlist contents. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `playlist_id` | string | yes |  | Playlist. Pick a playlist, or enter its ID, URI or open.spotify.com link. A value the product loads from the provider, such as an id; write the value itself. |
| `items` | array | yes |  | Items. Track or episode URIs or links; every copy is removed. |
| `snapshot_id` | string | no |  | Snapshot ID. Playlist version from an earlier step; empty uses the latest. |

Output fields:

- `playlist_id`: Playlist ID
- `snapshot_id`: Snapshot ID
- `removed`: Items Sent for Removal (number)

### `reorder_playlist`

**Reorder Playlist.** Moves a block of items within a playlist: takes Amount items (default 1) starting at the 0-based From Position and inserts them before the 0-based To Position. Use it to rearrange playlist order. Not idempotent: positions shift after each move, so repeating the call reorders items differently. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `playlist_id` | string | yes |  | Playlist. Pick a playlist, or enter its ID, URI or open.spotify.com link. A value the product loads from the provider, such as an id; write the value itself. |
| `from_position` | number | yes |  | Move From. Position of the first item, from 0. |
| `to_position` | number | yes |  | Move To. Insert before this position; use the item count for the end. |
| `amount` | number | no |  | Number of Items. How many items to move; empty moves 1. |
| `snapshot_id` | string | no |  | Snapshot ID. Playlist version from an earlier step; empty uses the latest. |

Output fields:

- `playlist_id`: Playlist ID
- `snapshot_id`: Snapshot ID

### `replace_playlist_items`

**Replace Playlist Items.** Overwrites the whole contents of a playlist with the given track/episode URIs (the old items are removed), or empties it when clear_all is true and no items are given. The first 100 items replace the playlist, the rest are appended in batches of 100. To add without removing, use Add items to playlist. Idempotent when it completes: the same list always gives the same playlist. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `playlist_id` | string | yes |  | Playlist. Pick a playlist, or enter its ID, URI or open.spotify.com link. A value the product loads from the provider, such as an id; write the value itself. |
| `items` | array | no |  | Items. Track or episode URIs or links, in the order to keep. |
| `clear_all` | boolean | no |  | Empty Playlist. Turn on with Items empty to remove every item. |

Output fields:

- `playlist_id`: Playlist ID
- `snapshot_id`: Snapshot ID
- `replaced`: Items In First Write (number)
- `appended`: Items Appended (number)

### `get_playlist_cover_image`

**Get Playlist Cover Image.** Returns the cover image URLs (with sizes) of one playlist, given its ID, spotify:playlist: URI or open.spotify.com link. The URLs expire after a while, so download them soon. Read-only and repeatable. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `playlist_id` | string | yes |  | Playlist. Pick a playlist, or enter its ID, URI or open.spotify.com link. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `images`: Images
- `images[].url`: Image URL (image)
- `images[].height`: Height (number)
- `images[].width`: Width (number)

### `add_library_items`

**Add Items to Library.** Saves tracks, albums, episodes, shows or audiobooks to the connected Spotify library, and follows users or playlists, by their Spotify URIs or open.spotify.com links (sent in batches of 40). Artist URIs are rejected because the library endpoints do not accept them. Use to bookmark or follow content for the authenticated account. Idempotent: re-adding an already-saved item leaves the library unchanged. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `items` | array | yes |  | Items. Spotify URIs or open.spotify.com links, one per item. |

Output fields:

- `uris`: URIs
- `count`: Items Sent (number)

### `remove_library_items`

**Remove Items from Library.** Removes tracks, albums, episodes, shows or audiobooks from the connected Spotify library, and unfollows users or playlists, by their Spotify URIs or open.spotify.com links (sent in batches of 40). Artist URIs are rejected because the library endpoints do not accept them. Use to unsave or unfollow content. Idempotent: removing an item that is not saved leaves the library unchanged. Needs authentication.

Kind: destructive, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `items` | array | yes |  | Items. Spotify URIs or open.spotify.com links, one per item. |

Output fields:

- `uris`: URIs
- `count`: Items Sent (number)

### `check_library_items`

**Check Library Items.** Checks, for each Spotify URI or open.spotify.com link, whether it is saved in (or followed by) the connected library; returns one {uri, saved} result per input. Use it before adding or removing to avoid unnecessary writes. Read-only and repeatable. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `items` | array | yes |  | Items. Spotify URIs or open.spotify.com links, one per item. |

Output fields:

- `results`: Results
- `results[].uri`: URI
- `results[].saved`: Saved (boolean)

### `get_saved_items`

**Get Saved Items.** Lists the albums, shows or episodes saved in the current user's library, newest first. For saved tracks (Liked Songs) use Get Saved Tracks. By default returns one page (limit/offset); enable All to page through everything (up to 5,000). Read-only and repeatable. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | string | yes | `"albums"` | Item Type. One of `"albums"`, `"shows"`, `"episodes"`. |
| `offset` | number | no |  | Offset. How many items to skip, starting from 0. |
| `limit` | number | no | `20` | Limit. How many to return, from 1 to 50. |
| `all` | boolean | no | `false` | Fetch All Pages. Gets every page, up to 5,000 items. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `total`: Total (number)
- `limit`: Limit (number)
- `offset`: Offset (number)
- `next`: Next Page URL (url)
- `has_more`: More Items Not Fetched (boolean)
- `items`: Saved Items
- `items[].added_at`: Added At (datetime)
- `items[].album`: Album
- `items[].album.id`: Album ID
- `items[].album.name`: Album Name
- `items[].album.uri`: Album URI
- `items[].album.album_type`: Album Type
- `items[].album.total_tracks`: Total Tracks (number)
- `items[].album.release_date`: Release Date
- `items[].album.release_date_precision`: Release Date Precision
- `items[].album.artists`: Artists
- `items[].album.artists[].id`: Artist ID
- `items[].album.artists[].name`: Artist Name
- `items[].album.artists[].uri`: Artist URI
- `items[].album.artists[].external_urls`: Links
- `items[].album.artists[].external_urls.spotify`: Spotify URL (url)
- `items[].album.images`: Images
- `items[].album.images[].url`: Image URL (image)
- `items[].album.images[].height`: Height (number)
- `items[].album.images[].width`: Width (number)
- `items[].album.external_urls`: Links
- `items[].album.external_urls.spotify`: Spotify URL (url)
- `items[].show`: Show
- `items[].show.id`: Show ID
- `items[].show.name`: Show Name
- `items[].show.uri`: Show URI
- `items[].show.description`: Description
- `items[].show.media_type`: Media Type
- `items[].show.total_episodes`: Total Episodes (number)
- `items[].show.explicit`: Explicit (boolean)
- `items[].show.images`: Images
- `items[].show.images[].url`: Image URL (image)
- `items[].show.images[].height`: Height (number)
- `items[].show.images[].width`: Width (number)
- `items[].show.external_urls`: Links
- `items[].show.external_urls.spotify`: Spotify URL (url)
- `items[].episode`: Episode
- `items[].episode.id`: Episode ID
- `items[].episode.name`: Episode Name
- `items[].episode.uri`: Episode URI
- `items[].episode.type`: Type
- `items[].episode.description`: Description
- `items[].episode.duration_ms`: Duration (ms) (number)
- `items[].episode.release_date`: Release Date
- `items[].episode.explicit`: Explicit (boolean)
- `items[].episode.language`: Language
- `items[].episode.resume_point`: Resume Point
- `items[].episode.resume_point.fully_played`: Fully Played (boolean)
- `items[].episode.resume_point.resume_position_ms`: Resume Position (ms) (number)
- `items[].episode.images`: Images
- `items[].episode.images[].url`: Image URL (image)
- `items[].episode.images[].height`: Height (number)
- `items[].episode.images[].width`: Width (number)
- `items[].episode.external_urls`: Links
- `items[].episode.external_urls.spotify`: Spotify URL (url)

### `get_followed_artists`

**Get Followed Artists.** Lists the artists the current user follows. Returns one page (limit up to 50) plus next_after, the cursor to pass as After for the next page; enable All to page through every followed artist (up to 5,000). Read-only and repeatable. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `20` | Limit. How many to return, from 1 to 50. |
| `after` | string | no |  | Next Page Cursor. The next_after value from an earlier run; empty starts at the top. |
| `all` | boolean | no | `false` | Fetch All Pages. Gets every page, up to 5,000 items. |

Output fields:

- `total`: Total (number)
- `next_after`: Next Page Cursor
- `has_more`: More Items Not Fetched (boolean)
- `items`: Artists
- `items[].id`: Artist ID
- `items[].name`: Artist Name
- `items[].uri`: Artist URI
- `items[].external_urls`: Links
- `items[].external_urls.spotify`: Spotify URL (url)
- `items[].images`: Images
- `items[].images[].url`: Image URL (image)
- `items[].images[].height`: Height (number)
- `items[].images[].width`: Width (number)

### `get_current_user`

**Get Current User.** Returns the connected Spotify account's profile (user id, display name, account id, images). Email, country, subscription and follower count are not returned on this connection (it does not request the user-read-email and user-read-private scopes, and Spotify no longer returns followers). Use it to learn whose library and playlists the connection acts on. Read-only and repeatable. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `id`: User ID
- `display_name`: Display Name
- `uri`: User URI
- `external_urls`: Links
- `external_urls.spotify`: Spotify URL (url)
- `account_id`: Account ID
- `images`: Images
- `images[].url`: Image URL (image)
- `images[].height`: Height (number)
- `images[].width`: Width (number)

### `get_track`

**Get Track.** Fetches one Spotify track (name, artists, album, duration, explicit flag, links) by its ID, spotify:track: URI or open.spotify.com link. Use it after Search or when a flow already has a track reference. Read-only and repeatable. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Track ID. The track ID, spotify:track: URI or open.spotify.com link. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `id`: Track ID
- `name`: Track Name
- `uri`: Track URI
- `type`: Type
- `duration_ms`: Duration (ms) (number)
- `explicit`: Explicit (boolean)
- `track_number`: Track Number (number)
- `disc_number`: Disc Number (number)
- `is_local`: Is Local File (boolean)
- `is_playable`: Is Playable (boolean)
- `artists`: Artists
- `artists[].id`: Artist ID
- `artists[].name`: Artist Name
- `artists[].uri`: Artist URI
- `artists[].external_urls`: Links
- `artists[].external_urls.spotify`: Spotify URL (url)
- `external_urls`: Links
- `external_urls.spotify`: Spotify URL (url)
- `album`: Album
- `album.id`: Album ID
- `album.name`: Album Name
- `album.uri`: Album URI
- `album.album_type`: Album Type
- `album.total_tracks`: Total Tracks (number)
- `album.release_date`: Release Date
- `album.release_date_precision`: Release Date Precision
- `album.artists`: Artists
- `album.artists[].id`: Artist ID
- `album.artists[].name`: Artist Name
- `album.artists[].uri`: Artist URI
- `album.artists[].external_urls`: Links
- `album.artists[].external_urls.spotify`: Spotify URL (url)
- `album.images`: Images
- `album.images[].url`: Image URL (image)
- `album.images[].height`: Height (number)
- `album.images[].width`: Width (number)
- `album.external_urls`: Links
- `album.external_urls.spotify`: Spotify URL (url)

### `get_album`

**Get Album.** Fetches one Spotify album (name, artists, release date, images, first page of tracks) by its ID, spotify:album: URI or open.spotify.com link. For every track of a long album use Get Album Tracks. Read-only and repeatable. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Album ID. The album ID, spotify:album: URI or open.spotify.com link. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `id`: Album ID
- `name`: Album Name
- `uri`: Album URI
- `album_type`: Album Type
- `total_tracks`: Total Tracks (number)
- `release_date`: Release Date
- `release_date_precision`: Release Date Precision
- `artists`: Artists
- `artists[].id`: Artist ID
- `artists[].name`: Artist Name
- `artists[].uri`: Artist URI
- `artists[].external_urls`: Links
- `artists[].external_urls.spotify`: Spotify URL (url)
- `images`: Images
- `images[].url`: Image URL (image)
- `images[].height`: Height (number)
- `images[].width`: Width (number)
- `external_urls`: Links
- `external_urls.spotify`: Spotify URL (url)
- `tracks`: Tracks
- `tracks.total`: Total Tracks (number)
- `tracks.items`: Tracks
- `tracks.items[].id`: Track ID
- `tracks.items[].name`: Track Name
- `tracks.items[].uri`: Track URI
- `tracks.items[].type`: Type
- `tracks.items[].duration_ms`: Duration (ms) (number)
- `tracks.items[].explicit`: Explicit (boolean)
- `tracks.items[].track_number`: Track Number (number)
- `tracks.items[].disc_number`: Disc Number (number)
- `tracks.items[].is_local`: Is Local File (boolean)
- `tracks.items[].is_playable`: Is Playable (boolean)
- `tracks.items[].artists`: Artists
- `tracks.items[].artists[].id`: Artist ID
- `tracks.items[].artists[].name`: Artist Name
- `tracks.items[].artists[].uri`: Artist URI
- `tracks.items[].artists[].external_urls`: Links
- `tracks.items[].artists[].external_urls.spotify`: Spotify URL (url)
- `tracks.items[].external_urls`: Links
- `tracks.items[].external_urls.spotify`: Spotify URL (url)

### `get_album_tracks`

**Get Album Tracks.** Lists the tracks of one album, given its ID, spotify:album: URI or open.spotify.com link. By default returns one page (limit up to 50, offset); enable All to page through every track. Read-only and repeatable. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Album ID. The album ID, spotify:album: URI or open.spotify.com link. |
| `offset` | number | no |  | Offset. How many items to skip, starting from 0. |
| `limit` | number | no | `20` | Limit. How many to return, from 1 to 50. |
| `all` | boolean | no | `false` | Fetch All Pages. Gets every page, up to 5,000 items. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `total`: Total (number)
- `limit`: Limit (number)
- `offset`: Offset (number)
- `next`: Next Page URL (url)
- `has_more`: More Items Not Fetched (boolean)
- `items`: Tracks
- `items[].id`: Track ID
- `items[].name`: Track Name
- `items[].uri`: Track URI
- `items[].type`: Type
- `items[].duration_ms`: Duration (ms) (number)
- `items[].explicit`: Explicit (boolean)
- `items[].track_number`: Track Number (number)
- `items[].disc_number`: Disc Number (number)
- `items[].is_local`: Is Local File (boolean)
- `items[].is_playable`: Is Playable (boolean)
- `items[].artists`: Artists
- `items[].artists[].id`: Artist ID
- `items[].artists[].name`: Artist Name
- `items[].artists[].uri`: Artist URI
- `items[].artists[].external_urls`: Links
- `items[].artists[].external_urls.spotify`: Spotify URL (url)
- `items[].external_urls`: Links
- `items[].external_urls.spotify`: Spotify URL (url)

### `get_artist`

**Get Artist.** Fetches one Spotify artist (name, genres, images, link) by its ID, spotify:artist: URI or open.spotify.com link. For their releases use Get Artist Albums. Read-only and repeatable. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Artist ID. The artist ID, spotify:artist: URI or open.spotify.com link. |

Output fields:

- `id`: Artist ID
- `name`: Artist Name
- `uri`: Artist URI
- `external_urls`: Links
- `external_urls.spotify`: Spotify URL (url)
- `images`: Images
- `images[].url`: Image URL (image)
- `images[].height`: Height (number)
- `images[].width`: Width (number)

### `get_artist_albums`

**Get Artist Albums.** Lists the releases of one artist (ID, spotify:artist: URI or open.spotify.com link), optionally only some album types (album, single, appears_on, compilation). By default returns one page (limit up to 10, Spotify's maximum for this endpoint, plus offset); enable All to page through up to 1,000 releases. Read-only and repeatable. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Artist ID. The artist ID, spotify:artist: URI or open.spotify.com link. |
| `include_groups` | array | no |  | Album Types. Empty returns every type. One of `"album"`, `"single"`, `"appears_on"`, `"compilation"`. |
| `offset` | number | no |  | Offset. How many items to skip, starting from 0. |
| `limit` | number | no | `5` | Limit. How many to return, from 1 to 10. |
| `all` | boolean | no | `false` | Fetch All Pages. Gets every page, up to 1,000 items. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `total`: Total (number)
- `limit`: Limit (number)
- `offset`: Offset (number)
- `next`: Next Page URL (url)
- `has_more`: More Items Not Fetched (boolean)
- `items`: Albums
- `items[].id`: Album ID
- `items[].name`: Album Name
- `items[].uri`: Album URI
- `items[].album_type`: Album Type
- `items[].total_tracks`: Total Tracks (number)
- `items[].release_date`: Release Date
- `items[].release_date_precision`: Release Date Precision
- `items[].artists`: Artists
- `items[].artists[].id`: Artist ID
- `items[].artists[].name`: Artist Name
- `items[].artists[].uri`: Artist URI
- `items[].artists[].external_urls`: Links
- `items[].artists[].external_urls.spotify`: Spotify URL (url)
- `items[].images`: Images
- `items[].images[].url`: Image URL (image)
- `items[].images[].height`: Height (number)
- `items[].images[].width`: Width (number)
- `items[].external_urls`: Links
- `items[].external_urls.spotify`: Spotify URL (url)

### `get_show`

**Get Show.** Fetches one Spotify podcast show (name, description, episode count, images) by its ID, spotify:show: URI or open.spotify.com link. For its episodes use Get Show Episodes. Read-only and repeatable. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Show ID. The show ID, spotify:show: URI or open.spotify.com link. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `id`: Show ID
- `name`: Show Name
- `uri`: Show URI
- `description`: Description
- `media_type`: Media Type
- `total_episodes`: Total Episodes (number)
- `explicit`: Explicit (boolean)
- `images`: Images
- `images[].url`: Image URL (image)
- `images[].height`: Height (number)
- `images[].width`: Width (number)
- `external_urls`: Links
- `external_urls.spotify`: Spotify URL (url)

### `get_show_episodes`

**Get Show Episodes.** Lists the episodes of one podcast show (ID, spotify:show: URI or open.spotify.com link), newest first. By default returns one page (limit up to 50, offset); enable All to page through every episode (up to 5,000). Read-only and repeatable. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Show ID. The show ID, spotify:show: URI or open.spotify.com link. |
| `offset` | number | no |  | Offset. How many items to skip, starting from 0. |
| `limit` | number | no | `20` | Limit. How many to return, from 1 to 50. |
| `all` | boolean | no | `false` | Fetch All Pages. Gets every page, up to 5,000 items. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `total`: Total (number)
- `limit`: Limit (number)
- `offset`: Offset (number)
- `next`: Next Page URL (url)
- `has_more`: More Items Not Fetched (boolean)
- `items`: Episodes
- `items[].id`: Episode ID
- `items[].name`: Episode Name
- `items[].uri`: Episode URI
- `items[].type`: Type
- `items[].description`: Description
- `items[].duration_ms`: Duration (ms) (number)
- `items[].release_date`: Release Date
- `items[].explicit`: Explicit (boolean)
- `items[].language`: Language
- `items[].resume_point`: Resume Point
- `items[].resume_point.fully_played`: Fully Played (boolean)
- `items[].resume_point.resume_position_ms`: Resume Position (ms) (number)
- `items[].images`: Images
- `items[].images[].url`: Image URL (image)
- `items[].images[].height`: Height (number)
- `items[].images[].width`: Width (number)
- `items[].external_urls`: Links
- `items[].external_urls.spotify`: Spotify URL (url)

### `get_episode`

**Get Episode.** Fetches one Spotify podcast episode (name, description, duration, release date, show) by its ID, spotify:episode: URI or open.spotify.com link. Read-only and repeatable. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Episode ID. The episode ID, spotify:episode: URI or open.spotify.com link. |
| `market` | string | no |  | Market. Two-letter country code; empty uses your account country. |

Output fields:

- `id`: Episode ID
- `name`: Episode Name
- `uri`: Episode URI
- `type`: Type
- `description`: Description
- `duration_ms`: Duration (ms) (number)
- `release_date`: Release Date
- `explicit`: Explicit (boolean)
- `language`: Language
- `resume_point`: Resume Point
- `resume_point.fully_played`: Fully Played (boolean)
- `resume_point.resume_position_ms`: Resume Position (ms) (number)
- `images`: Images
- `images[].url`: Image URL (image)
- `images[].height`: Height (number)
- `images[].width`: Width (number)
- `external_urls`: Links
- `external_urls.spotify`: Spotify URL (url)
- `show`: Show
- `show.id`: Show ID
- `show.name`: Show Name
- `show.uri`: Show URI
- `show.description`: Description
- `show.media_type`: Media Type
- `show.total_episodes`: Total Episodes (number)
- `show.explicit`: Explicit (boolean)
- `show.images`: Images
- `show.images[].url`: Image URL (image)
- `show.images[].height`: Height (number)
- `show.images[].width`: Width (number)
- `show.external_urls`: Links
- `show.external_urls.spotify`: Spotify URL (url)

### `get_devices`

**Get Devices.** Lists the Spotify Connect devices the user has open (id, name, type, active flag, volume). Use it to find a device id for Play / Resume, Transfer Playback and the other player actions. A device only appears while Spotify is open on it. Read-only and repeatable. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `devices`: Devices
- `devices[].id`: Device ID
- `devices[].name`: Device Name
- `devices[].type`: Device Type
- `devices[].is_active`: Is Active (boolean)
- `devices[].is_private_session`: Private Session (boolean)
- `devices[].is_restricted`: Restricted (boolean)
- `devices[].volume_percent`: Volume (%) (number)
- `devices[].supports_volume`: Supports Volume (boolean)

### `get_queue`

**Get Queue.** Returns the item that is playing now and the upcoming items in the user's playback queue. Use it to see what will play next; use Add to Queue to append. Read-only and repeatable. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `currently_playing`: Currently Playing
- `currently_playing.id`: ID
- `currently_playing.name`: Name
- `currently_playing.uri`: URI
- `currently_playing.type`: Type
- `currently_playing.duration_ms`: Duration (ms) (number)
- `currently_playing.explicit`: Explicit (boolean)
- `currently_playing.is_local`: Is Local File (boolean)
- `currently_playing.is_playable`: Is Playable (boolean)
- `currently_playing.artists`: Artists
- `currently_playing.artists[].id`: Artist ID
- `currently_playing.artists[].name`: Artist Name
- `currently_playing.artists[].uri`: Artist URI
- `currently_playing.artists[].external_urls`: Links
- `currently_playing.artists[].external_urls.spotify`: Spotify URL (url)
- `currently_playing.album`: Album
- `currently_playing.album.id`: Album ID
- `currently_playing.album.name`: Album Name
- `currently_playing.album.uri`: Album URI
- `currently_playing.album.album_type`: Album Type
- `currently_playing.album.total_tracks`: Total Tracks (number)
- `currently_playing.album.release_date`: Release Date
- `currently_playing.album.release_date_precision`: Release Date Precision
- `currently_playing.album.artists`: Artists
- `currently_playing.album.artists[].id`: Artist ID
- `currently_playing.album.artists[].name`: Artist Name
- `currently_playing.album.artists[].uri`: Artist URI
- `currently_playing.album.artists[].external_urls`: Links
- `currently_playing.album.artists[].external_urls.spotify`: Spotify URL (url)
- `currently_playing.album.images`: Images
- `currently_playing.album.images[].url`: Image URL (image)
- `currently_playing.album.images[].height`: Height (number)
- `currently_playing.album.images[].width`: Width (number)
- `currently_playing.album.external_urls`: Links
- `currently_playing.album.external_urls.spotify`: Spotify URL (url)
- `currently_playing.show`: Show
- `currently_playing.show.id`: Show ID
- `currently_playing.show.name`: Show Name
- `currently_playing.show.uri`: Show URI
- `currently_playing.show.description`: Description
- `currently_playing.show.media_type`: Media Type
- `currently_playing.show.total_episodes`: Total Episodes (number)
- `currently_playing.show.explicit`: Explicit (boolean)
- `currently_playing.show.images`: Images
- `currently_playing.show.images[].url`: Image URL (image)
- `currently_playing.show.images[].height`: Height (number)
- `currently_playing.show.images[].width`: Width (number)
- `currently_playing.show.external_urls`: Links
- `currently_playing.show.external_urls.spotify`: Spotify URL (url)
- `currently_playing.external_urls`: Links
- `currently_playing.external_urls.spotify`: Spotify URL (url)
- `queue`: Queue
- `queue[].id`: ID
- `queue[].name`: Name
- `queue[].uri`: URI
- `queue[].type`: Type
- `queue[].duration_ms`: Duration (ms) (number)
- `queue[].explicit`: Explicit (boolean)
- `queue[].is_local`: Is Local File (boolean)
- `queue[].is_playable`: Is Playable (boolean)
- `queue[].artists`: Artists
- `queue[].artists[].id`: Artist ID
- `queue[].artists[].name`: Artist Name
- `queue[].artists[].uri`: Artist URI
- `queue[].artists[].external_urls`: Links
- `queue[].artists[].external_urls.spotify`: Spotify URL (url)
- `queue[].album`: Album
- `queue[].album.id`: Album ID
- `queue[].album.name`: Album Name
- `queue[].album.uri`: Album URI
- `queue[].album.album_type`: Album Type
- `queue[].album.total_tracks`: Total Tracks (number)
- `queue[].album.release_date`: Release Date
- `queue[].album.release_date_precision`: Release Date Precision
- `queue[].album.artists`: Artists
- `queue[].album.artists[].id`: Artist ID
- `queue[].album.artists[].name`: Artist Name
- `queue[].album.artists[].uri`: Artist URI
- `queue[].album.artists[].external_urls`: Links
- `queue[].album.artists[].external_urls.spotify`: Spotify URL (url)
- `queue[].album.images`: Images
- `queue[].album.images[].url`: Image URL (image)
- `queue[].album.images[].height`: Height (number)
- `queue[].album.images[].width`: Width (number)
- `queue[].album.external_urls`: Links
- `queue[].album.external_urls.spotify`: Spotify URL (url)
- `queue[].show`: Show
- `queue[].show.id`: Show ID
- `queue[].show.name`: Show Name
- `queue[].show.uri`: Show URI
- `queue[].show.description`: Description
- `queue[].show.media_type`: Media Type
- `queue[].show.total_episodes`: Total Episodes (number)
- `queue[].show.explicit`: Explicit (boolean)
- `queue[].show.images`: Images
- `queue[].show.images[].url`: Image URL (image)
- `queue[].show.images[].height`: Height (number)
- `queue[].show.images[].width`: Width (number)
- `queue[].show.external_urls`: Links
- `queue[].show.external_urls.spotify`: Spotify URL (url)
- `queue[].external_urls`: Links
- `queue[].external_urls.spotify`: Spotify URL (url)

### `get_recently_played`

**Get Recently Played Tracks.** Lists up to 50 tracks the user played most recently (podcast episodes are not included), each with played_at and the playing context. Optionally only plays after, or only plays before, a given date and time (not both). Read-only and repeatable. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no | `20` | Limit. How many to return, from 1 to 50. |
| `after` | ISO date-time string | no |  | Played After. Only plays after this moment, not combined with Played Before. |
| `before` | ISO date-time string | no |  | Played Before. Only plays before this moment. Cannot be used with Played After. |

Output fields:

- `next`: Next Page URL (url)
- `cursors`: Cursors
- `cursors.after`: After
- `cursors.before`: Before
- `items`: Plays
- `items[].played_at`: Played At (datetime)
- `items[].track`: Track
- `items[].track.id`: Track ID
- `items[].track.name`: Track Name
- `items[].track.uri`: Track URI
- `items[].track.type`: Type
- `items[].track.duration_ms`: Duration (ms) (number)
- `items[].track.explicit`: Explicit (boolean)
- `items[].track.track_number`: Track Number (number)
- `items[].track.disc_number`: Disc Number (number)
- `items[].track.is_local`: Is Local File (boolean)
- `items[].track.is_playable`: Is Playable (boolean)
- `items[].track.artists`: Artists
- `items[].track.artists[].id`: Artist ID
- `items[].track.artists[].name`: Artist Name
- `items[].track.artists[].uri`: Artist URI
- `items[].track.artists[].external_urls`: Links
- `items[].track.artists[].external_urls.spotify`: Spotify URL (url)
- `items[].track.external_urls`: Links
- `items[].track.external_urls.spotify`: Spotify URL (url)
- `items[].track.album`: Album
- `items[].track.album.id`: Album ID
- `items[].track.album.name`: Album Name
- `items[].track.album.uri`: Album URI
- `items[].track.album.album_type`: Album Type
- `items[].track.album.total_tracks`: Total Tracks (number)
- `items[].track.album.release_date`: Release Date
- `items[].track.album.release_date_precision`: Release Date Precision
- `items[].track.album.artists`: Artists
- `items[].track.album.artists[].id`: Artist ID
- `items[].track.album.artists[].name`: Artist Name
- `items[].track.album.artists[].uri`: Artist URI
- `items[].track.album.artists[].external_urls`: Links
- `items[].track.album.artists[].external_urls.spotify`: Spotify URL (url)
- `items[].track.album.images`: Images
- `items[].track.album.images[].url`: Image URL (image)
- `items[].track.album.images[].height`: Height (number)
- `items[].track.album.images[].width`: Width (number)
- `items[].track.album.external_urls`: Links
- `items[].track.album.external_urls.spotify`: Spotify URL (url)
- `items[].context`: Context
- `items[].context.type`: Context Type
- `items[].context.uri`: Context URI

### `add_to_queue`

**Add to Queue.** Adds one track or episode (Spotify URI or open.spotify.com link) to the end of the user's playback queue on the active or a given device. Needs Spotify Premium and an open Spotify app. Not idempotent: each call queues the item again. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `uri` | string | yes |  | Track or Episode. Track or episode URI or open.spotify.com link. |
| `device_id` | string | no |  | Device. Empty uses the active device, which needs Spotify open. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `device_id`: Device ID
- `uri`: URI

### `skip_to_next`

**Skip to Next.** Skips playback to the next item on the active or a given Spotify device. Needs Spotify Premium and an open Spotify app. Not idempotent: each call skips once more. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `device_id` | string | no |  | Device. Empty uses the active device, which needs Spotify open. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `device_id`: Device ID

### `skip_to_previous`

**Skip to Previous.** Skips playback to the previous item on the active or a given Spotify device. Needs Spotify Premium and an open Spotify app. Not idempotent: each call skips once more. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `device_id` | string | no |  | Device. Empty uses the active device, which needs Spotify open. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `device_id`: Device ID

### `seek`

**Seek to Position.** Moves playback of the current track or episode to the given position in milliseconds (past the end skips to the next item). Needs Spotify Premium and an active device. Not idempotent: repeating a position past the end can skip another item. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `position_ms` | number | yes |  | Position. Milliseconds into the item, e.g. 90000 for 1:30. |
| `device_id` | string | no |  | Device. Empty uses the active device, which needs Spotify open. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `device_id`: Device ID
- `position_ms`: Position (ms) (number)

### `set_repeat_mode`

**Set Repeat Mode.** Sets the repeat mode of the player: 'track' repeats the current item, 'context' repeats the album or playlist, 'off' disables repeat. Needs Spotify Premium and an active device. Idempotent: the same mode gives the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `state` | string | yes | `"context"` | Repeat Mode. One of `"track"`, `"context"`, `"off"`. |
| `device_id` | string | no |  | Device. Empty uses the active device, which needs Spotify open. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `device_id`: Device ID
- `state`: State

### `set_shuffle`

**Set Shuffle.** Turns shuffle 'on' or 'off' for the user's playback. Needs Spotify Premium and an active device. Idempotent: the same value gives the same state. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `state` | string | yes | `"on"` | Shuffle. One of `"on"`, `"off"`. |
| `device_id` | string | no |  | Device. Empty uses the active device, which needs Spotify open. A value the product loads from the provider, such as an id; write the value itself. |

Output fields:

- `success`: Success (boolean)
- `device_id`: Device ID
- `state`: State

### `transfer_playback`

**Transfer Playback.** Moves the user's playback to the given device (get ids from Get Devices). Pass play 'yes' to start playing there, 'no' to keep it paused, or omit it to keep the current play state. Needs Spotify Premium. Idempotent: transferring to the device that already plays changes nothing. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `device_id` | string | yes |  | Device. Device to move playback to, with Spotify open on it. A value the product loads from the provider, such as an id; write the value itself. |
| `play` | string | no |  | Start Playing. Yes starts playback there; otherwise the current state is kept. One of `"yes"`, `"no"`. |

Output fields:

- `success`: Success (boolean)
- `device_id`: Device ID
- `play`: Play Requested (boolean)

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

Output fields:

- `status`: Status Code (number)
- `headers`: Headers (an object whose keys vary)
- `body`: Body
- `response.status`: Error Status Code (number)
- `response.body`: Error Response Body
- `request.body`: Request Body
