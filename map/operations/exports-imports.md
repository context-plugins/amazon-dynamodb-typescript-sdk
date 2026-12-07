<!-- Generated file — do not edit; regenerated with the SDK. -->

# ExportsImports — operations

Accessor: `client.exportsImports` · Source: `src/resources/exports-imports.ts` · 6 operations · Request and error types: namespace `ExportsImports`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeExport

- **Signature**: `describeExport(request: ExportsImports.DescribeExportRequest, options?: RequestOptions): ApiPromise<undefined, ExportsImports.DescribeExportError>`
- **Wire**: `POST /#DescribeExport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ExportsImports.DescribeExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportsImports.DescribeExportRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeExport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeExport` | `xAmzTargetDescribeExportSchema` | `src/models/xamz-target-describe-export.ts` |

### describeImport

- **Signature**: `describeImport(request: ExportsImports.DescribeImportRequest, options?: RequestOptions): ApiPromise<undefined, ExportsImports.DescribeImportError>`
- **Wire**: `POST /#DescribeImport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ExportsImports.DescribeImportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportsImports.DescribeImportRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeImport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeImport` | `xAmzTargetDescribeImportSchema` | `src/models/xamz-target-describe-import.ts` |

### exportTableToPointInTime

- **Signature**: `exportTableToPointInTime(request: ExportsImports.ExportTableToPointInTimeRequest, options?: RequestOptions): ApiPromise<undefined, ExportsImports.ExportTableToPointInTimeError>`
- **Wire**: `POST /#ExportTableToPointInTime`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ExportsImports.ExportTableToPointInTimeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportsImports.ExportTableToPointInTimeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbExportsImportsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbExportsImportsApi` | `xAmzTargetAmazonDynamoDbExportsImportsApiSchema` | `src/models/xamz-target-amazon-dynamo-db-exports-imports-api.ts` |

### importTable

- **Signature**: `importTable(request: ExportsImports.ImportTableRequest, options?: RequestOptions): ApiPromise<undefined, ExportsImports.ImportTableError>`
- **Wire**: `POST /#ImportTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ExportsImports.ImportTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportsImports.ImportTableRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetImportTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetImportTable` | `xAmzTargetImportTableSchema` | `src/models/xamz-target-import-table.ts` |

### listExports

- **Signature**: `listExports(request: ExportsImports.ListExportsRequest, options?: RequestOptions): ApiPromise<undefined, ExportsImports.ListExportsError>`
- **Wire**: `POST /#ListExports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ExportsImports.ListExportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportsImports.ListExportsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListExports` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListExports` | `xAmzTargetListExportsSchema` | `src/models/xamz-target-list-exports.ts` |

### listImports

- **Signature**: `listImports(request: ExportsImports.ListImportsRequest, options?: RequestOptions): ApiPromise<undefined, ExportsImports.ListImportsError>`
- **Wire**: `POST /#ListImports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ExportsImports.ListImportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportsImports.ListImportsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListImports` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListImports` | `xAmzTargetListImportsSchema` | `src/models/xamz-target-list-imports.ts` |

