<!-- Generated file — do not edit; regenerated with the SDK. -->

# Backups — operations

Accessor: `client.backups` · Source: `src/resources/backups.ts` · 8 operations · Request and error types: namespace `Backups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBackup

- **Signature**: `createBackup(request: Backups.CreateBackupRequest, options?: RequestOptions): ApiPromise<undefined, Backups.CreateBackupError>`
- **Wire**: `POST /#CreateBackup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Backups.CreateBackupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backups.CreateBackupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteBackup

- **Signature**: `deleteBackup(request: Backups.DeleteBackupRequest, options?: RequestOptions): ApiPromise<undefined, Backups.DeleteBackupError>`
- **Wire**: `POST /#DeleteBackup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Backups.DeleteBackupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backups.DeleteBackupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBackup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBackup` | `xAmzTargetDeleteBackupSchema` | `src/models/xamz-target-delete-backup.ts` |

### describeBackup

- **Signature**: `describeBackup(request: Backups.DescribeBackupRequest, options?: RequestOptions): ApiPromise<undefined, Backups.DescribeBackupError>`
- **Wire**: `POST /#DescribeBackup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Backups.DescribeBackupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backups.DescribeBackupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBackup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBackup` | `xAmzTargetDescribeBackupSchema` | `src/models/xamz-target-describe-backup.ts` |

### describeContinuousBackups

- **Signature**: `describeContinuousBackups(request: Backups.DescribeContinuousBackupsRequest, options?: RequestOptions): ApiPromise<undefined, Backups.DescribeContinuousBackupsError>`
- **Wire**: `POST /#DescribeContinuousBackups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Backups.DescribeContinuousBackupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backups.DescribeContinuousBackupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeContinuousBackups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeContinuousBackups` | `xAmzTargetDescribeContinuousBackupsSchema` | `src/models/xamz-target-describe-continuous-backups.ts` |

### listBackups

- **Signature**: `listBackups(request: Backups.ListBackupsRequest, options?: RequestOptions): ApiPromise<undefined, Backups.ListBackupsError>`
- **Wire**: `POST /#ListBackups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Backups.ListBackupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backups.ListBackupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBackups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBackups` | `xAmzTargetListBackupsSchema` | `src/models/xamz-target-list-backups.ts` |

### restoreTableFromBackup

- **Signature**: `restoreTableFromBackup(request: Backups.RestoreTableFromBackupRequest, options?: RequestOptions): ApiPromise<undefined, Backups.RestoreTableFromBackupError>`
- **Wire**: `POST /#RestoreTableFromBackup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Backups.RestoreTableFromBackupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backups.RestoreTableFromBackupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRestoreTableFromBackup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRestoreTableFromBackup` | `xAmzTargetRestoreTableFromBackupSchema` | `src/models/xamz-target-restore-table-from-backup.ts` |

### restoreTableToPointInTime

- **Signature**: `restoreTableToPointInTime(request: Backups.RestoreTableToPointInTimeRequest, options?: RequestOptions): ApiPromise<undefined, Backups.RestoreTableToPointInTimeError>`
- **Wire**: `POST /#RestoreTableToPointInTime`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Backups.RestoreTableToPointInTimeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backups.RestoreTableToPointInTimeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRestoreTableToPointInTime` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRestoreTableToPointInTime` | `xAmzTargetRestoreTableToPointInTimeSchema` | `src/models/xamz-target-restore-table-to-point-in-time.ts` |

### updateContinuousBackups

- **Signature**: `updateContinuousBackups(request: Backups.UpdateContinuousBackupsRequest, options?: RequestOptions): ApiPromise<undefined, Backups.UpdateContinuousBackupsError>`
- **Wire**: `POST /#UpdateContinuousBackups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Backups.UpdateContinuousBackupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backups.UpdateContinuousBackupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateContinuousBackups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateContinuousBackups` | `xAmzTargetUpdateContinuousBackupsSchema` | `src/models/xamz-target-update-continuous-backups.ts` |

