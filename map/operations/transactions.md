<!-- Generated file — do not edit; regenerated with the SDK. -->

# Transactions — operations

Accessor: `client.transactions` · Source: `src/resources/transactions.ts` · 3 operations · Request and error types: namespace `Transactions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### executeTransaction2

- **Signature**: `executeTransaction2(request: Transactions.ExecuteTransaction2Request, options?: RequestOptions): ApiPromise<undefined, Transactions.ExecuteTransaction2Error>`
- **Wire**: `POST /#ExecuteTransaction`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Transactions.ExecuteTransaction2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transactions.ExecuteTransaction2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExecuteTransaction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExecuteTransaction` | `xAmzTargetExecuteTransactionSchema` | `src/models/xamz-target-execute-transaction.ts` |

### transactGetItems2

- **Signature**: `transactGetItems2(request: Transactions.TransactGetItems2Request, options?: RequestOptions): ApiPromise<undefined, Transactions.TransactGetItems2Error>`
- **Wire**: `POST /#TransactGetItems`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Transactions.TransactGetItems2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transactions.TransactGetItems2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTransactGetItems` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTransactGetItems` | `xAmzTargetTransactGetItemsSchema` | `src/models/xamz-target-transact-get-items.ts` |

### transactWriteItems2

- **Signature**: `transactWriteItems2(request: Transactions.TransactWriteItems2Request, options?: RequestOptions): ApiPromise<undefined, Transactions.TransactWriteItems2Error>`
- **Wire**: `POST /#TransactWriteItems`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Transactions.TransactWriteItems2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Transactions.TransactWriteItems2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTransactWriteItems` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTransactWriteItems` | `xAmzTargetTransactWriteItemsSchema` | `src/models/xamz-target-transact-write-items.ts` |

