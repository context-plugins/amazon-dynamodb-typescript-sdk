<!-- Generated file — do not edit; regenerated with the SDK. -->

# Queries — operations

Accessor: `client.queries` · Source: `src/resources/queries.ts` · 4 operations · Request and error types: namespace `Queries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### executeStatement

- **Signature**: `executeStatement(request: Queries.ExecuteStatementRequest, options?: RequestOptions): ApiPromise<undefined, Queries.ExecuteStatementError>`
- **Wire**: `POST /#ExecuteStatement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Queries.ExecuteStatementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queries.ExecuteStatementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbQueriesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbQueriesApi` | `xAmzTargetAmazonDynamoDbQueriesApiSchema` | `src/models/xamz-target-amazon-dynamo-db-queries-api.ts` |

### executeTransaction

- **Signature**: `executeTransaction(request: Queries.ExecuteTransactionRequest, options?: RequestOptions): ApiPromise<undefined, Queries.ExecuteTransactionError>`
- **Wire**: `POST /#ExecuteTransaction`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Queries.ExecuteTransactionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queries.ExecuteTransactionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExecuteTransaction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExecuteTransaction` | `xAmzTargetExecuteTransactionSchema` | `src/models/xamz-target-execute-transaction.ts` |

### query2

- **Signature**: `query2(request: Queries.Query2Request, options?: RequestOptions): ApiPromise<undefined, Queries.Query2Error>`
- **Wire**: `POST /#Query`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Queries.Query2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queries.Query2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetQuery` | `xAmzTargetQuerySchema` | `src/models/xamz-target-query.ts` |

### scan2

- **Signature**: `scan2(request: Queries.Scan2Request, options?: RequestOptions): ApiPromise<undefined, Queries.Scan2Error>`
- **Wire**: `POST /#Scan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Queries.Scan2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queries.Scan2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetScan` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetScan` | `xAmzTargetScanSchema` | `src/models/xamz-target-scan.ts` |

