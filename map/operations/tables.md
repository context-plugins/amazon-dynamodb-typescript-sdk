<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tables — operations

Accessor: `client.tables` · Source: `src/resources/tables.ts` · 13 operations · Request and error types: namespace `Tables`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTable

- **Signature**: `createTable(request: Tables.CreateTableRequest, options?: RequestOptions): ApiPromise<undefined, Tables.CreateTableError>`
- **Wire**: `POST /#CreateTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.CreateTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.CreateTableRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbTablesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbTablesApi` | `xAmzTargetAmazonDynamoDbTablesApiSchema` | `src/models/xamz-target-amazon-dynamo-db-tables-api.ts` |

### deleteTable

- **Signature**: `deleteTable(request: Tables.DeleteTableRequest, options?: RequestOptions): ApiPromise<undefined, Tables.DeleteTableError>`
- **Wire**: `POST /#DeleteTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.DeleteTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.DeleteTableRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteTable` | `xAmzTargetDeleteTableSchema` | `src/models/xamz-target-delete-table.ts` |

### describeEndpoints

- **Signature**: `describeEndpoints(request: Tables.DescribeEndpointsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Tables.DescribeEndpointsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEndpoints` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEndpoints` | `xAmzTargetDescribeEndpointsSchema` | `src/models/xamz-target-describe-endpoints.ts` |

### describeLimits

- **Signature**: `describeLimits(request: Tables.DescribeLimitsRequest, options?: RequestOptions): ApiPromise<undefined, Tables.DescribeLimitsError>`
- **Wire**: `POST /#DescribeLimits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.DescribeLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.DescribeLimitsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeLimits` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeLimits` | `xAmzTargetDescribeLimitsSchema` | `src/models/xamz-target-describe-limits.ts` |

### describeTable

- **Signature**: `describeTable(request: Tables.DescribeTableRequest, options?: RequestOptions): ApiPromise<undefined, Tables.DescribeTableError>`
- **Wire**: `POST /#DescribeTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.DescribeTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.DescribeTableRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTable` | `xAmzTargetDescribeTableSchema` | `src/models/xamz-target-describe-table.ts` |

### describeTableReplicaAutoScaling

- **Signature**: `describeTableReplicaAutoScaling(request: Tables.DescribeTableReplicaAutoScalingRequest, options?: RequestOptions): ApiPromise<undefined, Tables.DescribeTableReplicaAutoScalingError>`
- **Wire**: `POST /#DescribeTableReplicaAutoScaling`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.DescribeTableReplicaAutoScalingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.DescribeTableReplicaAutoScalingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTableReplicaAutoScaling` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTableReplicaAutoScaling` | `xAmzTargetDescribeTableReplicaAutoScalingSchema` | `src/models/xamz-target-describe-table-replica-auto-scaling.ts` |

### exportTableToPointInTime2

- **Signature**: `exportTableToPointInTime2(request: Tables.ExportTableToPointInTime2Request, options?: RequestOptions): ApiPromise<undefined, Tables.ExportTableToPointInTime2Error>`
- **Wire**: `POST /#ExportTableToPointInTime`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.ExportTableToPointInTime2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.ExportTableToPointInTime2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExportTableToPointInTime` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExportTableToPointInTime` | `xAmzTargetExportTableToPointInTimeSchema` | `src/models/xamz-target-export-table-to-point-in-time.ts` |

### importTable2

- **Signature**: `importTable2(request: Tables.ImportTable2Request, options?: RequestOptions): ApiPromise<undefined, Tables.ImportTable2Error>`
- **Wire**: `POST /#ImportTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.ImportTable2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.ImportTable2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetImportTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetImportTable` | `xAmzTargetImportTableSchema` | `src/models/xamz-target-import-table.ts` |

### listTables

- **Signature**: `listTables(request: Tables.ListTablesRequest, options?: RequestOptions): ApiPromise<undefined, Tables.ListTablesError>`
- **Wire**: `POST /#ListTables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.ListTablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.ListTablesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTables` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTables` | `xAmzTargetListTablesSchema` | `src/models/xamz-target-list-tables.ts` |

### restoreTableFromBackup2

- **Signature**: `restoreTableFromBackup2(request: Tables.RestoreTableFromBackup2Request, options?: RequestOptions): ApiPromise<undefined, Tables.RestoreTableFromBackup2Error>`
- **Wire**: `POST /#RestoreTableFromBackup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.RestoreTableFromBackup2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.RestoreTableFromBackup2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRestoreTableFromBackup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRestoreTableFromBackup` | `xAmzTargetRestoreTableFromBackupSchema` | `src/models/xamz-target-restore-table-from-backup.ts` |

### restoreTableToPointInTime2

- **Signature**: `restoreTableToPointInTime2(request: Tables.RestoreTableToPointInTime2Request, options?: RequestOptions): ApiPromise<undefined, Tables.RestoreTableToPointInTime2Error>`
- **Wire**: `POST /#RestoreTableToPointInTime`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.RestoreTableToPointInTime2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.RestoreTableToPointInTime2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRestoreTableToPointInTime` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRestoreTableToPointInTime` | `xAmzTargetRestoreTableToPointInTimeSchema` | `src/models/xamz-target-restore-table-to-point-in-time.ts` |

### updateTable

- **Signature**: `updateTable(request: Tables.UpdateTableRequest, options?: RequestOptions): ApiPromise<undefined, Tables.UpdateTableError>`
- **Wire**: `POST /#UpdateTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.UpdateTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.UpdateTableRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTable` | `xAmzTargetUpdateTableSchema` | `src/models/xamz-target-update-table.ts` |

### updateTableReplicaAutoScaling

- **Signature**: `updateTableReplicaAutoScaling(request: Tables.UpdateTableReplicaAutoScalingRequest, options?: RequestOptions): ApiPromise<undefined, Tables.UpdateTableReplicaAutoScalingError>`
- **Wire**: `POST /#UpdateTableReplicaAutoScaling`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Tables.UpdateTableReplicaAutoScalingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tables.UpdateTableReplicaAutoScalingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTableReplicaAutoScaling` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTableReplicaAutoScaling` | `xAmzTargetUpdateTableReplicaAutoScalingSchema` | `src/models/xamz-target-update-table-replica-auto-scaling.ts` |

