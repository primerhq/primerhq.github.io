---
title: "web toolset reference"
description: "All 4 tools of the web toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `web__download`

Download a file from a URL into the workspace, streaming it under a hard size cap before writing anything.

| Field | Type | Required | Description |
|---|---|---|---|
| `url` | string | yes | Absolute URL of the file to download (http or https). |
| `path` | string | no | Optional workspace-relative destination. |
| `max_bytes` | integer | no | Optional per-call maximum download size in bytes. |

## `web__http_request`

Perform an HTTP request and return the response status, headers and the byte-capped body as JSON.

| Field | Type | Required | Description |
|---|---|---|---|
| `url` | string | yes | Absolute URL to fetch (http or https). |
| `method` | one of `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS` | no | HTTP method. |
| `headers` | object | no | Optional request headers. |
| `body` | string | no | Optional request body as a string. |
| `timeout_seconds` | number | no | Total time allowed for the request and the response body, in seconds. |

## `web__web_fetch`

Fetch a page and return clean markdown of its main content, navigation and scripts removed.

| Field | Type | Required | Description |
|---|---|---|---|
| `url` | string | yes | Absolute URL of the page to read (http or https). |
| `max_chars` | integer | no | Optional: cap the returned markdown to this many characters. |
| `max_lines` | integer | no | Optional: cap the returned markdown to this many lines. |

## `web__web_search`

Search the public web and return up to ``count`` hits, each with its title, url and snippet.

| Field | Type | Required | Description |
|---|---|---|---|
| `query` | string | yes | Free-text search query. |
| `count` | integer | no | Maximum number of results to return. |
| `safe_search` | one of `off`, `moderate`, `strict` | no | SafeSearch level passed to the backend. |
