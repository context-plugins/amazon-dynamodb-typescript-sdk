<!-- Generated file — do not edit; regenerated with the SDK. -->

# Batch — operations

Accessor: `client.batch` · Source: `src/resources/batch.ts` · 3 operations · Request and error types: namespace `Batch`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchExecuteStatement

- **Signature**: `batchExecuteStatement(request: Batch.BatchExecuteStatementRequest, options?: RequestOptions): ApiPromise<undefined, Batch.BatchExecuteStatementError>`
- **Wire**: `POST /#BatchExecuteStatement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Batch.BatchExecuteStatementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Batch.BatchExecuteStatementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbBatchApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbBatchApi` | `xAmzTargetAmazonDynamoDbBatchApiSchema` | `src/models/xamz-target-amazon-dynamo-db-batch-api.ts` |

### batchGetItem

- **Signature**: `batchGetItem(request: Batch.BatchGetItemRequest, options?: RequestOptions): ApiPromise<undefined, Batch.BatchGetItemError>`
- **Wire**: `POST /#BatchGetItem`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Batch.BatchGetItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Batch.BatchGetItemRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchGetItem` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchGetItem` | `xAmzTargetBatchGetItemSchema` | `src/models/xamz-target-batch-get-item.ts` |

### batchWriteItem

- **Signature**: `batchWriteItem(request: Batch.BatchWriteItemRequest, options?: RequestOptions): ApiPromise<undefined, Batch.BatchWriteItemError>`
- **Wire**: `POST /#BatchWriteItem`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Batch.BatchWriteItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Batch.BatchWriteItemRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchWriteItem` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchWriteItem` | `xAmzTargetBatchWriteItemSchema` | `src/models/xamz-target-batch-write-item.ts` |

