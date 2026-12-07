<!-- Generated file — do not edit; regenerated with the SDK. -->

# Items — operations

Accessor: `client.items` · Source: `src/resources/items.ts` · 5 operations · Request and error types: namespace `Items`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetItem2

- **Signature**: `batchGetItem2(request: Items.BatchGetItem2Request, options?: RequestOptions): ApiPromise<undefined, Items.BatchGetItem2Error>`
- **Wire**: `POST /#BatchGetItem`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Items.BatchGetItem2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Items.BatchGetItem2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchGetItem` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchGetItem` | `xAmzTargetBatchGetItemSchema` | `src/models/xamz-target-batch-get-item.ts` |

### deleteItem

- **Signature**: `deleteItem(request: Items.DeleteItemRequest, options?: RequestOptions): ApiPromise<undefined, Items.DeleteItemError>`
- **Wire**: `POST /#DeleteItem`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Items.DeleteItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Items.DeleteItemRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteItem` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteItem` | `xAmzTargetDeleteItemSchema` | `src/models/xamz-target-delete-item.ts` |

### getItem

- **Signature**: `getItem(request: Items.GetItemRequest, options?: RequestOptions): ApiPromise<undefined, Items.GetItemError>`
- **Wire**: `POST /#GetItem`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Items.GetItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Items.GetItemRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetItem` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetItem` | `xAmzTargetGetItemSchema` | `src/models/xamz-target-get-item.ts` |

### putItem

- **Signature**: `putItem(request: Items.PutItemRequest, options?: RequestOptions): ApiPromise<undefined, Items.PutItemError>`
- **Wire**: `POST /#PutItem`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Items.PutItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Items.PutItemRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutItem` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutItem` | `xAmzTargetPutItemSchema` | `src/models/xamz-target-put-item.ts` |

### updateItem

- **Signature**: `updateItem(request: Items.UpdateItemRequest, options?: RequestOptions): ApiPromise<undefined, Items.UpdateItemError>`
- **Wire**: `POST /#UpdateItem`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Items.UpdateItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Items.UpdateItemRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateItem` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateItem` | `xAmzTargetUpdateItemSchema` | `src/models/xamz-target-update-item.ts` |

