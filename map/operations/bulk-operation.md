<!-- Generated file — do not edit; regenerated with the SDK. -->

# BulkOperation — operations

Accessor: `client.bulkOperation` · Source: `src/resources/bulk-operation.ts` · 10 operations · Request and error types: namespace `BulkOperation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelBulkOperation

- **Signature**: `cancelBulkOperation(request: BulkOperation.CancelBulkOperationRequest, options?: RequestOptions): ApiPromise<undefined, BulkOperation.CancelBulkOperationError>`
- **Wire**: `POST /#CancelBulkOperation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `BulkOperation.CancelBulkOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkOperation.CancelBulkOperationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbBulkOperationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbBulkOperationApi` | `xAmzTargetAmazonDynamoDbBulkOperationApiSchema` | `src/models/xamz-target-amazon-dynamo-db-bulk-operation-api.ts` |

### decreaseReplicationFactor

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `decreaseReplicationFactor(request: BulkOperation.DecreaseReplicationFactorRequestParams, options?: RequestOptions): ApiPromise<undefined, BulkOperation.DecreaseReplicationFactorError>`
- **Wire**: `POST /#DecreaseReplicationFactor`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `BulkOperation.DecreaseReplicationFactorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkOperation.DecreaseReplicationFactorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDecreaseReplicationFactor` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDecreaseReplicationFactor` | `xAmzTargetDecreaseReplicationFactorSchema` | `src/models/xamz-target-decrease-replication-factor.ts` |

### describeBulkOperation

- **Signature**: `describeBulkOperation(request: BulkOperation.DescribeBulkOperationRequest, options?: RequestOptions): ApiPromise<undefined, BulkOperation.DescribeBulkOperationError>`
- **Wire**: `POST /#DescribeBulkOperation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `BulkOperation.DescribeBulkOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkOperation.DescribeBulkOperationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBulkOperation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBulkOperation` | `xAmzTargetDescribeBulkOperationSchema` | `src/models/xamz-target-describe-bulk-operation.ts` |

### increaseReplicationFactor

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `increaseReplicationFactor(request: BulkOperation.IncreaseReplicationFactorRequestParams, options?: RequestOptions): ApiPromise<undefined, BulkOperation.IncreaseReplicationFactorError>`
- **Wire**: `POST /#IncreaseReplicationFactor`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `BulkOperation.IncreaseReplicationFactorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkOperation.IncreaseReplicationFactorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetIncreaseReplicationFactor` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetIncreaseReplicationFactor` | `xAmzTargetIncreaseReplicationFactorSchema` | `src/models/xamz-target-increase-replication-factor.ts` |

### listBulkOperations

- **Signature**: `listBulkOperations(request: BulkOperation.ListBulkOperationsRequest, options?: RequestOptions): ApiPromise<undefined, BulkOperation.ListBulkOperationsError>`
- **Wire**: `POST /#ListBulkOperations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `BulkOperation.ListBulkOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkOperation.ListBulkOperationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBulkOperations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBulkOperations` | `xAmzTargetListBulkOperationsSchema` | `src/models/xamz-target-list-bulk-operations.ts` |

### query

- **Signature**: `query(request: BulkOperation.QueryRequest, options?: RequestOptions): ApiPromise<undefined, BulkOperation.QueryError>`
- **Wire**: `POST /#Query`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `BulkOperation.QueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkOperation.QueryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetQuery` | `xAmzTargetQuerySchema` | `src/models/xamz-target-query.ts` |

### rebootNode

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `rebootNode(request: BulkOperation.RebootNodeRequestParams, options?: RequestOptions): ApiPromise<undefined, BulkOperation.RebootNodeError>`
- **Wire**: `POST /#RebootNode`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `BulkOperation.RebootNodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkOperation.RebootNodeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRebootNode` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRebootNode` | `xAmzTargetRebootNodeSchema` | `src/models/xamz-target-reboot-node.ts` |

### scan

- **Signature**: `scan(request: BulkOperation.ScanRequest, options?: RequestOptions): ApiPromise<undefined, BulkOperation.ScanError>`
- **Wire**: `POST /#Scan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `BulkOperation.ScanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkOperation.ScanRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetScan` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetScan` | `xAmzTargetScanSchema` | `src/models/xamz-target-scan.ts` |

### transactGetItems

- **Signature**: `transactGetItems(request: BulkOperation.TransactGetItemsRequest, options?: RequestOptions): ApiPromise<undefined, BulkOperation.TransactGetItemsError>`
- **Wire**: `POST /#TransactGetItems`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `BulkOperation.TransactGetItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkOperation.TransactGetItemsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTransactGetItems` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTransactGetItems` | `xAmzTargetTransactGetItemsSchema` | `src/models/xamz-target-transact-get-items.ts` |

### transactWriteItems

- **Signature**: `transactWriteItems(request: BulkOperation.TransactWriteItemsRequest, options?: RequestOptions): ApiPromise<undefined, BulkOperation.TransactWriteItemsError>`
- **Wire**: `POST /#TransactWriteItems`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `BulkOperation.TransactWriteItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BulkOperation.TransactWriteItemsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTransactWriteItems` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTransactWriteItems` | `xAmzTargetTransactWriteItemsSchema` | `src/models/xamz-target-transact-write-items.ts` |

