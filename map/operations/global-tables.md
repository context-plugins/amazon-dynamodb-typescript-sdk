<!-- Generated file — do not edit; regenerated with the SDK. -->

# GlobalTables — operations

Accessor: `client.globalTables` · Source: `src/resources/global-tables.ts` · 6 operations · Request and error types: namespace `GlobalTables`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGlobalTable

- **Signature**: `createGlobalTable(request: GlobalTables.CreateGlobalTableRequest, options?: RequestOptions): ApiPromise<undefined, GlobalTables.CreateGlobalTableError>`
- **Wire**: `POST /#CreateGlobalTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `GlobalTables.CreateGlobalTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalTables.CreateGlobalTableRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbGlobalTablesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbGlobalTablesApi` | `xAmzTargetAmazonDynamoDbGlobalTablesApiSchema` | `src/models/xamz-target-amazon-dynamo-db-global-tables-api.ts` |

### describeGlobalTable

- **Signature**: `describeGlobalTable(request: GlobalTables.DescribeGlobalTableRequest, options?: RequestOptions): ApiPromise<undefined, GlobalTables.DescribeGlobalTableError>`
- **Wire**: `POST /#DescribeGlobalTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `GlobalTables.DescribeGlobalTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalTables.DescribeGlobalTableRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGlobalTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGlobalTable` | `xAmzTargetDescribeGlobalTableSchema` | `src/models/xamz-target-describe-global-table.ts` |

### describeGlobalTableSettings

- **Signature**: `describeGlobalTableSettings(request: GlobalTables.DescribeGlobalTableSettingsRequest, options?: RequestOptions): ApiPromise<undefined, GlobalTables.DescribeGlobalTableSettingsError>`
- **Wire**: `POST /#DescribeGlobalTableSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `GlobalTables.DescribeGlobalTableSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalTables.DescribeGlobalTableSettingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGlobalTableSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGlobalTableSettings` | `xAmzTargetDescribeGlobalTableSettingsSchema` | `src/models/xamz-target-describe-global-table-settings.ts` |

### listGlobalTables

- **Signature**: `listGlobalTables(request: GlobalTables.ListGlobalTablesRequest, options?: RequestOptions): ApiPromise<undefined, GlobalTables.ListGlobalTablesError>`
- **Wire**: `POST /#ListGlobalTables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `GlobalTables.ListGlobalTablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalTables.ListGlobalTablesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGlobalTables` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGlobalTables` | `xAmzTargetListGlobalTablesSchema` | `src/models/xamz-target-list-global-tables.ts` |

### updateGlobalTable

- **Signature**: `updateGlobalTable(request: GlobalTables.UpdateGlobalTableRequest, options?: RequestOptions): ApiPromise<undefined, GlobalTables.UpdateGlobalTableError>`
- **Wire**: `POST /#UpdateGlobalTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `GlobalTables.UpdateGlobalTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalTables.UpdateGlobalTableRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateGlobalTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateGlobalTable` | `xAmzTargetUpdateGlobalTableSchema` | `src/models/xamz-target-update-global-table.ts` |

### updateGlobalTableSettings

- **Signature**: `updateGlobalTableSettings(request: GlobalTables.UpdateGlobalTableSettingsRequest, options?: RequestOptions): ApiPromise<undefined, GlobalTables.UpdateGlobalTableSettingsError>`
- **Wire**: `POST /#UpdateGlobalTableSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `GlobalTables.UpdateGlobalTableSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalTables.UpdateGlobalTableSettingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateGlobalTableSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateGlobalTableSettings` | `xAmzTargetUpdateGlobalTableSettingsSchema` | `src/models/xamz-target-update-global-table-settings.ts` |

