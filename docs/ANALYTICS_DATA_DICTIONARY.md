# Cookieless Analytics Data Dictionary (`MP-12`)

## 1. Privacy-First Design
SpeakUP V2 uses daily aggregate buckets (`AnalyticsBucket` in `lib/server/types.ts`) with **zero cookies**, **zero IP retention**, **zero browser fingerprinting**, and **zero cross-site identifiers**.

## 2. Schema (`db.analytics`)
| Field | Type | Allowed Values / Format | Description |
|---|---|---|---|
| `date` | `string` | `YYYY-MM-DD` (UTC) | Daily aggregation bucket |
| `locale` | `SupportedLocale` | `en`, `pl`, `ro`, `cs`, `et` | Active UI language at time of event |
| `category` | `string` | `page_view`, `module_completion`, `resource_view`, `resource_download`, `pact_verified`, `newsletter_optin`, `podcast_play` | Standardised non-personal event type |
| `count` | `number` | Positive integer | Total anonymous events in bucket |
