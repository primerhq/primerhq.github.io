---
title: "webhooks toolset reference"
description: "All 2 tools of the webhooks toolset on Primer, each with its scoped id, purpose and input fields, generated from the pinned release."
---

## `webhooks__get_webhook_delivery`

Poll one webhook delivery for its result.

| Field | Type | Required | Description |
|---|---|---|---|
| `token` | string | yes | - |
| `delivery_id` | string | yes | - |

## `webhooks__receive_webhook`

Receive an inbound webhook and dispatch the trigger's subscriptions.

| Field | Type | Required | Description |
|---|---|---|---|
| `token` | string | yes | - |
| `signature` | string | no | sha256=<hex> HMAC over "<X-Primer-Timestamp>\n<raw body>" when the timestamp header is present, over the raw body otherwise; required when this trigger has an HMAC secret. |
| `timestamp` | string | no | Unix seconds inside the signature's 5 minute window; recommended (exact replays inside the window are refused). |
| `query` | object | no | Webhook query parameters, delivered as webhook_query. |
| `body` | string | no | Raw webhook bytes. |
