# Foreplay

Competitive advertising data and creative insights platform. Search, filter, and analyze ads and brands with live and historical ad creatives, metadata, and competitive intelligence.

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-foreplay-co'
```

Categories: MARKETING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `SECRET_TEXT`: API Key

> Your Foreplay API key. In Foreplay open the Data API dashboard (https://app.foreplay.co/api-overview) and generate a key.

## Actions

### `getAdById`

**Get Ad by ID.** Fetch one Foreplay ad by its public ad library ID (the ad_id field of ads returned by other Foreplay steps, not the internal id) and return the raw ad object. Costs 1 credit. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `ad_id` | string | yes |  | Public Ad ID. The public ad library ID: the ad_id field of ads returned by other Foreplay steps (not the internal id field). |

Output fields:

- `id`: Foreplay Ad ID
- `ad_id`: Public Ad ID
- `name`: Name
- `brand_id`: Brand ID
- `description`: Ad Copy
- `headline`: Headline
- `cta_title`: CTA Text
- `link_url`: Landing Page (url)
- `display_format`: Display Format
- `publisher_platform`: Platforms
- `niches`: Niches
- `languages`: Languages
- `market_target`: Market Target
- `live`: Live (boolean)
- `started_running`: Started Running (epoch) (number)
- `thumbnail`: Thumbnail (url)
- `image`: Image (url)
- `video`: Video (url)
- `video_duration`: Video Duration (s) (number)
- `full_transcription`: Transcription
- `foreplay_url`: Open in Foreplay (url)

### `getAdsByPage`

**Get Ads by Page.** List the ads of one advertiser by numeric Facebook page ID, with optional filters and cursor pagination. Returns raw ad objects. Costs 1 credit per ad returned. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `page_id` | string | yes |  | Page ID. The numeric Facebook page ID, e.g. 123456789. |
| `start_date` | ISO date-time string | no |  | Start Date. Only ads from this date (inclusive). |
| `end_date` | ISO date-time string | no |  | End Date. Only ads up to this date (inclusive). |
| `live` | string | no |  | Live Status. Filter by whether the ad is running now. One of `"true"`, `"false"`. |
| `display_format` | array | no |  | Display Format. Filter by one or more display formats. One of `"video"`, `"image"`, `"carousel"`, `"dco"`, `"dpa"`, `"multi_images"`, `"multi_videos"`, `"multi_medias"`, `"event"`, `"text"`, `"page_like"`. |
| `publisher_platform` | array | no |  | Publisher Platform. Filter by one or more publisher platforms. One of `"facebook"`, `"instagram"`, `"audience_network"`, `"messenger"`, `"tiktok"`, `"youtube"`, `"linkedin"`, `"threads"`, `"whatsapp"`. |
| `niches` | array | no |  | Niches. Filter by one or more niches. One of `"accessories"`, `"app/software"`, `"beauty"`, `"business/professional"`, `"charity/nfp"`, `"education"`, `"entertainment"`, `"fashion"`, `"food/drink"`, `"health/wellness"`, `"home/garden"`, `"jewelry/watches"`, `"kids/baby"`, `"medical"`, `"other"`, `"parenting"`, `"pets"`, `"real estate"`, `"service business"`, `"food"`, `"health"`, `"home"`, `"technology"`, `"finance"`, `"sports"` and 2 more. |
| `market_target` | array | no |  | Market Target. Filter by market target. One of `"b2b"`, `"b2c"`. |
| `languages` | array | no |  | Languages. Filter by ad language. One of `"english"`, `"french"`, `"german"`, `"italian"`, `"dutch, flemish"`, `"spanish"`, `"portuguese"`, `"romanian"`, `"russian"`, `"chinese"`, `"japanese"`, `"korean"`, `"arabic"`, `"hindi"`. |
| `order` | string | no |  | Order. newest, oldest, longest_running, most_relevant. Default newest. One of `"newest"`, `"oldest"`, `"longest_running"`, `"most_relevant"`. |
| `cursor` | string | no |  | Cursor. Cursor from the previous response, for the next page. |
| `limit` | number | no | `10` | Limit. Ads per request (1 to 250). 1 credit per ad returned. |

Output fields:

- `id`: Foreplay Ad ID
- `ad_id`: Public Ad ID
- `name`: Name
- `brand_id`: Brand ID
- `description`: Ad Copy
- `headline`: Headline
- `cta_title`: CTA Text
- `link_url`: Landing Page (url)
- `display_format`: Display Format
- `publisher_platform`: Platforms
- `niches`: Niches
- `languages`: Languages
- `market_target`: Market Target
- `live`: Live (boolean)
- `started_running`: Started Running (epoch) (number)
- `thumbnail`: Thumbnail (url)
- `image`: Image (url)
- `video`: Video (url)
- `video_duration`: Video Duration (s) (number)
- `full_transcription`: Transcription
- `foreplay_url`: Open in Foreplay (url)

### `findBrands`

**Find Brands.** Search Foreplay brands by name and return raw brand objects with their IDs and Facebook page IDs. Costs 1 credit per call. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Brand Name. Brand name to search for, e.g. Nike. |
| `limit` | number | no | `10` | Limit. Number of brands to return (1 to 100). |

Output fields:

- `id`: Brand ID
- `name`: Name
- `category`: Category
- `niches`: Niches
- `url`: Website (url)
- `avatar`: Avatar (url)
- `ad_library_id`: Facebook Page ID
- `ads_count`: Ads Indexed (number)
- `active_ads_count`: Active Ads (number)

### `findAds`

**Find Ads.** Search the Foreplay ad library across all advertisers by free text and filters (dates, platform, format, niche, market, language, live status) with cursor pagination. Returns raw Foreplay ad objects. Costs 1 credit per ad returned. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search Query. Words in the ad name or copy. Leave empty to use filters only. |
| `start_date` | ISO date-time string | no |  | Start Date. Only ads from this date (inclusive). |
| `end_date` | ISO date-time string | no |  | End Date. Only ads up to this date (inclusive). |
| `live` | string | no |  | Live Status. Filter by whether the ad is running now. One of `"true"`, `"false"`. |
| `display_format` | array | no |  | Display Format. Filter by one or more display formats. One of `"video"`, `"image"`, `"carousel"`, `"dco"`, `"dpa"`, `"multi_images"`, `"multi_videos"`, `"multi_medias"`, `"event"`, `"text"`, `"page_like"`. |
| `publisher_platform` | array | no |  | Publisher Platform. Filter by one or more publisher platforms. One of `"facebook"`, `"instagram"`, `"audience_network"`, `"messenger"`, `"tiktok"`, `"youtube"`, `"linkedin"`, `"threads"`, `"whatsapp"`. |
| `niches` | array | no |  | Niches. Filter by one or more niches. One of `"accessories"`, `"app/software"`, `"beauty"`, `"business/professional"`, `"charity/nfp"`, `"education"`, `"entertainment"`, `"fashion"`, `"food/drink"`, `"health/wellness"`, `"home/garden"`, `"jewelry/watches"`, `"kids/baby"`, `"medical"`, `"other"`, `"parenting"`, `"pets"`, `"real estate"`, `"service business"`, `"food"`, `"health"`, `"home"`, `"technology"`, `"finance"`, `"sports"` and 2 more. |
| `market_target` | array | no |  | Market Target. Filter by market target. One of `"b2b"`, `"b2c"`. |
| `languages` | array | no |  | Languages. Filter by ad language. One of `"english"`, `"french"`, `"german"`, `"italian"`, `"dutch, flemish"`, `"spanish"`, `"portuguese"`, `"romanian"`, `"russian"`, `"chinese"`, `"japanese"`, `"korean"`, `"arabic"`, `"hindi"`. |
| `order` | string | no |  | Order. newest, oldest, longest_running, most_relevant. Default newest. One of `"newest"`, `"oldest"`, `"longest_running"`, `"most_relevant"`. |
| `cursor` | string | no |  | Cursor. Cursor from the previous response, for the next page. |
| `limit` | number | no | `10` | Limit. Ads per request (1 to 250). 1 credit per ad returned. |

Output fields:

- `id`: Foreplay Ad ID
- `ad_id`: Public Ad ID
- `name`: Name
- `brand_id`: Brand ID
- `description`: Ad Copy
- `headline`: Headline
- `cta_title`: CTA Text
- `link_url`: Landing Page (url)
- `display_format`: Display Format
- `publisher_platform`: Platforms
- `niches`: Niches
- `languages`: Languages
- `market_target`: Market Target
- `live`: Live (boolean)
- `started_running`: Started Running (epoch) (number)
- `thumbnail`: Thumbnail (url)
- `image`: Image (url)
- `video`: Video (url)
- `video_duration`: Video Duration (s) (number)
- `full_transcription`: Transcription
- `foreplay_url`: Open in Foreplay (url)

### `findBoards`

**Find Boards.** List the boards of the Foreplay account; with no limit it returns every board. Returns raw board objects (id, name, description). Costs 1 credit per call. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `offset` | number | no |  | Offset. Boards to skip (only used when Limit is set). |
| `limit` | number | no |  | Limit. Boards per request. Leave empty for all boards. |

Output fields:

- `id`: Board ID
- `name`: Name
- `description`: Description
- `created_at`: Created (epoch) (number)

### `search_ads`

**Search Ads.** Searches the whole Foreplay ad index (all advertisers) by free text in the ad name or copy, with optional filters: date range, live status, display format, platform, niche, market target, language, video length and running days. Costs 1 Foreplay credit per ad returned, so keep limit small (default 10, max 250). Returns one page; when hasMore is true call again with cursor set to nextCursor. To list ads of one known advertiser use List Page Ads or List Brand Ads instead. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | no |  | Search Text. Words in the ad name or copy. Empty = filters only. |
| `startDate` | string | no |  | Start Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `endDate` | string | no |  | End Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `live` | string | no |  | Live Status. true = running now, false = stopped; empty = both. One of `"true"`, `"false"`. |
| `displayFormats` | array | no |  | Display Formats. One of `"video"`, `"image"`, `"carousel"`, `"dco"`, `"dpa"`, `"multi_images"`, `"multi_videos"`, `"multi_medias"`, `"event"`, `"text"`, `"page_like"`. |
| `publisherPlatforms` | array | no |  | Publisher Platforms. One of `"facebook"`, `"instagram"`, `"audience_network"`, `"messenger"`, `"tiktok"`, `"youtube"`, `"linkedin"`, `"threads"`, `"whatsapp"`. |
| `niches` | array | no |  | Niches. One of `"accessories"`, `"app/software"`, `"beauty"`, `"business/professional"`, `"charity/nfp"`, `"education"`, `"entertainment"`, `"fashion"`, `"food/drink"`, `"health/wellness"`, `"home/garden"`, `"jewelry/watches"`, `"kids/baby"`, `"medical"`, `"other"`, `"parenting"`, `"pets"`, `"real estate"`, `"service business"`. |
| `marketTargets` | array | no |  | Market Targets. One of `"b2b"`, `"b2c"`. |
| `languages` | array | no |  | Languages. One of `"Afrikaans"`, `"Albanian"`, `"Arabic"`, `"Armenian"`, `"Azerbaijani"`, `"Bambara"`, `"Basque"`, `"Bengali"`, `"Bosnian"`, `"Bulgarian"`, `"Burmese"`, `"Catalan, Valencian"`, `"Central Khmer"`, `"Chichewa, Chewa, Nyanja"`, `"Corsican"`, `"Croatian"`, `"Czech"`, `"Danish"`, `"Dutch, Flemish"`, `"English"`, `"Estonian"`, `"Finnish"`, `"French"`, `"Galician"`, `"Georgian"` and 54 more. |
| `videoDurationMin` | number | no |  | Min Video Duration (seconds). |
| `videoDurationMax` | number | no |  | Max Video Duration (seconds). |
| `runningDurationMinDays` | number | no |  | Min Running Days. |
| `runningDurationMaxDays` | number | no |  | Max Running Days. |
| `order` | string | no |  | Order. newest, oldest, longest_running, most_relevant. Default newest. One of `"newest"`, `"oldest"`, `"longest_running"`, `"most_relevant"`. |
| `limit` | number | no |  | Limit. 1 to 250, default 10. 1 credit per ad returned. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous page. |

Output fields:

- `items`: Ads
- `items[].id`: Foreplay Ad ID
- `items[].adId`: Public Ad ID
- `items[].name`: Name
- `items[].brandId`: Brand ID
- `items[].description`: Ad Copy
- `items[].headline`: Headline
- `items[].ctaTitle`: CTA Text
- `items[].ctaType`: CTA Type
- `items[].linkUrl`: Landing Page (url)
- `items[].displayFormat`: Display Format
- `items[].type`: Type
- `items[].publisherPlatforms`: Platforms
- `items[].niches`: Niches
- `items[].languages`: Languages
- `items[].marketTarget`: Market Target
- `items[].productCategory`: Product Category
- `items[].categories`: Categories
- `items[].live`: Live (boolean)
- `items[].startedRunning`: Started Running (datetime)
- `items[].runningDuration`: Running Duration (an object whose keys vary)
- `items[].thumbnail`: Thumbnail (url)
- `items[].image`: Image (url)
- `items[].video`: Video (url)
- `items[].videoDuration`: Video Duration (s) (number)
- `items[].avatar`: Brand Avatar (url)
- `items[].fullTranscription`: Transcription
- `items[].cardCount`: Card Count (number)
- `items[].cards`: Carousel Cards
- `items[].cards[].title`: Title
- `items[].cards[].headline`: Headline
- `items[].cards[].description`: Description
- `items[].cards[].image`: Image (url)
- `items[].cards[].video`: Video (url)
- `items[].cards[].ctaText`: CTA Text
- `items[].emotionalDrivers`: Emotional Drivers (an object whose keys vary)
- `items[].persona`: Persona (an object whose keys vary)
- `items[].foreplayUrl`: Open in Foreplay (url)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `get_ad`

**Get Ad.** Returns the full details of one ad: copy, headline, CTA, landing page, media URLs, transcription, platforms, niches, live status and the Open in Foreplay link. Pass the public ad library ID: the adId field of any ad list item (not the id field, which is the Foreplay internal id and is not accepted here). Costs 1 credit. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `adId` | string | yes |  | Public Ad ID. The adId field of an ad from search results (not the internal id). |

Output fields:

- `id`: Foreplay Ad ID
- `adId`: Public Ad ID
- `name`: Name
- `brandId`: Brand ID
- `description`: Ad Copy
- `headline`: Headline
- `ctaTitle`: CTA Text
- `ctaType`: CTA Type
- `linkUrl`: Landing Page (url)
- `displayFormat`: Display Format
- `type`: Type
- `publisherPlatforms`: Platforms
- `niches`: Niches
- `languages`: Languages
- `marketTarget`: Market Target
- `productCategory`: Product Category
- `categories`: Categories
- `live`: Live (boolean)
- `startedRunning`: Started Running (datetime)
- `runningDuration`: Running Duration (an object whose keys vary)
- `thumbnail`: Thumbnail (url)
- `image`: Image (url)
- `video`: Video (url)
- `videoDuration`: Video Duration (s) (number)
- `avatar`: Brand Avatar (url)
- `fullTranscription`: Transcription
- `cardCount`: Card Count (number)
- `cards`: Carousel Cards
- `cards[].title`: Title
- `cards[].headline`: Headline
- `cards[].description`: Description
- `cards[].image`: Image (url)
- `cards[].video`: Video (url)
- `cards[].ctaText`: CTA Text
- `emotionalDrivers`: Emotional Drivers (an object whose keys vary)
- `persona`: Persona (an object whose keys vary)
- `foreplayUrl`: Open in Foreplay (url)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `list_ad_duplicates`

**List Ad Duplicates.** Returns every ad in the Foreplay index that uses the same image or video as the given ad (the same creative reused across placements or brands). Pass the public ad library ID: the adId field of any ad list item (not the id field; an internal id returns an empty list). The result includes the given ad itself. Costs 1 credit per ad returned and has no limit parameter, so use it only when creative reuse matters. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `adId` | string | yes |  | Public Ad ID. The adId field of an ad from search results (not the internal id). |

Output fields:

- `items`: Ads
- `items[].id`: Foreplay Ad ID
- `items[].adId`: Public Ad ID
- `items[].name`: Name
- `items[].brandId`: Brand ID
- `items[].description`: Ad Copy
- `items[].headline`: Headline
- `items[].ctaTitle`: CTA Text
- `items[].ctaType`: CTA Type
- `items[].linkUrl`: Landing Page (url)
- `items[].displayFormat`: Display Format
- `items[].type`: Type
- `items[].publisherPlatforms`: Platforms
- `items[].niches`: Niches
- `items[].languages`: Languages
- `items[].marketTarget`: Market Target
- `items[].productCategory`: Product Category
- `items[].categories`: Categories
- `items[].live`: Live (boolean)
- `items[].startedRunning`: Started Running (datetime)
- `items[].runningDuration`: Running Duration (an object whose keys vary)
- `items[].thumbnail`: Thumbnail (url)
- `items[].image`: Image (url)
- `items[].video`: Video (url)
- `items[].videoDuration`: Video Duration (s) (number)
- `items[].avatar`: Brand Avatar (url)
- `items[].fullTranscription`: Transcription
- `items[].cardCount`: Card Count (number)
- `items[].cards`: Carousel Cards
- `items[].cards[].title`: Title
- `items[].cards[].headline`: Headline
- `items[].cards[].description`: Description
- `items[].cards[].image`: Image (url)
- `items[].cards[].video`: Video (url)
- `items[].cards[].ctaText`: CTA Text
- `items[].emotionalDrivers`: Emotional Drivers (an object whose keys vary)
- `items[].persona`: Persona (an object whose keys vary)
- `items[].foreplayUrl`: Open in Foreplay (url)
- `count`: Returned (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `list_page_ads`

**List Page Ads.** Lists ads run by one advertiser, identified by its numeric Facebook page ID (the pageId field of a brand), with optional filters. Costs 1 credit per ad returned (default limit 10, max 250). If the result is empty because Foreplay has not indexed the page yet, call again with collectIfEmpty true: Foreplay then fetches from Meta and the call can take about 30 seconds. When hasMore is true call again with cursor set to nextCursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Facebook Page ID. Numeric page ID. |
| `startDate` | string | no |  | Start Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `endDate` | string | no |  | End Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `live` | string | no |  | Live Status. true = running now, false = stopped; empty = both. One of `"true"`, `"false"`. |
| `displayFormats` | array | no |  | Display Formats. One of `"video"`, `"image"`, `"carousel"`, `"dco"`, `"dpa"`, `"multi_images"`, `"multi_videos"`, `"multi_medias"`, `"event"`, `"text"`, `"page_like"`. |
| `publisherPlatforms` | array | no |  | Publisher Platforms. One of `"facebook"`, `"instagram"`, `"audience_network"`, `"messenger"`, `"tiktok"`, `"youtube"`, `"linkedin"`, `"threads"`, `"whatsapp"`. |
| `niches` | array | no |  | Niches. One of `"accessories"`, `"app/software"`, `"beauty"`, `"business/professional"`, `"charity/nfp"`, `"education"`, `"entertainment"`, `"fashion"`, `"food/drink"`, `"health/wellness"`, `"home/garden"`, `"jewelry/watches"`, `"kids/baby"`, `"medical"`, `"other"`, `"parenting"`, `"pets"`, `"real estate"`, `"service business"`. |
| `marketTargets` | array | no |  | Market Targets. One of `"b2b"`, `"b2c"`. |
| `languages` | array | no |  | Languages. One of `"Afrikaans"`, `"Albanian"`, `"Arabic"`, `"Armenian"`, `"Azerbaijani"`, `"Bambara"`, `"Basque"`, `"Bengali"`, `"Bosnian"`, `"Bulgarian"`, `"Burmese"`, `"Catalan, Valencian"`, `"Central Khmer"`, `"Chichewa, Chewa, Nyanja"`, `"Corsican"`, `"Croatian"`, `"Czech"`, `"Danish"`, `"Dutch, Flemish"`, `"English"`, `"Estonian"`, `"Finnish"`, `"French"`, `"Galician"`, `"Georgian"` and 54 more. |
| `videoDurationMin` | number | no |  | Min Video Duration (seconds). |
| `videoDurationMax` | number | no |  | Max Video Duration (seconds). |
| `runningDurationMinDays` | number | no |  | Min Running Days. |
| `runningDurationMaxDays` | number | no |  | Max Running Days. |
| `order` | string | no |  | Order. newest, oldest, longest_running, most_relevant. Default newest. One of `"newest"`, `"oldest"`, `"longest_running"`, `"most_relevant"`. |
| `collectIfEmpty` | boolean | no | `false` | Collect If Empty. Fetch from Meta when nothing is cached (waits up to ~30 s). |
| `limit` | number | no |  | Limit. 1 to 250, default 10. 1 credit per ad returned. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous page. |

Output fields:

- `items`: Ads
- `items[].id`: Foreplay Ad ID
- `items[].adId`: Public Ad ID
- `items[].name`: Name
- `items[].brandId`: Brand ID
- `items[].description`: Ad Copy
- `items[].headline`: Headline
- `items[].ctaTitle`: CTA Text
- `items[].ctaType`: CTA Type
- `items[].linkUrl`: Landing Page (url)
- `items[].displayFormat`: Display Format
- `items[].type`: Type
- `items[].publisherPlatforms`: Platforms
- `items[].niches`: Niches
- `items[].languages`: Languages
- `items[].marketTarget`: Market Target
- `items[].productCategory`: Product Category
- `items[].categories`: Categories
- `items[].live`: Live (boolean)
- `items[].startedRunning`: Started Running (datetime)
- `items[].runningDuration`: Running Duration (an object whose keys vary)
- `items[].thumbnail`: Thumbnail (url)
- `items[].image`: Image (url)
- `items[].video`: Video (url)
- `items[].videoDuration`: Video Duration (s) (number)
- `items[].avatar`: Brand Avatar (url)
- `items[].fullTranscription`: Transcription
- `items[].cardCount`: Card Count (number)
- `items[].cards`: Carousel Cards
- `items[].cards[].title`: Title
- `items[].cards[].headline`: Headline
- `items[].cards[].description`: Description
- `items[].cards[].image`: Image (url)
- `items[].cards[].video`: Video (url)
- `items[].cards[].ctaText`: CTA Text
- `items[].emotionalDrivers`: Emotional Drivers (an object whose keys vary)
- `items[].persona`: Persona (an object whose keys vary)
- `items[].foreplayUrl`: Open in Foreplay (url)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `list_brand_ads`

**List Brand Ads.** Lists ads of one or more brands by Foreplay brand ID (id field from Search Brands or Find Brands by Domain), with optional filters. Costs 1 credit per ad returned (default limit 10, max 250). If empty because the brand is not indexed yet, call again with collectIfEmpty true (waits up to ~30 s). When hasMore is true call again with cursor set to nextCursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `brandIds` | array | yes |  | Brand IDs. |
| `startDate` | string | no |  | Start Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `endDate` | string | no |  | End Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `live` | string | no |  | Live Status. true = running now, false = stopped; empty = both. One of `"true"`, `"false"`. |
| `displayFormats` | array | no |  | Display Formats. One of `"video"`, `"image"`, `"carousel"`, `"dco"`, `"dpa"`, `"multi_images"`, `"multi_videos"`, `"multi_medias"`, `"event"`, `"text"`, `"page_like"`. |
| `publisherPlatforms` | array | no |  | Publisher Platforms. One of `"facebook"`, `"instagram"`, `"audience_network"`, `"messenger"`, `"tiktok"`, `"youtube"`, `"linkedin"`, `"threads"`, `"whatsapp"`. |
| `niches` | array | no |  | Niches. One of `"accessories"`, `"app/software"`, `"beauty"`, `"business/professional"`, `"charity/nfp"`, `"education"`, `"entertainment"`, `"fashion"`, `"food/drink"`, `"health/wellness"`, `"home/garden"`, `"jewelry/watches"`, `"kids/baby"`, `"medical"`, `"other"`, `"parenting"`, `"pets"`, `"real estate"`, `"service business"`. |
| `marketTargets` | array | no |  | Market Targets. One of `"b2b"`, `"b2c"`. |
| `languages` | array | no |  | Languages. One of `"Afrikaans"`, `"Albanian"`, `"Arabic"`, `"Armenian"`, `"Azerbaijani"`, `"Bambara"`, `"Basque"`, `"Bengali"`, `"Bosnian"`, `"Bulgarian"`, `"Burmese"`, `"Catalan, Valencian"`, `"Central Khmer"`, `"Chichewa, Chewa, Nyanja"`, `"Corsican"`, `"Croatian"`, `"Czech"`, `"Danish"`, `"Dutch, Flemish"`, `"English"`, `"Estonian"`, `"Finnish"`, `"French"`, `"Galician"`, `"Georgian"` and 54 more. |
| `videoDurationMin` | number | no |  | Min Video Duration (seconds). |
| `videoDurationMax` | number | no |  | Max Video Duration (seconds). |
| `runningDurationMinDays` | number | no |  | Min Running Days. |
| `runningDurationMaxDays` | number | no |  | Max Running Days. |
| `order` | string | no |  | Order. newest, oldest, longest_running, most_relevant. Default newest. One of `"newest"`, `"oldest"`, `"longest_running"`, `"most_relevant"`. |
| `collectIfEmpty` | boolean | no | `false` | Collect If Empty. Fetch from Meta when nothing is cached (waits up to ~30 s). |
| `limit` | number | no |  | Limit. 1 to 250, default 10. 1 credit per ad returned. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous page. |

Output fields:

- `items`: Ads
- `items[].id`: Foreplay Ad ID
- `items[].adId`: Public Ad ID
- `items[].name`: Name
- `items[].brandId`: Brand ID
- `items[].description`: Ad Copy
- `items[].headline`: Headline
- `items[].ctaTitle`: CTA Text
- `items[].ctaType`: CTA Type
- `items[].linkUrl`: Landing Page (url)
- `items[].displayFormat`: Display Format
- `items[].type`: Type
- `items[].publisherPlatforms`: Platforms
- `items[].niches`: Niches
- `items[].languages`: Languages
- `items[].marketTarget`: Market Target
- `items[].productCategory`: Product Category
- `items[].categories`: Categories
- `items[].live`: Live (boolean)
- `items[].startedRunning`: Started Running (datetime)
- `items[].runningDuration`: Running Duration (an object whose keys vary)
- `items[].thumbnail`: Thumbnail (url)
- `items[].image`: Image (url)
- `items[].video`: Video (url)
- `items[].videoDuration`: Video Duration (s) (number)
- `items[].avatar`: Brand Avatar (url)
- `items[].fullTranscription`: Transcription
- `items[].cardCount`: Card Count (number)
- `items[].cards`: Carousel Cards
- `items[].cards[].title`: Title
- `items[].cards[].headline`: Headline
- `items[].cards[].description`: Description
- `items[].cards[].image`: Image (url)
- `items[].cards[].video`: Video (url)
- `items[].cards[].ctaText`: CTA Text
- `items[].emotionalDrivers`: Emotional Drivers (an object whose keys vary)
- `items[].persona`: Persona (an object whose keys vary)
- `items[].foreplayUrl`: Open in Foreplay (url)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `search_brands`

**Search Brands.** Finds brands in the Foreplay index by name (exact phrase first, then starts-with, then contains, ranked by popularity). Each brand has its Foreplay brand ID (for List Brand Ads), Facebook page ID (pageId, for List Page Ads), websites and ad counts. Brands with no indexed ads are hidden unless includeEmpty is true. Costs 1 credit per call regardless of results. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `query` | string | yes |  | Brand Name. |
| `limit` | number | no |  | Limit. 1 to 100, default 10. |
| `includeEmpty` | boolean | no | `false` | Include Brands Without Ads. |
| `minAds` | number | no |  | Min Ads. |
| `maxAds` | number | no |  | Max Ads. |

Output fields:

- `items`: Brands
- `items[].id`: Brand ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].category`: Category
- `items[].niches`: Niches
- `items[].url`: Website (url)
- `items[].websites`: Websites
- `items[].avatar`: Avatar (url)
- `items[].pageId`: Facebook Page ID
- `items[].verificationStatus`: Verification Status
- `items[].adsCount`: Ads Indexed (number)
- `items[].activeAdsCount`: Active Ads (number)
- `count`: Returned (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `find_brands_by_domain`

**Find Brands by Domain.** Finds brands whose ads point to a website domain (e.g. allbirds.com or a full URL). Use it to turn a company website into Foreplay brand IDs and Facebook page IDs. Costs 1 credit per call. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `domain` | string | yes |  | Domain. example.com or https://example.com. |
| `limit` | number | no |  | Limit. 1 to 10, default 10. |
| `order` | string | no |  | Order. One of `"most_ranked"`, `"least_ranked"`. |

Output fields:

- `items`: Brands
- `items[].id`: Brand ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].category`: Category
- `items[].niches`: Niches
- `items[].url`: Website (url)
- `items[].websites`: Websites
- `items[].avatar`: Avatar (url)
- `items[].pageId`: Facebook Page ID
- `items[].verificationStatus`: Verification Status
- `items[].adsCount`: Ads Indexed (number)
- `items[].activeAdsCount`: Active Ads (number)
- `count`: Returned (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `discover_brands_by_ads`

**Discover Brands by Ads.** Discovers brands by the characteristics of their ads, e.g. brands running live video ads on TikTok in the beauty niche. At least one filter is required (running-day filters are not supported by this endpoint). Costs 1 credit per call regardless of how many brands come back (limit default 10, max 100 here). Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `endDate` | string | no |  | End Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `live` | string | no |  | Live Status. true = running now, false = stopped; empty = both. One of `"true"`, `"false"`. |
| `displayFormats` | array | no |  | Display Formats. One of `"video"`, `"image"`, `"carousel"`, `"dco"`, `"dpa"`, `"multi_images"`, `"multi_videos"`, `"multi_medias"`, `"event"`, `"text"`, `"page_like"`. |
| `publisherPlatforms` | array | no |  | Publisher Platforms. One of `"facebook"`, `"instagram"`, `"audience_network"`, `"messenger"`, `"tiktok"`, `"youtube"`, `"linkedin"`, `"threads"`, `"whatsapp"`. |
| `niches` | array | no |  | Niches. One of `"accessories"`, `"app/software"`, `"beauty"`, `"business/professional"`, `"charity/nfp"`, `"education"`, `"entertainment"`, `"fashion"`, `"food/drink"`, `"health/wellness"`, `"home/garden"`, `"jewelry/watches"`, `"kids/baby"`, `"medical"`, `"other"`, `"parenting"`, `"pets"`, `"real estate"`, `"service business"`. |
| `marketTargets` | array | no |  | Market Targets. One of `"b2b"`, `"b2c"`. |
| `languages` | array | no |  | Languages. One of `"Afrikaans"`, `"Albanian"`, `"Arabic"`, `"Armenian"`, `"Azerbaijani"`, `"Bambara"`, `"Basque"`, `"Bengali"`, `"Bosnian"`, `"Bulgarian"`, `"Burmese"`, `"Catalan, Valencian"`, `"Central Khmer"`, `"Chichewa, Chewa, Nyanja"`, `"Corsican"`, `"Croatian"`, `"Czech"`, `"Danish"`, `"Dutch, Flemish"`, `"English"`, `"Estonian"`, `"Finnish"`, `"French"`, `"Galician"`, `"Georgian"` and 54 more. |
| `videoDurationMin` | number | no |  | Min Video Duration (seconds). |
| `videoDurationMax` | number | no |  | Max Video Duration (seconds). |
| `limit` | number | no |  | Limit. 1 to 100, default 10. |

Output fields:

- `items`: Brands
- `items[].id`: Brand ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].category`: Category
- `items[].niches`: Niches
- `items[].url`: Website (url)
- `items[].websites`: Websites
- `items[].avatar`: Avatar (url)
- `items[].pageId`: Facebook Page ID
- `items[].verificationStatus`: Verification Status
- `items[].adsCount`: Ads Indexed (number)
- `items[].activeAdsCount`: Active Ads (number)
- `count`: Returned (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `get_brand_analytics`

**Get Brand Analytics.** Returns one row per day with the number of active and inactive ads and the ads per display format for a brand, i.e. its creative velocity. Pass the numeric Facebook page ID (the pageId field from search_brands; a Foreplay brand ID is rejected by the API), plus an optional date range (YYYY-MM-DD). Costs 1 credit per call. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `id` | string | yes |  | Page ID. Numeric Facebook page ID, e.g. 373652569755921 (the pageId field of a brand). |
| `startDate` | string | no |  | Start Date. YYYY-MM-DD, inclusive. |
| `endDate` | string | no |  | End Date. YYYY-MM-DD, inclusive. |

Output fields:

- `items`: Days
- `items[].date`: Date (date)
- `items[].activeCount`: Active Ads (number)
- `items[].inactiveCount`: Inactive Ads (number)
- `items[].formats`: Ads by Format (an object whose keys vary)
- `count`: Days Returned (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `list_boards`

**List Boards.** Returns every board the Foreplay user or team can access (ID, name, description, created date) in one call. Use the board ID with List Board Ads or List Board Brands. Costs 1 credit per call. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Boards
- `items[].id`: Board ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].createdAt`: Created (datetime)
- `count`: Returned (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `list_board_brands`

**List Board Brands.** Lists the brands whose ads are saved in one board (board ID from List Boards), up to 10 per page. When hasMore is true call again with offset set to nextOffset. Costs 1 credit per call. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `boardId` | string | yes |  | Board ID. |
| `limit` | number | no |  | Limit. 1 to 10, default 10. |
| `offset` | number | no |  | Offset. nextOffset from the previous page. |

Output fields:

- `items`: Brands
- `items[].id`: Brand ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].category`: Category
- `items[].niches`: Niches
- `items[].url`: Website (url)
- `items[].websites`: Websites
- `items[].avatar`: Avatar (url)
- `items[].pageId`: Facebook Page ID
- `items[].verificationStatus`: Verification Status
- `items[].adsCount`: Ads Indexed (number)
- `items[].activeAdsCount`: Active Ads (number)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `list_board_ads`

**List Board Ads.** Lists ads saved in one board (board ID from List Boards) with optional filters. Costs 1 credit per ad returned (default limit 10, max 250). When hasMore is true call again with cursor set to nextCursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `boardId` | string | yes |  | Board ID. |
| `startDate` | string | no |  | Start Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `endDate` | string | no |  | End Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `live` | string | no |  | Live Status. true = running now, false = stopped; empty = both. One of `"true"`, `"false"`. |
| `displayFormats` | array | no |  | Display Formats. One of `"video"`, `"image"`, `"carousel"`, `"dco"`, `"dpa"`, `"multi_images"`, `"multi_videos"`, `"multi_medias"`, `"event"`, `"text"`, `"page_like"`. |
| `publisherPlatforms` | array | no |  | Publisher Platforms. One of `"facebook"`, `"instagram"`, `"audience_network"`, `"messenger"`, `"tiktok"`, `"youtube"`, `"linkedin"`, `"threads"`, `"whatsapp"`. |
| `niches` | array | no |  | Niches. One of `"accessories"`, `"app/software"`, `"beauty"`, `"business/professional"`, `"charity/nfp"`, `"education"`, `"entertainment"`, `"fashion"`, `"food/drink"`, `"health/wellness"`, `"home/garden"`, `"jewelry/watches"`, `"kids/baby"`, `"medical"`, `"other"`, `"parenting"`, `"pets"`, `"real estate"`, `"service business"`. |
| `marketTargets` | array | no |  | Market Targets. One of `"b2b"`, `"b2c"`. |
| `languages` | array | no |  | Languages. One of `"Afrikaans"`, `"Albanian"`, `"Arabic"`, `"Armenian"`, `"Azerbaijani"`, `"Bambara"`, `"Basque"`, `"Bengali"`, `"Bosnian"`, `"Bulgarian"`, `"Burmese"`, `"Catalan, Valencian"`, `"Central Khmer"`, `"Chichewa, Chewa, Nyanja"`, `"Corsican"`, `"Croatian"`, `"Czech"`, `"Danish"`, `"Dutch, Flemish"`, `"English"`, `"Estonian"`, `"Finnish"`, `"French"`, `"Galician"`, `"Georgian"` and 54 more. |
| `videoDurationMin` | number | no |  | Min Video Duration (seconds). |
| `videoDurationMax` | number | no |  | Max Video Duration (seconds). |
| `runningDurationMinDays` | number | no |  | Min Running Days. |
| `runningDurationMaxDays` | number | no |  | Max Running Days. |
| `order` | string | no |  | Order. newest, oldest, longest_running, most_relevant. Default newest. One of `"newest"`, `"oldest"`, `"longest_running"`, `"most_relevant"`. |
| `limit` | number | no |  | Limit. 1 to 250, default 10. 1 credit per ad returned. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous page. |

Output fields:

- `items`: Ads
- `items[].id`: Foreplay Ad ID
- `items[].adId`: Public Ad ID
- `items[].name`: Name
- `items[].brandId`: Brand ID
- `items[].description`: Ad Copy
- `items[].headline`: Headline
- `items[].ctaTitle`: CTA Text
- `items[].ctaType`: CTA Type
- `items[].linkUrl`: Landing Page (url)
- `items[].displayFormat`: Display Format
- `items[].type`: Type
- `items[].publisherPlatforms`: Platforms
- `items[].niches`: Niches
- `items[].languages`: Languages
- `items[].marketTarget`: Market Target
- `items[].productCategory`: Product Category
- `items[].categories`: Categories
- `items[].live`: Live (boolean)
- `items[].startedRunning`: Started Running (datetime)
- `items[].runningDuration`: Running Duration (an object whose keys vary)
- `items[].thumbnail`: Thumbnail (url)
- `items[].image`: Image (url)
- `items[].video`: Video (url)
- `items[].videoDuration`: Video Duration (s) (number)
- `items[].avatar`: Brand Avatar (url)
- `items[].fullTranscription`: Transcription
- `items[].cardCount`: Card Count (number)
- `items[].cards`: Carousel Cards
- `items[].cards[].title`: Title
- `items[].cards[].headline`: Headline
- `items[].cards[].description`: Description
- `items[].cards[].image`: Image (url)
- `items[].cards[].video`: Video (url)
- `items[].cards[].ctaText`: CTA Text
- `items[].emotionalDrivers`: Emotional Drivers (an object whose keys vary)
- `items[].persona`: Persona (an object whose keys vary)
- `items[].foreplayUrl`: Open in Foreplay (url)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `list_swipefile_ads`

**List Swipe File Ads.** Lists ads the user saved to their Foreplay swipe file, newest saved first by default, with optional filters. Costs 1 credit per ad returned (default limit 10, max 250). When hasMore is true call again with offset set to nextOffset. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `startDate` | string | no |  | Start Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `endDate` | string | no |  | End Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `live` | string | no |  | Live Status. true = running now, false = stopped; empty = both. One of `"true"`, `"false"`. |
| `displayFormats` | array | no |  | Display Formats. One of `"video"`, `"image"`, `"carousel"`, `"dco"`, `"dpa"`, `"multi_images"`, `"multi_videos"`, `"multi_medias"`, `"event"`, `"text"`, `"page_like"`. |
| `publisherPlatforms` | array | no |  | Publisher Platforms. One of `"facebook"`, `"instagram"`, `"audience_network"`, `"messenger"`, `"tiktok"`, `"youtube"`, `"linkedin"`, `"threads"`, `"whatsapp"`. |
| `niches` | array | no |  | Niches. One of `"accessories"`, `"app/software"`, `"beauty"`, `"business/professional"`, `"charity/nfp"`, `"education"`, `"entertainment"`, `"fashion"`, `"food/drink"`, `"health/wellness"`, `"home/garden"`, `"jewelry/watches"`, `"kids/baby"`, `"medical"`, `"other"`, `"parenting"`, `"pets"`, `"real estate"`, `"service business"`. |
| `marketTargets` | array | no |  | Market Targets. One of `"b2b"`, `"b2c"`. |
| `languages` | array | no |  | Languages. One of `"Afrikaans"`, `"Albanian"`, `"Arabic"`, `"Armenian"`, `"Azerbaijani"`, `"Bambara"`, `"Basque"`, `"Bengali"`, `"Bosnian"`, `"Bulgarian"`, `"Burmese"`, `"Catalan, Valencian"`, `"Central Khmer"`, `"Chichewa, Chewa, Nyanja"`, `"Corsican"`, `"Croatian"`, `"Czech"`, `"Danish"`, `"Dutch, Flemish"`, `"English"`, `"Estonian"`, `"Finnish"`, `"French"`, `"Galician"`, `"Georgian"` and 54 more. |
| `videoDurationMin` | number | no |  | Min Video Duration (seconds). |
| `videoDurationMax` | number | no |  | Max Video Duration (seconds). |
| `runningDurationMinDays` | number | no |  | Min Running Days. |
| `runningDurationMaxDays` | number | no |  | Max Running Days. |
| `order` | string | no |  | Order. saved_newest, newest, oldest, longest_running, most_relevant. Default saved_newest. One of `"saved_newest"`, `"newest"`, `"oldest"`, `"longest_running"`, `"most_relevant"`. |
| `limit` | number | no |  | Limit. 1 to 250, default 10. 1 credit per ad returned. |
| `offset` | number | no |  | Offset. nextOffset from the previous page. |

Output fields:

- `items`: Ads
- `items[].id`: Foreplay Ad ID
- `items[].adId`: Public Ad ID
- `items[].name`: Name
- `items[].brandId`: Brand ID
- `items[].description`: Ad Copy
- `items[].headline`: Headline
- `items[].ctaTitle`: CTA Text
- `items[].ctaType`: CTA Type
- `items[].linkUrl`: Landing Page (url)
- `items[].displayFormat`: Display Format
- `items[].type`: Type
- `items[].publisherPlatforms`: Platforms
- `items[].niches`: Niches
- `items[].languages`: Languages
- `items[].marketTarget`: Market Target
- `items[].productCategory`: Product Category
- `items[].categories`: Categories
- `items[].live`: Live (boolean)
- `items[].startedRunning`: Started Running (datetime)
- `items[].runningDuration`: Running Duration (an object whose keys vary)
- `items[].thumbnail`: Thumbnail (url)
- `items[].image`: Image (url)
- `items[].video`: Video (url)
- `items[].videoDuration`: Video Duration (s) (number)
- `items[].avatar`: Brand Avatar (url)
- `items[].fullTranscription`: Transcription
- `items[].cardCount`: Card Count (number)
- `items[].cards`: Carousel Cards
- `items[].cards[].title`: Title
- `items[].cards[].headline`: Headline
- `items[].cards[].description`: Description
- `items[].cards[].image`: Image (url)
- `items[].cards[].video`: Video (url)
- `items[].cards[].ctaText`: CTA Text
- `items[].emotionalDrivers`: Emotional Drivers (an object whose keys vary)
- `items[].persona`: Persona (an object whose keys vary)
- `items[].foreplayUrl`: Open in Foreplay (url)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `list_spyder_brands`

**List Spyder Brands.** Lists brands on the user's Spyder watchlist, 10 per page. The brand ID works with Get Spyder Brand and List Spyder Brand Ads; the pageId works with the Spyder ranking actions. When hasMore is true call again with offset set to nextOffset. Costs 1 credit per call. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `limit` | number | no |  | Limit. 1 to 10, default 10. |
| `offset` | number | no |  | Offset. nextOffset from the previous page. |

Output fields:

- `items`: Brands
- `items[].id`: Brand ID
- `items[].name`: Name
- `items[].description`: Description
- `items[].category`: Category
- `items[].niches`: Niches
- `items[].url`: Website (url)
- `items[].websites`: Websites
- `items[].avatar`: Avatar (url)
- `items[].pageId`: Facebook Page ID
- `items[].verificationStatus`: Verification Status
- `items[].adsCount`: Ads Indexed (number)
- `items[].activeAdsCount`: Active Ads (number)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `get_spyder_brand`

**Get Spyder Brand.** Returns one brand from the user's Spyder watchlist by Foreplay brand ID (from List Spyder Brands). Fails with 403/404 if the brand is not tracked. Costs 1 credit. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `brandId` | string | yes |  | Brand ID. |

Output fields:

- `id`: Brand ID
- `name`: Name
- `description`: Description
- `category`: Category
- `niches`: Niches
- `url`: Website (url)
- `websites`: Websites
- `avatar`: Avatar (url)
- `pageId`: Facebook Page ID
- `verificationStatus`: Verification Status
- `adsCount`: Ads Indexed (number)
- `activeAdsCount`: Active Ads (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `list_spyder_brand_ads`

**List Spyder Brand Ads.** Lists ads of one brand on the user's Spyder watchlist (brand ID from List Spyder Brands), newest first by default, with optional filters. Costs 1 credit per ad returned (default limit 10, max 250). When hasMore is true call again with cursor set to nextCursor. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `brandId` | string | yes |  | Brand ID. |
| `startDate` | string | no |  | Start Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `endDate` | string | no |  | End Date. Inclusive, YYYY-MM-DD or ISO 8601 date-time. |
| `live` | string | no |  | Live Status. true = running now, false = stopped; empty = both. One of `"true"`, `"false"`. |
| `displayFormats` | array | no |  | Display Formats. One of `"video"`, `"image"`, `"carousel"`, `"dco"`, `"dpa"`, `"multi_images"`, `"multi_videos"`, `"multi_medias"`, `"event"`, `"text"`, `"page_like"`. |
| `publisherPlatforms` | array | no |  | Publisher Platforms. One of `"facebook"`, `"instagram"`, `"audience_network"`, `"messenger"`, `"tiktok"`, `"youtube"`, `"linkedin"`, `"threads"`, `"whatsapp"`. |
| `niches` | array | no |  | Niches. One of `"accessories"`, `"app/software"`, `"beauty"`, `"business/professional"`, `"charity/nfp"`, `"education"`, `"entertainment"`, `"fashion"`, `"food/drink"`, `"health/wellness"`, `"home/garden"`, `"jewelry/watches"`, `"kids/baby"`, `"medical"`, `"other"`, `"parenting"`, `"pets"`, `"real estate"`, `"service business"`. |
| `marketTargets` | array | no |  | Market Targets. One of `"b2b"`, `"b2c"`. |
| `languages` | array | no |  | Languages. One of `"Afrikaans"`, `"Albanian"`, `"Arabic"`, `"Armenian"`, `"Azerbaijani"`, `"Bambara"`, `"Basque"`, `"Bengali"`, `"Bosnian"`, `"Bulgarian"`, `"Burmese"`, `"Catalan, Valencian"`, `"Central Khmer"`, `"Chichewa, Chewa, Nyanja"`, `"Corsican"`, `"Croatian"`, `"Czech"`, `"Danish"`, `"Dutch, Flemish"`, `"English"`, `"Estonian"`, `"Finnish"`, `"French"`, `"Galician"`, `"Georgian"` and 54 more. |
| `videoDurationMin` | number | no |  | Min Video Duration (seconds). |
| `videoDurationMax` | number | no |  | Max Video Duration (seconds). |
| `runningDurationMinDays` | number | no |  | Min Running Days. |
| `runningDurationMaxDays` | number | no |  | Max Running Days. |
| `order` | string | no |  | Order. newest, oldest, longest_running, most_relevant. Default newest. One of `"newest"`, `"oldest"`, `"longest_running"`, `"most_relevant"`. |
| `limit` | number | no |  | Limit. 1 to 250, default 10. 1 credit per ad returned. |
| `cursor` | string | no |  | Cursor. nextCursor from the previous page. |

Output fields:

- `items`: Ads
- `items[].id`: Foreplay Ad ID
- `items[].adId`: Public Ad ID
- `items[].name`: Name
- `items[].brandId`: Brand ID
- `items[].description`: Ad Copy
- `items[].headline`: Headline
- `items[].ctaTitle`: CTA Text
- `items[].ctaType`: CTA Type
- `items[].linkUrl`: Landing Page (url)
- `items[].displayFormat`: Display Format
- `items[].type`: Type
- `items[].publisherPlatforms`: Platforms
- `items[].niches`: Niches
- `items[].languages`: Languages
- `items[].marketTarget`: Market Target
- `items[].productCategory`: Product Category
- `items[].categories`: Categories
- `items[].live`: Live (boolean)
- `items[].startedRunning`: Started Running (datetime)
- `items[].runningDuration`: Running Duration (an object whose keys vary)
- `items[].thumbnail`: Thumbnail (url)
- `items[].image`: Image (url)
- `items[].video`: Video (url)
- `items[].videoDuration`: Video Duration (s) (number)
- `items[].avatar`: Brand Avatar (url)
- `items[].fullTranscription`: Transcription
- `items[].cardCount`: Card Count (number)
- `items[].cards`: Carousel Cards
- `items[].cards[].title`: Title
- `items[].cards[].headline`: Headline
- `items[].cards[].description`: Description
- `items[].cards[].image`: Image (url)
- `items[].cards[].video`: Video (url)
- `items[].cards[].ctaText`: CTA Text
- `items[].emotionalDrivers`: Emotional Drivers (an object whose keys vary)
- `items[].persona`: Persona (an object whose keys vary)
- `items[].foreplayUrl`: Open in Foreplay (url)
- `count`: Returned (number)
- `hasMore`: Has More (boolean)
- `nextCursor`: Next Cursor
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `get_spyder_top_ads`

**Get Spyder Top Ads.** Returns the top-ranked ads of a page on the user's Spyder watchlist with their rank now and N days ago (compareDaysAgo, default 7), so you can say which ads climbed or dropped. Takes the numeric Facebook page ID (pageId from List Spyder Brands) and an anchor date (YYYY-MM-DD, default today UTC). Fails with 403 if the page is not tracked in Spyder. Costs 1 credit. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Facebook Page ID. |
| `date` | string | no |  | Date. YYYY-MM-DD, default today (UTC). |
| `compareDaysAgo` | number | no |  | Compare With (days ago). 1 to 365, default 7. |

Output fields:

- `pageId`: Page ID
- `date`: Date (date)
- `compareDaysAgo`: Compared With (days ago) (number)
- `items`: Ranked Ads
- `items[].id`: Foreplay Ad ID
- `items[].adId`: Public Ad ID
- `items[].rank`: Rank (number)
- `items[].previousRank`: Previous Rank (number)
- `items[].peakRank`: Peak Rank (number)
- `items[].daysRunning`: Days Running (number)
- `items[].category`: Category
- `items[].asset`: Asset (url)
- `items[].type`: Type
- `items[].ad`: Ad
- `items[].ad.id`: Foreplay Ad ID
- `items[].ad.adId`: Public Ad ID
- `items[].ad.name`: Name
- `items[].ad.brandId`: Brand ID
- `items[].ad.description`: Ad Copy
- `items[].ad.headline`: Headline
- `items[].ad.ctaTitle`: CTA Text
- `items[].ad.ctaType`: CTA Type
- `items[].ad.linkUrl`: Landing Page (url)
- `items[].ad.displayFormat`: Display Format
- `items[].ad.type`: Type
- `items[].ad.publisherPlatforms`: Platforms
- `items[].ad.niches`: Niches
- `items[].ad.languages`: Languages
- `items[].ad.marketTarget`: Market Target
- `items[].ad.productCategory`: Product Category
- `items[].ad.categories`: Categories
- `items[].ad.live`: Live (boolean)
- `items[].ad.startedRunning`: Started Running (datetime)
- `items[].ad.runningDuration`: Running Duration (an object whose keys vary)
- `items[].ad.thumbnail`: Thumbnail (url)
- `items[].ad.image`: Image (url)
- `items[].ad.video`: Video (url)
- `items[].ad.videoDuration`: Video Duration (s) (number)
- `items[].ad.avatar`: Brand Avatar (url)
- `items[].ad.fullTranscription`: Transcription
- `items[].ad.cardCount`: Card Count (number)
- `items[].ad.cards`: Carousel Cards
- `items[].ad.cards[].title`: Title
- `items[].ad.cards[].headline`: Headline
- `items[].ad.cards[].description`: Description
- `items[].ad.cards[].image`: Image (url)
- `items[].ad.cards[].video`: Video (url)
- `items[].ad.cards[].ctaText`: CTA Text
- `items[].ad.emotionalDrivers`: Emotional Drivers (an object whose keys vary)
- `items[].ad.persona`: Persona (an object whose keys vary)
- `items[].ad.foreplayUrl`: Open in Foreplay (url)
- `count`: Returned (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `list_spyder_ranked_ads`

**List Spyder Ranked Ads.** Lists the ranked ads of a page on the user's Spyder watchlist, one page at a time, with each ad's rank, previous rank, peak rank and days running. category: all (default), breakout (fast risers) or evergreen (long-running performers). Takes the numeric Facebook page ID. When hasMore is true call again with offset set to nextOffset. Fails with 403 if the page is not tracked. Costs 1 credit per call. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Facebook Page ID. |
| `category` | string | no |  | Category. One of `"all"`, `"breakout"`, `"evergreen"`. |
| `limit` | number | no |  | Limit. 1 to 100, default 20. |
| `offset` | number | no |  | Offset. nextOffset from the previous page. |

Output fields:

- `pageId`: Page ID
- `date`: Date (date)
- `category`: Category
- `items`: Ranked Ads
- `items[].id`: Foreplay Ad ID
- `items[].adId`: Public Ad ID
- `items[].rank`: Rank (number)
- `items[].previousRank`: Previous Rank (number)
- `items[].peakRank`: Peak Rank (number)
- `items[].daysRunning`: Days Running (number)
- `items[].category`: Category
- `items[].asset`: Asset (url)
- `items[].type`: Type
- `items[].ad`: Ad
- `items[].ad.id`: Foreplay Ad ID
- `items[].ad.adId`: Public Ad ID
- `items[].ad.name`: Name
- `items[].ad.brandId`: Brand ID
- `items[].ad.description`: Ad Copy
- `items[].ad.headline`: Headline
- `items[].ad.ctaTitle`: CTA Text
- `items[].ad.ctaType`: CTA Type
- `items[].ad.linkUrl`: Landing Page (url)
- `items[].ad.displayFormat`: Display Format
- `items[].ad.type`: Type
- `items[].ad.publisherPlatforms`: Platforms
- `items[].ad.niches`: Niches
- `items[].ad.languages`: Languages
- `items[].ad.marketTarget`: Market Target
- `items[].ad.productCategory`: Product Category
- `items[].ad.categories`: Categories
- `items[].ad.live`: Live (boolean)
- `items[].ad.startedRunning`: Started Running (datetime)
- `items[].ad.runningDuration`: Running Duration (an object whose keys vary)
- `items[].ad.thumbnail`: Thumbnail (url)
- `items[].ad.image`: Image (url)
- `items[].ad.video`: Video (url)
- `items[].ad.videoDuration`: Video Duration (s) (number)
- `items[].ad.avatar`: Brand Avatar (url)
- `items[].ad.fullTranscription`: Transcription
- `items[].ad.cardCount`: Card Count (number)
- `items[].ad.cards`: Carousel Cards
- `items[].ad.cards[].title`: Title
- `items[].ad.cards[].headline`: Headline
- `items[].ad.cards[].description`: Description
- `items[].ad.cards[].image`: Image (url)
- `items[].ad.cards[].video`: Video (url)
- `items[].ad.cards[].ctaText`: CTA Text
- `items[].ad.emotionalDrivers`: Emotional Drivers (an object whose keys vary)
- `items[].ad.persona`: Persona (an object whose keys vary)
- `items[].ad.foreplayUrl`: Open in Foreplay (url)
- `count`: Returned (number)
- `total`: Total (number)
- `hasMore`: Has More (boolean)
- `nextOffset`: Next Offset (number)
- `counts`: Counts by Category (an object whose keys vary)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `list_spyder_related_pages`

**List Spyder Related Pages.** Returns pages/brands frequently seen alongside a page on the user's Spyder watchlist, useful for competitor and lookalike research. Each result has the page ID, name, Foreplay brand ID, likes and ad counts. Takes the numeric Facebook page ID; limit 1 to 50 (default 5). Fails with 403 if the page is not tracked. Costs 1 credit. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `pageId` | string | yes |  | Facebook Page ID. |
| `limit` | number | no |  | Limit. 1 to 50, default 5. |

Output fields:

- `items`: Related Pages
- `items[].pageId`: Page ID
- `items[].name`: Name
- `items[].brandId`: Brand ID
- `items[].profileUrl`: Profile (url)
- `items[].profilePicUrl`: Picture (url)
- `items[].categories`: Categories
- `items[].likeCount`: Likes (number)
- `items[].adsCount`: Ads (number)
- `items[].liveAdsCount`: Live Ads (number)
- `items[].firstSeenAt`: First Seen (datetime)
- `items[].lastSeenAt`: Last Seen (datetime)
- `count`: Returned (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

### `get_credit_usage`

**Get Credit Usage.** Returns the Foreplay API credits for the current billing period: total, remaining, used, and the period start and end. Free (costs no credits); call it before large ad pulls, which cost 1 credit per ad. Needs authentication.

Kind: read, safe to repeat.

No inputs.

Output fields:

- `totalCredits`: Total Credits (number)
- `remainingCredits`: Remaining Credits (number)
- `usedCredits`: Used Credits (number)
- `periodStart`: Billing Period Start (datetime)
- `periodEnd`: Billing Period End (datetime)
- `userId`: User ID

### `get_lens_report`

**Get Lens Report.** Returns ad-account reporting rows (core metrics, actions, action values) from a Foreplay Lens for a date range, broken down by overall, country, "age,gender", user_segment_key or "publisher_platform,platform_position", for provider facebook or tiktok. Attribution windows 1d/7d/28d (click default 7d, view default 1d). Up to 10 rows per page; when hasMore is true call again with page set to nextPage. Costs 1 credit per call. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `lensId` | string | yes |  | Lens ID. |
| `from` | string | yes |  | From. YYYY-MM-DD. |
| `to` | string | yes |  | To. YYYY-MM-DD. |
| `breakdownType` | string | yes |  | Breakdown. One of `"overall"`, `"country"`, `"age,gender"`, `"user_segment_key"`, `"publisher_platform,platform_position"`. |
| `provider` | string | yes |  | Provider. One of `"facebook"`, `"tiktok"`. |
| `attrClick` | string | no |  | Click Attribution. One of `"1d"`, `"7d"`, `"28d"`. |
| `attrView` | string | no |  | View Attribution. One of `"1d"`, `"7d"`, `"28d"`. |
| `page` | number | no |  | Page. 1-based, default 1. |
| `limit` | number | no |  | Limit. 1 to 10, default 10. |

Output fields:

- `items`: Rows
- `items[].core_metrics`: Core Metrics (an object whose keys vary)
- `items[].actions`: Actions (an object whose keys vary)
- `items[].action_values`: Action Values (an object whose keys vary)
- `count`: Returned (number)
- `total`: Total Rows (number)
- `page`: Page (number)
- `hasMore`: Has More (boolean)
- `nextPage`: Next Page (number)
- `creditCost`: Credits Used (number)
- `creditsRemaining`: Credits Remaining (number)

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
