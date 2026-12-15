---
title: "users REST API of Primer"
description: "All 1 operations of this tag, with method, path, parameters, request body and responses, from the pinned release's OpenAPI document."
sidebar:
  order: 44
---

## `GET /v1/users/lookup`

Find users to share with by username prefix, or name the ids the console's badges show

| Parameter | In | Required | Type | Description |
|---|---|---|---|---|
| `q` | query | no | `string` | Username prefix, case-insensitive. |
| `limit` | query | no | `integer` | - |
| `ids` | query | no | `string` | Comma-separated user ids to name (the badges); at most 200. |

**Responses**

- `200`: `array`
- `403`: `ProblemDetails`
- `422`: `ProblemDetails`
- `500`: `ProblemDetails`
