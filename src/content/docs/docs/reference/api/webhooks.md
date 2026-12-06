---
title: "webhooks REST API of Primer"
description: "All 2 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 47
---

## `POST /v1/webhooks/{token}`

Receive an inbound webhook

Accept a webhook POST and dispatch the associated trigger's subscriptions.  Returns 202 immediately; subscriptions are dispatched asynchronously.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `token` | path | yes | `string` | - |
| `X-Primer-Signature` | header | no | `string` | sha256=<hex> HMAC over "<X-Primer-Timestamp>\n<raw body>" when the timestamp header is present, over the raw body otherwise; required when this trigger has an HMAC secret. |
| `X-Primer-Timestamp` | header | no | `string` | Unix seconds inside the signature's 5 minute window; recommended (exact replays inside the window are refused). |
| `query` | query | no | `object` | Webhook query parameters, delivered as webhook_query. Each property becomes a query parameter. |

**Request body**

`string` (application/octet-stream)

**Responses**

- `202`: `object`
- `422`: `HTTPValidationError`

## `GET /v1/webhooks/{token}/deliveries/{delivery_id}`

Poll one webhook delivery for its result

Return a delivery's status and, once complete, its run results.  Same capability token and same per-token rate-limit bucket as the POST (S6 section 4), so a caller that received a 202 can finish the exchange with the credentials it already has.

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `token` | path | yes | `string` | - |
| `delivery_id` | path | yes | `string` | - |

**Responses**

- `200`: `object`
- `422`: `HTTPValidationError`
