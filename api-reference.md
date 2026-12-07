# Reference

> Source: [AmazonDynamodbClient](src/client.ts)

## Backups

> Source: [Backups](src/resources/backups.ts)

<details>
<summary><code>createBackup(request: Backups.CreateBackupRequest, options?: RequestOptions): ApiPromise&lt;undefined, Backups.CreateBackupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a backup for an existing table. Each time you create an on-demand backup, the entire table data is backed up. There is no limit to the number of on-demand backups that can be taken. When you create an on-demand backup, a time marker of the request is cataloged, and the backup is created asynchronously, by applying all changes until the time of the request to the last full table snapshot. Backup requests are processed instantaneously and become available for restore within minutes. You can call CreateBackup at a maximum rate of 50 times per second. All backups in DynamoDB work without consuming any provisioned throughput on the table. If you submit a backup request on 2018-12-14 at 14:25:00, the backup is guaranteed to contain all data committed to the table up to 14:24:00, and data committed after 14:26:00 will not be. The backup might contain data modifications made between 14:24:00 and 14:26:00. On-demand backup does not support causal consistency. Along with data, the following are also included on the backups: Global secondary indexes (GSIs) Local secondary indexes (LSIs) Streams Provisioned read and write capacity

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.backups.createBackup({ xAmzTarget: XAmzTarget.DynamoDb20120810CreateBackup });
} catch (err) {
  // TODO: Handle 'err' of type Backups.CreateBackupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backups
  .createBackup({ xAmzTarget: XAmzTarget.DynamoDb20120810CreateBackup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backups.createBackup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Backups.CreateBackupError](src/resources/backups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backups.createBackup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Backups.CreateBackupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBackup(request: Backups.DeleteBackupRequest, options?: RequestOptions): ApiPromise&lt;undefined, Backups.DeleteBackupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing backup of a table. You can call DeleteBackup at a maximum rate of 10 times per second.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.backups.deleteBackup({ xAmzTarget: XAmzTargetDeleteBackup.DynamoDb20120810DeleteBackup });
} catch (err) {
  // TODO: Handle 'err' of type Backups.DeleteBackupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backups
  .deleteBackup({ xAmzTarget: XAmzTargetDeleteBackup.DynamoDb20120810DeleteBackup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBackup](src/models/xamz-target-delete-backup.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backups.deleteBackup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Backups.DeleteBackupError](src/resources/backups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backups.deleteBackup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Backups.DeleteBackupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBackup(request: Backups.DescribeBackupRequest, options?: RequestOptions): ApiPromise&lt;undefined, Backups.DescribeBackupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes an existing backup of a table. You can call DescribeBackup at a maximum rate of 10 times per second.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.backups.describeBackup({
    xAmzTarget: XAmzTargetDescribeBackup.DynamoDb20120810DescribeBackup,
  });
} catch (err) {
  // TODO: Handle 'err' of type Backups.DescribeBackupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backups
  .describeBackup({ xAmzTarget: XAmzTargetDescribeBackup.DynamoDb20120810DescribeBackup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBackup](src/models/xamz-target-describe-backup.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backups.describeBackup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Backups.DescribeBackupError](src/resources/backups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backups.describeBackup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Backups.DescribeBackupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeContinuousBackups(request: Backups.DescribeContinuousBackupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Backups.DescribeContinuousBackupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks the status of continuous backups and point in time recovery on the specified table. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. After continuous backups and point in time recovery are enabled, you can restore to any point in time within EarliestRestorableDateTime and LatestRestorableDateTime. LatestRestorableDateTime is typically 5 minutes before the current time. You can restore your table to any point in time in the last 35 days. You can set the recovery period to any value between 1 and 35 days. You can call DescribeContinuousBackups at a maximum rate of 10 times per second.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.backups.describeContinuousBackups({
    xAmzTarget: XAmzTargetDescribeContinuousBackups.DynamoDb20120810DescribeContinuousBackups,
  });
} catch (err) {
  // TODO: Handle 'err' of type Backups.DescribeContinuousBackupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backups
  .describeContinuousBackups({
    xAmzTarget: XAmzTargetDescribeContinuousBackups.DynamoDb20120810DescribeContinuousBackups,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeContinuousBackups](src/models/xamz-target-describe-continuous-backups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backups.describeContinuousBackups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Backups.DescribeContinuousBackupsError](src/resources/backups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backups.describeContinuousBackups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Backups.DescribeContinuousBackupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBackups(request: Backups.ListBackupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Backups.ListBackupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List DynamoDB backups that are associated with an Amazon Web Services account and weren't made with Amazon Web Services Backup. To list these backups for a given table, specify TableName. ListBackups returns a paginated list of results with at most 1 MB worth of items in a page. You can also specify a maximum number of entries to be returned in a page. In the request, start time is inclusive, but end time is exclusive. Note that these boundaries are for the time at which the original backup was requested. You can call ListBackups a maximum of five times per second. If you want to retrieve the complete list of backups made with Amazon Web Services Backup, use the Amazon Web Services Backup list API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.backups.listBackups({ xAmzTarget: XAmzTargetListBackups.DynamoDb20120810ListBackups });
} catch (err) {
  // TODO: Handle 'err' of type Backups.ListBackupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backups
  .listBackups({ xAmzTarget: XAmzTargetListBackups.DynamoDb20120810ListBackups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBackups](src/models/xamz-target-list-backups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backups.listBackups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Backups.ListBackupsError](src/resources/backups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backups.listBackups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Backups.ListBackupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreTableFromBackup(request: Backups.RestoreTableFromBackupRequest, options?: RequestOptions): ApiPromise&lt;undefined, Backups.RestoreTableFromBackupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. You can call RestoreTableFromBackup at a maximum rate of 10 times per second. You must manually set up the following on the restored table: Auto scaling policies IAM policies Amazon CloudWatch metrics and alarms Tags Stream settings Time to Live (TTL) settings

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.backups.restoreTableFromBackup({
    xAmzTarget: XAmzTargetRestoreTableFromBackup.DynamoDb20120810RestoreTableFromBackup,
  });
} catch (err) {
  // TODO: Handle 'err' of type Backups.RestoreTableFromBackupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backups
  .restoreTableFromBackup({
    xAmzTarget: XAmzTargetRestoreTableFromBackup.DynamoDb20120810RestoreTableFromBackup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRestoreTableFromBackup](src/models/xamz-target-restore-table-from-backup.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backups.restoreTableFromBackup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Backups.RestoreTableFromBackupError](src/resources/backups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backups.restoreTableFromBackup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Backups.RestoreTableFromBackupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreTableToPointInTime(request: Backups.RestoreTableToPointInTimeRequest, options?: RequestOptions): ApiPromise&lt;undefined, Backups.RestoreTableToPointInTimeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restores the specified table to the specified point in time within EarliestRestorableDateTime and LatestRestorableDateTime. You can restore your table to any point in time in the last 35 days. You can set the recovery period to any value between 1 and 35 days. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. When you restore using point in time recovery, DynamoDB restores your table data to the state based on the selected date and time (day:hour:minute:second) to a new table. Along with data, the following are also included on the new restored table using point in time recovery: Global secondary indexes (GSIs) Local secondary indexes (LSIs) Provisioned read and write capacity Encryption settings All these settings come from the current settings of the source table at the time of restore. You must manually set up the following on the restored table: Auto scaling policies IAM policies Amazon CloudWatch metrics and alarms Tags Stream settings Time to Live (TTL) settings Point in time recovery settings

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.backups.restoreTableToPointInTime({
    xAmzTarget: XAmzTargetRestoreTableToPointInTime.DynamoDb20120810RestoreTableToPointInTime,
  });
} catch (err) {
  // TODO: Handle 'err' of type Backups.RestoreTableToPointInTimeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backups
  .restoreTableToPointInTime({
    xAmzTarget: XAmzTargetRestoreTableToPointInTime.DynamoDb20120810RestoreTableToPointInTime,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRestoreTableToPointInTime](src/models/xamz-target-restore-table-to-point-in-time.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backups.restoreTableToPointInTime(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Backups.RestoreTableToPointInTimeError](src/resources/backups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backups.restoreTableToPointInTime(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Backups.RestoreTableToPointInTimeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContinuousBackups(request: Backups.UpdateContinuousBackupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Backups.UpdateContinuousBackupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

UpdateContinuousBackups enables or disables point in time recovery for the specified table. A successful UpdateContinuousBackups call returns the current ContinuousBackupsDescription. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. Once continuous backups and point in time recovery are enabled, you can restore to any point in time within EarliestRestorableDateTime and LatestRestorableDateTime. LatestRestorableDateTime is typically 5 minutes before the current time. You can restore your table to any point in time in the last 35 days. You can set the RecoveryPeriodInDays to any value between 1 and 35 days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.backups.updateContinuousBackups({
    xAmzTarget: XAmzTargetUpdateContinuousBackups.DynamoDb20120810UpdateContinuousBackups,
  });
} catch (err) {
  // TODO: Handle 'err' of type Backups.UpdateContinuousBackupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backups
  .updateContinuousBackups({
    xAmzTarget: XAmzTargetUpdateContinuousBackups.DynamoDb20120810UpdateContinuousBackups,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateContinuousBackups](src/models/xamz-target-update-continuous-backups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backups.updateContinuousBackups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Backups.UpdateContinuousBackupsError](src/resources/backups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backups.updateContinuousBackups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Backups.UpdateContinuousBackupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Batch

> Source: [Batch](src/resources/batch.ts)

<details>
<summary><code>batchExecuteStatement(request: Batch.BatchExecuteStatementRequest, options?: RequestOptions): ApiPromise&lt;undefined, Batch.BatchExecuteStatementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation allows you to perform batch reads or writes on data stored in DynamoDB, using PartiQL. Each read statement in a BatchExecuteStatement must specify an equality condition on all key attributes. This enforces that each SELECT statement in a batch returns at most a single item. For more information, see Running batch operations with PartiQL for DynamoDB . The entire batch must consist of either read statements or write statements, you cannot mix both in one batch. A HTTP 200 response does not mean that all statements in the BatchExecuteStatement succeeded. Error details for individual statements can be found under the Error field of the BatchStatementResponse for each statement.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.batch.batchExecuteStatement({
    xAmzTarget: XAmzTargetAmazonDynamoDbBatchApi.DynamoDb20120810BatchExecuteStatement,
  });
} catch (err) {
  // TODO: Handle 'err' of type Batch.BatchExecuteStatementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batch
  .batchExecuteStatement({
    xAmzTarget: XAmzTargetAmazonDynamoDbBatchApi.DynamoDb20120810BatchExecuteStatement,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbBatchApi](src/models/xamz-target-amazon-dynamo-db-batch-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batch.batchExecuteStatement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Batch.BatchExecuteStatementError](src/resources/batch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batch.batchExecuteStatement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Batch.BatchExecuteStatementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetItem(request: Batch.BatchGetItemRequest, options?: RequestOptions): ApiPromise&lt;undefined, Batch.BatchGetItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The BatchGetItem operation returns the attributes of one or more items from one or more tables. You identify requested items by primary key. A single operation can retrieve up to 16 MB of data, which can contain as many as 100 items. BatchGetItem returns a partial result if the response size limit is exceeded, the table's provisioned throughput is exceeded, more than 1MB per partition is requested, or an internal processing failure occurs. If a partial result is returned, the operation returns a value for UnprocessedKeys. You can use this value to retry the operation starting with the next item to get. If you request more than 100 items, BatchGetItem returns a ValidationException with the message "Too many items requested for the BatchGetItem call." For example, if you ask to retrieve 100 items, but each individual item is 300 KB in size, the system returns 52 items (so as not to exceed the 16 MB limit). It also returns an appropriate UnprocessedKeys value so you can get the next page of results. If desired, your application can include its own logic to assemble the pages of results into one dataset. If none of the items can be processed due to insufficient provisioned throughput o

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.batch.batchGetItem({ xAmzTarget: XAmzTargetBatchGetItem.DynamoDb20120810BatchGetItem });
} catch (err) {
  // TODO: Handle 'err' of type Batch.BatchGetItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batch
  .batchGetItem({ xAmzTarget: XAmzTargetBatchGetItem.DynamoDb20120810BatchGetItem })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchGetItem](src/models/xamz-target-batch-get-item.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batch.batchGetItem(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Batch.BatchGetItemError](src/resources/batch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batch.batchGetItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Batch.BatchGetItemError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchWriteItem(request: Batch.BatchWriteItemRequest, options?: RequestOptions): ApiPromise&lt;undefined, Batch.BatchWriteItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The BatchWriteItem operation puts or deletes multiple items in one or more tables. A single call to BatchWriteItem can transmit up to 16MB of data over the network, consisting of up to 25 item put or delete operations. While individual items can be up to 400 KB once stored, it's important to note that an item's representation might be greater than 400KB while being sent in DynamoDB's JSON format for the API call. For more details on this distinction, see Naming Rules and Data Types. BatchWriteItem cannot update items. If you perform a BatchWriteItem operation on an existing item, that item's values will be overwritten by the operation and it will appear like it was updated. To update items, we recommend you use the UpdateItem action. The individual PutItem and DeleteItem operations specified in BatchWriteItem are atomic; however BatchWriteItem as a whole is not. If any requested operations fail because the table's provisioned throughput is exceeded or an internal processing failure occurs, the failed operations are returned in the UnprocessedItems response parameter. You can investigate and optionally resend the requests. Typically, you would call BatchWriteItem in a loop. Each ite

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.batch.batchWriteItem({ xAmzTarget: XAmzTargetBatchWriteItem.DynamoDb20120810BatchWriteItem });
} catch (err) {
  // TODO: Handle 'err' of type Batch.BatchWriteItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batch
  .batchWriteItem({ xAmzTarget: XAmzTargetBatchWriteItem.DynamoDb20120810BatchWriteItem })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchWriteItem](src/models/xamz-target-batch-write-item.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batch.batchWriteItem(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Batch.BatchWriteItemError](src/resources/batch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batch.batchWriteItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Batch.BatchWriteItemError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BulkOperation

> Source: [BulkOperation](src/resources/bulk-operation.ts)

<details>
<summary><code>cancelBulkOperation(request: BulkOperation.CancelBulkOperationRequest, options?: RequestOptions): ApiPromise&lt;undefined, BulkOperation.CancelBulkOperationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an in-progress bulk operation asynchronously. Cancellation doesn't remove items that the operation has already written. Use DescribeBulkOperation to monitor the operation until it reaches a terminal status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.bulkOperation.cancelBulkOperation({
    xAmzTarget: XAmzTargetAmazonDynamoDbBulkOperationApi.DynamoDb20120810CancelBulkOperation,
  });
} catch (err) {
  // TODO: Handle 'err' of type BulkOperation.CancelBulkOperationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkOperation
  .cancelBulkOperation({
    xAmzTarget: XAmzTargetAmazonDynamoDbBulkOperationApi.DynamoDb20120810CancelBulkOperation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbBulkOperationApi](src/models/xamz-target-amazon-dynamo-db-bulk-operation-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkOperation.cancelBulkOperation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BulkOperation.CancelBulkOperationError](src/resources/bulk-operation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkOperation.cancelBulkOperation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BulkOperation.CancelBulkOperationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>decreaseReplicationFactor(request: BulkOperation.DecreaseReplicationFactorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BulkOperation.DecreaseReplicationFactorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more nodes from a DAX cluster. You cannot use DecreaseReplicationFactor to remove the last node in a DAX cluster. If you need to do this, use DeleteCluster instead.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.bulkOperation.decreaseReplicationFactor({
    xAmzTarget: XAmzTargetDecreaseReplicationFactor.AmazonDaxv3DecreaseReplicationFactor,
  });
} catch (err) {
  // TODO: Handle 'err' of type BulkOperation.DecreaseReplicationFactorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkOperation
  .decreaseReplicationFactor({
    xAmzTarget: XAmzTargetDecreaseReplicationFactor.AmazonDaxv3DecreaseReplicationFactor,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDecreaseReplicationFactor](src/models/xamz-target-decrease-replication-factor.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkOperation.decreaseReplicationFactor(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BulkOperation.DecreaseReplicationFactorError](src/resources/bulk-operation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkOperation.decreaseReplicationFactor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BulkOperation.DecreaseReplicationFactorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBulkOperation(request: BulkOperation.DescribeBulkOperationRequest, options?: RequestOptions): ApiPromise&lt;undefined, BulkOperation.DescribeBulkOperationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified bulk operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.bulkOperation.describeBulkOperation({
    xAmzTarget: XAmzTargetDescribeBulkOperation.DynamoDb20120810DescribeBulkOperation,
  });
} catch (err) {
  // TODO: Handle 'err' of type BulkOperation.DescribeBulkOperationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkOperation
  .describeBulkOperation({
    xAmzTarget: XAmzTargetDescribeBulkOperation.DynamoDb20120810DescribeBulkOperation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBulkOperation](src/models/xamz-target-describe-bulk-operation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkOperation.describeBulkOperation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BulkOperation.DescribeBulkOperationError](src/resources/bulk-operation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkOperation.describeBulkOperation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BulkOperation.DescribeBulkOperationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>increaseReplicationFactor(request: BulkOperation.IncreaseReplicationFactorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BulkOperation.IncreaseReplicationFactorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more nodes to a DAX cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.bulkOperation.increaseReplicationFactor({
    xAmzTarget: XAmzTargetIncreaseReplicationFactor.AmazonDaxv3IncreaseReplicationFactor,
  });
} catch (err) {
  // TODO: Handle 'err' of type BulkOperation.IncreaseReplicationFactorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkOperation
  .increaseReplicationFactor({
    xAmzTarget: XAmzTargetIncreaseReplicationFactor.AmazonDaxv3IncreaseReplicationFactor,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetIncreaseReplicationFactor](src/models/xamz-target-increase-replication-factor.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkOperation.increaseReplicationFactor(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BulkOperation.IncreaseReplicationFactorError](src/resources/bulk-operation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkOperation.increaseReplicationFactor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BulkOperation.IncreaseReplicationFactorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBulkOperations(request: BulkOperation.ListBulkOperationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, BulkOperation.ListBulkOperationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists bulk operations that started within the past 90 days for the current Amazon Web Services account and Amazon Web Services Region, with the most recent operations first. Results are paginated. Use the NextToken parameter to retrieve additional results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.bulkOperation.listBulkOperations({
    xAmzTarget: XAmzTargetListBulkOperations.DynamoDb20120810ListBulkOperations,
  });
} catch (err) {
  // TODO: Handle 'err' of type BulkOperation.ListBulkOperationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkOperation
  .listBulkOperations({ xAmzTarget: XAmzTargetListBulkOperations.DynamoDb20120810ListBulkOperations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBulkOperations](src/models/xamz-target-list-bulk-operations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkOperation.listBulkOperations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BulkOperation.ListBulkOperationsError](src/resources/bulk-operation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkOperation.listBulkOperations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BulkOperation.ListBulkOperationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>query(request: BulkOperation.QueryRequest, options?: RequestOptions): ApiPromise&lt;undefined, BulkOperation.QueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You must provide the name of the partition key attribute and a single value for that attribute. Query returns all items with that partition key value. Optionally, you can provide a sort key attribute and use a comparison operator to refine the search results. Use the KeyConditionExpression parameter to provide a specific value for the partition key. The Query operation will return all of the items from the table or index with that partition key value. You can optionally narrow the scope of the Query operation by specifying a sort key value and a comparison operator in KeyConditionExpression. To further refine the Query results, you can optionally provide a FilterExpression. A FilterExpression determines which items within the results should be returned to you. All of the other results are discarded. A Query operation always returns a result set. If no matching items are found, the result set will be empty. Queries that do not return results consume the minimum number of read capacity units for that type of read operation. DynamoDB calculates the number of read capacity units consumed based on item size, not on the amount of data that is returned to an application. The number of cap

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.bulkOperation.query({ xAmzTarget: XAmzTargetQuery.DynamoDb20120810Query });
} catch (err) {
  // TODO: Handle 'err' of type BulkOperation.QueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkOperation
  .query({ xAmzTarget: XAmzTargetQuery.DynamoDb20120810Query })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetQuery](src/models/xamz-target-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkOperation.query(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BulkOperation.QueryError](src/resources/bulk-operation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkOperation.query(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BulkOperation.QueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootNode(request: BulkOperation.RebootNodeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BulkOperation.RebootNodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reboots a single node of a DAX cluster. The reboot action takes place as soon as possible. During the reboot, the node status is set to REBOOTING. RebootNode restarts the DAX engine process and does not remove the contents of the cache.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.bulkOperation.rebootNode({ xAmzTarget: XAmzTargetRebootNode.AmazonDaxv3RebootNode });
} catch (err) {
  // TODO: Handle 'err' of type BulkOperation.RebootNodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkOperation
  .rebootNode({ xAmzTarget: XAmzTargetRebootNode.AmazonDaxv3RebootNode })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRebootNode](src/models/xamz-target-reboot-node.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkOperation.rebootNode(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BulkOperation.RebootNodeError](src/resources/bulk-operation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkOperation.rebootNode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BulkOperation.RebootNodeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>scan(request: BulkOperation.ScanRequest, options?: RequestOptions): ApiPromise&lt;undefined, BulkOperation.ScanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The Scan operation returns one or more items and item attributes by accessing every item in a table or a secondary index. To have DynamoDB return fewer items, you can provide a FilterExpression operation. If the total size of scanned items exceeds the maximum dataset size limit of 1 MB, the scan completes and results are returned to the user. The LastEvaluatedKey value is also returned and the requestor can use the LastEvaluatedKey to continue the scan in a subsequent operation. Each scan response also includes number of items that were scanned (ScannedCount) as part of the request. If using a FilterExpression, a scan result can result in no items meeting the criteria and the Count will result in zero. If you did not use a FilterExpression in the scan request, then Count is the same as ScannedCount. Count and ScannedCount only return the count of items specific to a single scan request and, unless the table is less than 1MB, do not represent the total number of items in the table. A single Scan operation first reads up to the maximum number of items set (if using the Limit parameter) or a maximum of 1 MB of data and then applies any filtering to the results if a FilterExpression is

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.bulkOperation.scan({ xAmzTarget: XAmzTargetScan.DynamoDb20120810Scan });
} catch (err) {
  // TODO: Handle 'err' of type BulkOperation.ScanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkOperation
  .scan({ xAmzTarget: XAmzTargetScan.DynamoDb20120810Scan })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetScan](src/models/xamz-target-scan.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkOperation.scan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BulkOperation.ScanError](src/resources/bulk-operation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkOperation.scan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BulkOperation.ScanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>transactGetItems(request: BulkOperation.TransactGetItemsRequest, options?: RequestOptions): ApiPromise&lt;undefined, BulkOperation.TransactGetItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

TransactGetItems is a synchronous operation that atomically retrieves multiple items from one or more tables (but not from indexes) in a single account and Region. A TransactGetItems call can contain up to 100 TransactGetItem objects, each of which contains a Get structure that specifies an item to retrieve from a table in the account and Region. A call to TransactGetItems cannot retrieve items from tables in more than one Amazon Web Services account or Region. The aggregate size of the items in the transaction cannot exceed 4 MB. DynamoDB rejects the entire TransactGetItems request if any of the following is true: A conflicting operation is in the process of updating an item to be read. There is insufficient provisioned capacity for the transaction to be completed. There is a user error, such as an invalid data format. The aggregate size of the items in the transaction exceeded 4 MB.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.bulkOperation.transactGetItems({
    xAmzTarget: XAmzTargetTransactGetItems.DynamoDb20120810TransactGetItems,
  });
} catch (err) {
  // TODO: Handle 'err' of type BulkOperation.TransactGetItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkOperation
  .transactGetItems({ xAmzTarget: XAmzTargetTransactGetItems.DynamoDb20120810TransactGetItems })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTransactGetItems](src/models/xamz-target-transact-get-items.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkOperation.transactGetItems(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BulkOperation.TransactGetItemsError](src/resources/bulk-operation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkOperation.transactGetItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BulkOperation.TransactGetItemsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>transactWriteItems(request: BulkOperation.TransactWriteItemsRequest, options?: RequestOptions): ApiPromise&lt;undefined, BulkOperation.TransactWriteItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

TransactWriteItems is a synchronous write operation that groups up to 100 action requests. These actions can target items in different tables, but not in different Amazon Web Services accounts or Regions, and no two actions can target the same item. For example, you cannot both ConditionCheck and Update the same item. The aggregate size of the items in the transaction cannot exceed 4 MB. The actions are completed atomically so that either all of them succeed, or all of them fail. They are defined by the following objects: Put — Initiates a PutItem operation to write a new item. This structure specifies the primary key of the item to be written, the name of the table to write it in, an optional condition expression that must be satisfied for the write to succeed, a list of the item's attributes, and a field indicating whether to retrieve the item's attributes if the condition is not met. Update — Initiates an UpdateItem operation to update an existing item. This structure specifies the primary key of the item to be updated, the name of the table where it resides, an optional condition expression that must be satisfied for the update to succeed, an expression that defines one or more

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.bulkOperation.transactWriteItems({
    xAmzTarget: XAmzTargetTransactWriteItems.DynamoDb20120810TransactWriteItems,
  });
} catch (err) {
  // TODO: Handle 'err' of type BulkOperation.TransactWriteItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bulkOperation
  .transactWriteItems({ xAmzTarget: XAmzTargetTransactWriteItems.DynamoDb20120810TransactWriteItems })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTransactWriteItems](src/models/xamz-target-transact-write-items.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bulkOperation.transactWriteItems(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BulkOperation.TransactWriteItemsError](src/resources/bulk-operation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.bulkOperation.transactWriteItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BulkOperation.TransactWriteItemsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ClusterApi

> Source: [ClusterApi](src/resources/cluster-api.ts)

<details>
<summary><code>createCluster(request: ClusterApi.CreateClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ClusterApi.CreateClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a DAX cluster. All nodes in the cluster run the same DAX caching software.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusterApi.createCluster({
    xAmzTarget: XAmzTargetAmazonDynamoDbClusterApi.AmazonDaxv3CreateCluster,
  });
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.CreateClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi
  .createCluster({ xAmzTarget: XAmzTargetAmazonDynamoDbClusterApi.AmazonDaxv3CreateCluster })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbClusterApi](src/models/xamz-target-amazon-dynamo-db-cluster-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.createCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ClusterApi.CreateClusterError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.createCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ClusterApi.CreateClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCluster(request: ClusterApi.DeleteClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ClusterApi.DeleteClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a previously provisioned DAX cluster. DeleteCluster deletes all associated nodes, node endpoints and the DAX cluster itself. When you receive a successful response from this action, DAX immediately begins deleting the cluster; you cannot cancel or revert this action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusterApi.deleteCluster({ xAmzTarget: XAmzTargetDeleteCluster.AmazonDaxv3DeleteCluster });
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.DeleteClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi
  .deleteCluster({ xAmzTarget: XAmzTargetDeleteCluster.AmazonDaxv3DeleteCluster })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCluster](src/models/xamz-target-delete-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.deleteCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ClusterApi.DeleteClusterError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.deleteCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ClusterApi.DeleteClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeClusters(request: ClusterApi.DescribeClustersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ClusterApi.DescribeClustersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about all provisioned DAX clusters if no cluster identifier is specified, or about a specific DAX cluster if a cluster identifier is supplied. If the cluster is in the CREATING state, only cluster level information will be displayed until all of the nodes are successfully provisioned. If the cluster is in the DELETING state, only cluster level information will be displayed. If nodes are currently being added to the DAX cluster, node endpoint information and creation time for the additional nodes will not be displayed until they are completely provisioned. When the DAX cluster state is available, the cluster is ready for use. If nodes are currently being removed from the DAX cluster, no endpoint information for the removed nodes is displayed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusterApi.describeClusters({
    xAmzTarget: XAmzTargetDescribeClusters.AmazonDaxv3DescribeClusters,
  });
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.DescribeClustersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi
  .describeClusters({ xAmzTarget: XAmzTargetDescribeClusters.AmazonDaxv3DescribeClusters })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeClusters](src/models/xamz-target-describe-clusters.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.describeClusters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ClusterApi.DescribeClustersError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.describeClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ClusterApi.DescribeClustersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCluster(request: ClusterApi.UpdateClusterRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ClusterApi.UpdateClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the settings for a DAX cluster. You can use this action to change one or more cluster configuration parameters by specifying the parameters and the new values.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusterApi.updateCluster({ xAmzTarget: XAmzTargetUpdateCluster.AmazonDaxv3UpdateCluster });
} catch (err) {
  // TODO: Handle 'err' of type ClusterApi.UpdateClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusterApi
  .updateCluster({ xAmzTarget: XAmzTargetUpdateCluster.AmazonDaxv3UpdateCluster })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateCluster](src/models/xamz-target-update-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusterApi.updateCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ClusterApi.UpdateClusterError](src/resources/cluster-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusterApi.updateCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ClusterApi.UpdateClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ContributorInsights

> Source: [ContributorInsights](src/resources/contributor-insights.ts)

<details>
<summary><code>describeContributorInsights(request: ContributorInsights.DescribeContributorInsightsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContributorInsights.DescribeContributorInsightsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about contributor insights for a given table or global secondary index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contributorInsights.describeContributorInsights({
    xAmzTarget: XAmzTargetAmazonDynamoDbContributorInsightsApi.DynamoDb20120810DescribeContributorInsights,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContributorInsights.DescribeContributorInsightsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contributorInsights
  .describeContributorInsights({
    xAmzTarget: XAmzTargetAmazonDynamoDbContributorInsightsApi.DynamoDb20120810DescribeContributorInsights,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbContributorInsightsApi](src/models/xamz-target-amazon-dynamo-db-contributor-insights-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contributorInsights.describeContributorInsights(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContributorInsights.DescribeContributorInsightsError](src/resources/contributor-insights.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contributorInsights.describeContributorInsights(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContributorInsights.DescribeContributorInsightsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContributorInsights(request: ContributorInsights.ListContributorInsightsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContributorInsights.ListContributorInsightsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of ContributorInsightsSummary for a table and all its global secondary indexes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contributorInsights.listContributorInsights({
    xAmzTarget: XAmzTargetListContributorInsights.DynamoDb20120810ListContributorInsights,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContributorInsights.ListContributorInsightsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contributorInsights
  .listContributorInsights({
    xAmzTarget: XAmzTargetListContributorInsights.DynamoDb20120810ListContributorInsights,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContributorInsights](src/models/xamz-target-list-contributor-insights.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contributorInsights.listContributorInsights(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContributorInsights.ListContributorInsightsError](src/resources/contributor-insights.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contributorInsights.listContributorInsights(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContributorInsights.ListContributorInsightsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContributorInsights(request: ContributorInsights.UpdateContributorInsightsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ContributorInsights.UpdateContributorInsightsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status for contributor insights for a specific table or index. CloudWatch Contributor Insights for DynamoDB graphs display the partition key and (if applicable) sort key of frequently accessed items and frequently throttled items in plaintext. If you require the use of Amazon Web Services Key Management Service (KMS) to encrypt this table’s partition key and sort key data with an Amazon Web Services managed key or customer managed key, you should not enable CloudWatch Contributor Insights for DynamoDB for this table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contributorInsights.updateContributorInsights({
    xAmzTarget: XAmzTargetUpdateContributorInsights.DynamoDb20120810UpdateContributorInsights,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContributorInsights.UpdateContributorInsightsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contributorInsights
  .updateContributorInsights({
    xAmzTarget: XAmzTargetUpdateContributorInsights.DynamoDb20120810UpdateContributorInsights,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateContributorInsights](src/models/xamz-target-update-contributor-insights.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contributorInsights.updateContributorInsights(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContributorInsights.UpdateContributorInsightsError](src/resources/contributor-insights.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contributorInsights.updateContributorInsights(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContributorInsights.UpdateContributorInsightsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ExportsImports

> Source: [ExportsImports](src/resources/exports-imports.ts)

<details>
<summary><code>describeExport(request: ExportsImports.DescribeExportRequest, options?: RequestOptions): ApiPromise&lt;undefined, ExportsImports.DescribeExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes an existing table export.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportsImports.describeExport({
    xAmzTarget: XAmzTargetDescribeExport.DynamoDb20120810DescribeExport,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExportsImports.DescribeExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportsImports
  .describeExport({ xAmzTarget: XAmzTargetDescribeExport.DynamoDb20120810DescribeExport })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeExport](src/models/xamz-target-describe-export.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportsImports.describeExport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportsImports.DescribeExportError](src/resources/exports-imports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportsImports.describeExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportsImports.DescribeExportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeImport(request: ExportsImports.DescribeImportRequest, options?: RequestOptions): ApiPromise&lt;undefined, ExportsImports.DescribeImportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Represents the properties of the import.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportsImports.describeImport({
    xAmzTarget: XAmzTargetDescribeImport.DynamoDb20120810DescribeImport,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExportsImports.DescribeImportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportsImports
  .describeImport({ xAmzTarget: XAmzTargetDescribeImport.DynamoDb20120810DescribeImport })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeImport](src/models/xamz-target-describe-import.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportsImports.describeImport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportsImports.DescribeImportError](src/resources/exports-imports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportsImports.describeImport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportsImports.DescribeImportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportTableToPointInTime(request: ExportsImports.ExportTableToPointInTimeRequest, options?: RequestOptions): ApiPromise&lt;undefined, ExportsImports.ExportTableToPointInTimeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you can export data from any time within the point in time recovery window.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportsImports.exportTableToPointInTime({
    xAmzTarget: XAmzTargetAmazonDynamoDbExportsImportsApi.DynamoDb20120810ExportTableToPointInTime,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExportsImports.ExportTableToPointInTimeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportsImports
  .exportTableToPointInTime({
    xAmzTarget: XAmzTargetAmazonDynamoDbExportsImportsApi.DynamoDb20120810ExportTableToPointInTime,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbExportsImportsApi](src/models/xamz-target-amazon-dynamo-db-exports-imports-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportsImports.exportTableToPointInTime(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportsImports.ExportTableToPointInTimeError](src/resources/exports-imports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportsImports.exportTableToPointInTime(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportsImports.ExportTableToPointInTimeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importTable(request: ExportsImports.ImportTableRequest, options?: RequestOptions): ApiPromise&lt;undefined, ExportsImports.ImportTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports table data from an S3 bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportsImports.importTable({ xAmzTarget: XAmzTargetImportTable.DynamoDb20120810ImportTable });
} catch (err) {
  // TODO: Handle 'err' of type ExportsImports.ImportTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportsImports
  .importTable({ xAmzTarget: XAmzTargetImportTable.DynamoDb20120810ImportTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetImportTable](src/models/xamz-target-import-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportsImports.importTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportsImports.ImportTableError](src/resources/exports-imports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportsImports.importTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportsImports.ImportTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExports(request: ExportsImports.ListExportsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ExportsImports.ListExportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists completed exports within the past 90 days, in reverse alphanumeric order of ExportArn.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportsImports.listExports({ xAmzTarget: XAmzTargetListExports.DynamoDb20120810ListExports });
} catch (err) {
  // TODO: Handle 'err' of type ExportsImports.ListExportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportsImports
  .listExports({ xAmzTarget: XAmzTargetListExports.DynamoDb20120810ListExports })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListExports](src/models/xamz-target-list-exports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportsImports.listExports(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportsImports.ListExportsError](src/resources/exports-imports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportsImports.listExports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportsImports.ListExportsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listImports(request: ExportsImports.ListImportsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ExportsImports.ListImportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists completed imports within the past 90 days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportsImports.listImports({ xAmzTarget: XAmzTargetListImports.DynamoDb20120810ListImports });
} catch (err) {
  // TODO: Handle 'err' of type ExportsImports.ListImportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportsImports
  .listImports({ xAmzTarget: XAmzTargetListImports.DynamoDb20120810ListImports })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListImports](src/models/xamz-target-list-imports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportsImports.listImports(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportsImports.ListImportsError](src/resources/exports-imports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportsImports.listImports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportsImports.ListImportsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GlobalTables

> Source: [GlobalTables](src/resources/global-tables.ts)

<details>
<summary><code>createGlobalTable(request: GlobalTables.CreateGlobalTableRequest, options?: RequestOptions): ApiPromise&lt;undefined, GlobalTables.CreateGlobalTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a global table from an existing table. A global table creates a replication relationship between two or more DynamoDB tables with the same table name in the provided Regions. This documentation is for version 2017.11.29 (Legacy) of global tables, which should be avoided for new global tables. Customers should use Global Tables version 2019.11.21 (Current) when possible, because it provides greater flexibility, higher efficiency, and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you're using, see Determining the global table version you are using. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see Upgrading global tables. If you want to add a new replica table to a global table, each of the following conditions must be true: The table must have the same primary key as all of the other replicas. The table must have the same name as all of the other replicas. The table must have DynamoDB Streams enabled, with the stream containing both the new and the old images of the item. None of the replica tables in the global table can contain any data. If global secondary indexes are specified, then 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.globalTables.createGlobalTable({
    xAmzTarget: XAmzTargetAmazonDynamoDbGlobalTablesApi.DynamoDb20120810CreateGlobalTable,
  });
} catch (err) {
  // TODO: Handle 'err' of type GlobalTables.CreateGlobalTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalTables
  .createGlobalTable({
    xAmzTarget: XAmzTargetAmazonDynamoDbGlobalTablesApi.DynamoDb20120810CreateGlobalTable,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbGlobalTablesApi](src/models/xamz-target-amazon-dynamo-db-global-tables-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalTables.createGlobalTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GlobalTables.CreateGlobalTableError](src/resources/global-tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalTables.createGlobalTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GlobalTables.CreateGlobalTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGlobalTable(request: GlobalTables.DescribeGlobalTableRequest, options?: RequestOptions): ApiPromise&lt;undefined, GlobalTables.DescribeGlobalTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the specified global table. This documentation is for version 2017.11.29 (Legacy) of global tables, which should be avoided for new global tables. Customers should use Global Tables version 2019.11.21 (Current) when possible, because it provides greater flexibility, higher efficiency, and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you're using, see Determining the global table version you are using. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see Upgrading global tables.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.globalTables.describeGlobalTable({
    xAmzTarget: XAmzTargetDescribeGlobalTable.DynamoDb20120810DescribeGlobalTable,
  });
} catch (err) {
  // TODO: Handle 'err' of type GlobalTables.DescribeGlobalTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalTables
  .describeGlobalTable({ xAmzTarget: XAmzTargetDescribeGlobalTable.DynamoDb20120810DescribeGlobalTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGlobalTable](src/models/xamz-target-describe-global-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalTables.describeGlobalTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GlobalTables.DescribeGlobalTableError](src/resources/global-tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalTables.describeGlobalTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GlobalTables.DescribeGlobalTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGlobalTableSettings(request: GlobalTables.DescribeGlobalTableSettingsRequest, options?: RequestOptions): ApiPromise&lt;undefined, GlobalTables.DescribeGlobalTableSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes Region-specific settings for a global table. This documentation is for version 2017.11.29 (Legacy) of global tables, which should be avoided for new global tables. Customers should use Global Tables version 2019.11.21 (Current) when possible, because it provides greater flexibility, higher efficiency, and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you're using, see Determining the global table version you are using. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see Upgrading global tables.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.globalTables.describeGlobalTableSettings({
    xAmzTarget: XAmzTargetDescribeGlobalTableSettings.DynamoDb20120810DescribeGlobalTableSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type GlobalTables.DescribeGlobalTableSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalTables
  .describeGlobalTableSettings({
    xAmzTarget: XAmzTargetDescribeGlobalTableSettings.DynamoDb20120810DescribeGlobalTableSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeGlobalTableSettings](src/models/xamz-target-describe-global-table-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalTables.describeGlobalTableSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GlobalTables.DescribeGlobalTableSettingsError](src/resources/global-tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalTables.describeGlobalTableSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GlobalTables.DescribeGlobalTableSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGlobalTables(request: GlobalTables.ListGlobalTablesRequest, options?: RequestOptions): ApiPromise&lt;undefined, GlobalTables.ListGlobalTablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all global tables that have a replica in the specified Region. This documentation is for version 2017.11.29 (Legacy) of global tables, which should be avoided for new global tables. Customers should use Global Tables version 2019.11.21 (Current) when possible, because it provides greater flexibility, higher efficiency, and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you're using, see Determining the global table version you are using. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see Upgrading global tables.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.globalTables.listGlobalTables({
    xAmzTarget: XAmzTargetListGlobalTables.DynamoDb20120810ListGlobalTables,
  });
} catch (err) {
  // TODO: Handle 'err' of type GlobalTables.ListGlobalTablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalTables
  .listGlobalTables({ xAmzTarget: XAmzTargetListGlobalTables.DynamoDb20120810ListGlobalTables })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListGlobalTables](src/models/xamz-target-list-global-tables.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalTables.listGlobalTables(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GlobalTables.ListGlobalTablesError](src/resources/global-tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalTables.listGlobalTables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GlobalTables.ListGlobalTablesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGlobalTable(request: GlobalTables.UpdateGlobalTableRequest, options?: RequestOptions): ApiPromise&lt;undefined, GlobalTables.UpdateGlobalTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or removes replicas in the specified global table. The global table must already exist to be able to use this operation. Any replica to be added must be empty, have the same name as the global table, have the same key schema, have DynamoDB Streams enabled, and have the same provisioned and maximum write capacity units. This documentation is for version 2017.11.29 (Legacy) of global tables, which should be avoided for new global tables. Customers should use Global Tables version 2019.11.21 (Current) when possible, because it provides greater flexibility, higher efficiency, and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you're using, see Determining the global table version you are using. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see Upgrading global tables. If you are using global tables Version 2019.11.21 (Current) you can use UpdateTable instead. Although you can use UpdateGlobalTable to add replicas and remove replicas in a single request, for simplicity we recommend that you issue separate requests for adding or removing replicas. If global secondary indexes are specified, then t

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.globalTables.updateGlobalTable({
    xAmzTarget: XAmzTargetUpdateGlobalTable.DynamoDb20120810UpdateGlobalTable,
  });
} catch (err) {
  // TODO: Handle 'err' of type GlobalTables.UpdateGlobalTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalTables
  .updateGlobalTable({ xAmzTarget: XAmzTargetUpdateGlobalTable.DynamoDb20120810UpdateGlobalTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateGlobalTable](src/models/xamz-target-update-global-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalTables.updateGlobalTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GlobalTables.UpdateGlobalTableError](src/resources/global-tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalTables.updateGlobalTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GlobalTables.UpdateGlobalTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGlobalTableSettings(request: GlobalTables.UpdateGlobalTableSettingsRequest, options?: RequestOptions): ApiPromise&lt;undefined, GlobalTables.UpdateGlobalTableSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates settings for a global table. This documentation is for version 2017.11.29 (Legacy) of global tables, which should be avoided for new global tables. Customers should use Global Tables version 2019.11.21 (Current) when possible, because it provides greater flexibility, higher efficiency, and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you're using, see Determining the global table version you are using. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see Upgrading global tables.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.globalTables.updateGlobalTableSettings({
    xAmzTarget: XAmzTargetUpdateGlobalTableSettings.DynamoDb20120810UpdateGlobalTableSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type GlobalTables.UpdateGlobalTableSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalTables
  .updateGlobalTableSettings({
    xAmzTarget: XAmzTargetUpdateGlobalTableSettings.DynamoDb20120810UpdateGlobalTableSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateGlobalTableSettings](src/models/xamz-target-update-global-table-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalTables.updateGlobalTableSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GlobalTables.UpdateGlobalTableSettingsError](src/resources/global-tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalTables.updateGlobalTableSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GlobalTables.UpdateGlobalTableSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Items

> Source: [Items](src/resources/items.ts)

<details>
<summary><code>batchGetItem2(request: Items.BatchGetItem2Request, options?: RequestOptions): ApiPromise&lt;undefined, Items.BatchGetItem2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The BatchGetItem operation returns the attributes of one or more items from one or more tables. You identify requested items by primary key. A single operation can retrieve up to 16 MB of data, which can contain as many as 100 items. BatchGetItem returns a partial result if the response size limit is exceeded, the table's provisioned throughput is exceeded, more than 1MB per partition is requested, or an internal processing failure occurs. If a partial result is returned, the operation returns a value for UnprocessedKeys. You can use this value to retry the operation starting with the next item to get. If you request more than 100 items, BatchGetItem returns a ValidationException with the message "Too many items requested for the BatchGetItem call." For example, if you ask to retrieve 100 items, but each individual item is 300 KB in size, the system returns 52 items (so as not to exceed the 16 MB limit). It also returns an appropriate UnprocessedKeys value so you can get the next page of results. If desired, your application can include its own logic to assemble the pages of results into one dataset. If none of the items can be processed due to insufficient provisioned throughput o

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.items.batchGetItem2({ xAmzTarget: XAmzTargetBatchGetItem.DynamoDb20120810BatchGetItem });
} catch (err) {
  // TODO: Handle 'err' of type Items.BatchGetItem2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.items
  .batchGetItem2({ xAmzTarget: XAmzTargetBatchGetItem.DynamoDb20120810BatchGetItem })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchGetItem](src/models/xamz-target-batch-get-item.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.items.batchGetItem2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Items.BatchGetItem2Error](src/resources/items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.items.batchGetItem2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Items.BatchGetItem2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteItem(request: Items.DeleteItemRequest, options?: RequestOptions): ApiPromise&lt;undefined, Items.DeleteItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a single item in a table by primary key. You can perform a conditional delete operation that deletes the item if it exists, or if it has an expected attribute value. In addition to deleting an item, you can also return the item's attribute values in the same operation, using the ReturnValues parameter. Unless you specify conditions, the DeleteItem is an idempotent operation; running it multiple times on the same item or attribute does not result in an error response. Conditional deletes are useful for deleting items only if specific conditions are met. If those conditions are met, DynamoDB performs the delete. Otherwise, the item is not deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.items.deleteItem({ xAmzTarget: XAmzTargetDeleteItem.DynamoDb20120810DeleteItem });
} catch (err) {
  // TODO: Handle 'err' of type Items.DeleteItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.items
  .deleteItem({ xAmzTarget: XAmzTargetDeleteItem.DynamoDb20120810DeleteItem })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteItem](src/models/xamz-target-delete-item.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.items.deleteItem(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Items.DeleteItemError](src/resources/items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.items.deleteItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Items.DeleteItemError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getItem(request: Items.GetItemRequest, options?: RequestOptions): ApiPromise&lt;undefined, Items.GetItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The GetItem operation returns a set of attributes for the item with the given primary key. If there is no matching item, GetItem does not return any data and there will be no Item element in the response. GetItem provides an eventually consistent read by default. If your application requires a strongly consistent read, set ConsistentRead to true. Although a strongly consistent read might take more time than an eventually consistent read, it always returns the last updated value.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.items.getItem({ xAmzTarget: XAmzTargetGetItem.DynamoDb20120810GetItem });
} catch (err) {
  // TODO: Handle 'err' of type Items.GetItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.items
  .getItem({ xAmzTarget: XAmzTargetGetItem.DynamoDb20120810GetItem })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetItem](src/models/xamz-target-get-item.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.items.getItem(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Items.GetItemError](src/resources/items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.items.getItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Items.GetItemError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putItem(request: Items.PutItemRequest, options?: RequestOptions): ApiPromise&lt;undefined, Items.PutItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new item, or replaces an old item with a new item. If an item that has the same primary key as the new item already exists in the specified table, the new item completely replaces the existing item. You can perform a conditional put operation (add a new item if one with the specified primary key doesn't exist), or replace an existing item if it has certain attribute values. You can return the item's attribute values in the same operation, using the ReturnValues parameter. When you add an item, the primary key attributes are the only required attributes. Empty String and Binary attribute values are allowed. Attribute values of type String and Binary must have a length greater than zero if the attribute is used as a key attribute for a table or index. Set type attributes cannot be empty. Invalid Requests with empty values will be rejected with a ValidationException exception. To prevent a new item from replacing an existing item, use a conditional expression that contains the attribute_not_exists function with the name of the attribute being used as the partition key for the table. Since every record must contain that attribute, the attribute_not_exists function will only s

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.items.putItem({ xAmzTarget: XAmzTargetPutItem.DynamoDb20120810PutItem });
} catch (err) {
  // TODO: Handle 'err' of type Items.PutItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.items
  .putItem({ xAmzTarget: XAmzTargetPutItem.DynamoDb20120810PutItem })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutItem](src/models/xamz-target-put-item.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.items.putItem(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Items.PutItemError](src/resources/items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.items.putItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Items.PutItemError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateItem(request: Items.UpdateItemRequest, options?: RequestOptions): ApiPromise&lt;undefined, Items.UpdateItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Edits an existing item's attributes, or adds a new item to the table if it does not already exist. You can put, delete, or add attribute values. You can also perform a conditional update on an existing item (insert a new attribute name-value pair if it doesn't exist, or replace an existing name-value pair if it has certain expected attribute values). You can also return the item's attribute values in the same UpdateItem operation using the ReturnValues parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.items.updateItem({ xAmzTarget: XAmzTargetUpdateItem.DynamoDb20120810UpdateItem });
} catch (err) {
  // TODO: Handle 'err' of type Items.UpdateItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.items
  .updateItem({ xAmzTarget: XAmzTargetUpdateItem.DynamoDb20120810UpdateItem })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateItem](src/models/xamz-target-update-item.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.items.updateItem(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Items.UpdateItemError](src/resources/items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.items.updateItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Items.UpdateItemError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>decreaseReplicationFactor2(request: Operations.DecreaseReplicationFactor2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DecreaseReplicationFactor2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more nodes from a DAX cluster. You cannot use DecreaseReplicationFactor to remove the last node in a DAX cluster. If you need to do this, use DeleteCluster instead.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.decreaseReplicationFactor2({
    xAmzTarget: XAmzTargetDecreaseReplicationFactor.AmazonDaxv3DecreaseReplicationFactor,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DecreaseReplicationFactor2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .decreaseReplicationFactor2({
    xAmzTarget: XAmzTargetDecreaseReplicationFactor.AmazonDaxv3DecreaseReplicationFactor,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDecreaseReplicationFactor](src/models/xamz-target-decrease-replication-factor.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.decreaseReplicationFactor2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DecreaseReplicationFactor2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.decreaseReplicationFactor2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DecreaseReplicationFactor2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDefaultParameters(request: Operations.DescribeDefaultParametersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeDefaultParametersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the default system parameter information for the DAX caching software.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeDefaultParameters({
    xAmzTarget: XAmzTargetDescribeDefaultParameters.AmazonDaxv3DescribeDefaultParameters,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDefaultParametersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDefaultParameters({
    xAmzTarget: XAmzTargetDescribeDefaultParameters.AmazonDaxv3DescribeDefaultParameters,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDefaultParameters](src/models/xamz-target-describe-default-parameters.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDefaultParameters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeDefaultParametersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDefaultParameters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeDefaultParametersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEvents(request: Operations.DescribeEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns events related to DAX clusters and parameter groups. You can obtain events specific to a particular DAX cluster or parameter group by providing the name as a parameter. By default, only the events occurring within the last 24 hours are returned; however, you can retrieve up to 14 days' worth of events if necessary.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEvents({ xAmzTarget: XAmzTargetDescribeEvents.AmazonDaxv3DescribeEvents });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeEvents({ xAmzTarget: XAmzTargetDescribeEvents.AmazonDaxv3DescribeEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEvents](src/models/xamz-target-describe-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeParameters(request: Operations.DescribeParametersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeParametersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the detailed parameter list for a particular parameter group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeParameters({
    xAmzTarget: XAmzTargetDescribeParameters.AmazonDaxv3DescribeParameters,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeParametersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeParameters({ xAmzTarget: XAmzTargetDescribeParameters.AmazonDaxv3DescribeParameters })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeParameters](src/models/xamz-target-describe-parameters.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeParameters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeParametersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeParameters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeParametersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStream(request: Operations.DescribeStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a stream, including the current status of the stream, its Amazon Resource Name (ARN), the composition of its shards, and its corresponding DynamoDB table. You can call DescribeStream at a maximum rate of 10 times per second. Each shard in the stream has a SequenceNumberRange associated with it. If the SequenceNumberRange has a StartingSequenceNumber but no EndingSequenceNumber, then the shard is still open (able to receive more stream records). If both StartingSequenceNumber and EndingSequenceNumber are present, then that shard is closed and can no longer receive more data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeStream({
    xAmzTarget: XAmzTargetDescribeStream.DynamoDbStreams20120810DescribeStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeStream({ xAmzTarget: XAmzTargetDescribeStream.DynamoDbStreams20120810DescribeStream })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeStream](src/models/xamz-target-describe-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeStreamError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRecords(request: Operations.GetRecordsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the stream records from a given shard. Specify a shard iterator using the ShardIterator parameter. The shard iterator specifies the position in the shard from which you want to start reading stream records sequentially. If there are no stream records available in the portion of the shard that the iterator points to, GetRecords returns an empty list. Note that it might take multiple calls to get to a portion of the shard that contains stream records. GetRecords can retrieve a maximum of 1 MB of data or 1000 stream records, whichever comes first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getRecords({ xAmzTarget: XAmzTargetGetRecords.DynamoDbStreams20120810GetRecords });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRecords({ xAmzTarget: XAmzTargetGetRecords.DynamoDbStreams20120810GetRecords })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRecords](src/models/xamz-target-get-records.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRecords(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetRecordsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetRecordsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getShardIterator(request: Operations.GetShardIteratorRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetShardIteratorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a shard iterator. A shard iterator provides information about how to retrieve the stream records from within a shard. Use the shard iterator in a subsequent GetRecords request to read the stream records from the shard. A shard iterator expires 15 minutes after it is returned to the requester.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getShardIterator({
    xAmzTarget: XAmzTargetGetShardIterator.DynamoDbStreams20120810GetShardIterator,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetShardIteratorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getShardIterator({ xAmzTarget: XAmzTargetGetShardIterator.DynamoDbStreams20120810GetShardIterator })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetShardIterator](src/models/xamz-target-get-shard-iterator.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getShardIterator(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetShardIteratorError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getShardIterator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetShardIteratorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>increaseReplicationFactor2(request: Operations.IncreaseReplicationFactor2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.IncreaseReplicationFactor2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more nodes to a DAX cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.increaseReplicationFactor2({
    xAmzTarget: XAmzTargetIncreaseReplicationFactor.AmazonDaxv3IncreaseReplicationFactor,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.IncreaseReplicationFactor2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .increaseReplicationFactor2({
    xAmzTarget: XAmzTargetIncreaseReplicationFactor.AmazonDaxv3IncreaseReplicationFactor,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetIncreaseReplicationFactor](src/models/xamz-target-increase-replication-factor.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.increaseReplicationFactor2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.IncreaseReplicationFactor2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.increaseReplicationFactor2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.IncreaseReplicationFactor2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStreams(request: Operations.ListStreamsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of stream ARNs associated with the current account and endpoint. If the TableName parameter is present, then ListStreams will return only the streams ARNs for that table. You can call ListStreams at a maximum rate of 5 times per second.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listStreams({
    xAmzTarget: XAmzTargetListStreams.DynamoDbStreams20120810ListStreams,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listStreams({ xAmzTarget: XAmzTargetListStreams.DynamoDbStreams20120810ListStreams })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListStreams](src/models/xamz-target-list-streams.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listStreams(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListStreamsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListStreamsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootNode2(request: Operations.RebootNode2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RebootNode2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reboots a single node of a DAX cluster. The reboot action takes place as soon as possible. During the reboot, the node status is set to REBOOTING. RebootNode restarts the DAX engine process and does not remove the contents of the cache.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.rebootNode2({ xAmzTarget: XAmzTargetRebootNode.AmazonDaxv3RebootNode });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RebootNode2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rebootNode2({ xAmzTarget: XAmzTargetRebootNode.AmazonDaxv3RebootNode })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRebootNode](src/models/xamz-target-reboot-node.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rebootNode2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RebootNode2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rebootNode2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RebootNode2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchVectors(request: Operations.SearchVectorsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SearchVectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Performs a vector similarity search on a vector index associated with an Amazon DynamoDB table, and returns the most similar items sorted by similarity score based on the distance function configured for the index. Score interpretation depends on the distance function: COSINE - Returns the items with the k smallest scores. Scores range from 0 (identical) to 2 (opposite). Lower scores indicate higher similarity. EUCLIDEAN - Returns the items with the k smallest scores. Scores represent the Euclidean distance between vectors. Lower scores indicate higher similarity. DOT_PRODUCT - Returns the items with the k highest scores. Higher scores indicate higher similarity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.searchVectors({
    xAmzTarget: XAmzTargetSearchVectors.DynamoDb20120810SearchVectors,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SearchVectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .searchVectors({ xAmzTarget: XAmzTargetSearchVectors.DynamoDb20120810SearchVectors })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSearchVectors](src/models/xamz-target-search-vectors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.searchVectors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SearchVectorsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.searchVectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SearchVectorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startBulkPutItems(request: Operations.StartBulkPutItemsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartBulkPutItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an asynchronous bulk operation that reads items from Amazon S3 and writes them to an existing DynamoDB table, so you can efficiently load or migrate large datasets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startBulkPutItems({
    xAmzTarget: XAmzTargetStartBulkPutItems.DynamoDb20120810StartBulkPutItems,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartBulkPutItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startBulkPutItems({ xAmzTarget: XAmzTargetStartBulkPutItems.DynamoDb20120810StartBulkPutItems })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartBulkPutItems](src/models/xamz-target-start-bulk-put-items.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startBulkPutItems(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartBulkPutItemsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startBulkPutItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartBulkPutItemsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the association of tags from an Amazon DynamoDB resource. You can call UntagResource up to five times per second, per account. UntagResource is an asynchronous operation. If you issue a ListTagsOfResource request immediately after an UntagResource request, DynamoDB might return your previous tag set, if there was one, or an empty tag set. This is because ListTagsOfResource uses an eventually consistent query, and the metadata for your tags or table might not be available at that moment. Wait for a few seconds, and then try the ListTagsOfResource request again. The application or removal of tags using TagResource and UntagResource APIs is eventually consistent. ListTagsOfResource API will only reflect the changes after a few seconds. For an overview on tagging DynamoDB resources, see Tagging for DynamoDB in the Amazon DynamoDB Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({
    xAmzTarget: XAmzTargetUntagResource.DynamoDb20120810UntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.DynamoDb20120810UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ParameterGroupApi

> Source: [ParameterGroupApi](src/resources/parameter-group-api.ts)

<details>
<summary><code>createParameterGroup(request: ParameterGroupApi.CreateParameterGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ParameterGroupApi.CreateParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new parameter group. A parameter group is a collection of parameters that you apply to all of the nodes in a DAX cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.parameterGroupApi.createParameterGroup({
    xAmzTarget: XAmzTargetAmazonDynamoDbParameterGroupApi.AmazonDaxv3CreateParameterGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type ParameterGroupApi.CreateParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.parameterGroupApi
  .createParameterGroup({
    xAmzTarget: XAmzTargetAmazonDynamoDbParameterGroupApi.AmazonDaxv3CreateParameterGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbParameterGroupApi](src/models/xamz-target-amazon-dynamo-db-parameter-group-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.parameterGroupApi.createParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ParameterGroupApi.CreateParameterGroupError](src/resources/parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.parameterGroupApi.createParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ParameterGroupApi.CreateParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteParameterGroup(request: ParameterGroupApi.DeleteParameterGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ParameterGroupApi.DeleteParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified parameter group. You cannot delete a parameter group if it is associated with any DAX clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.parameterGroupApi.deleteParameterGroup({
    xAmzTarget: XAmzTargetDeleteParameterGroup.AmazonDaxv3DeleteParameterGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type ParameterGroupApi.DeleteParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.parameterGroupApi
  .deleteParameterGroup({ xAmzTarget: XAmzTargetDeleteParameterGroup.AmazonDaxv3DeleteParameterGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteParameterGroup](src/models/xamz-target-delete-parameter-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.parameterGroupApi.deleteParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ParameterGroupApi.DeleteParameterGroupError](src/resources/parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.parameterGroupApi.deleteParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ParameterGroupApi.DeleteParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeParameterGroups(request: ParameterGroupApi.DescribeParameterGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ParameterGroupApi.DescribeParameterGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of parameter group descriptions. If a parameter group name is specified, the list will contain only the descriptions for that group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.parameterGroupApi.describeParameterGroups({
    xAmzTarget: XAmzTargetDescribeParameterGroups.AmazonDaxv3DescribeParameterGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type ParameterGroupApi.DescribeParameterGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.parameterGroupApi
  .describeParameterGroups({
    xAmzTarget: XAmzTargetDescribeParameterGroups.AmazonDaxv3DescribeParameterGroups,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeParameterGroups](src/models/xamz-target-describe-parameter-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.parameterGroupApi.describeParameterGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ParameterGroupApi.DescribeParameterGroupsError](src/resources/parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.parameterGroupApi.describeParameterGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ParameterGroupApi.DescribeParameterGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateParameterGroup(request: ParameterGroupApi.UpdateParameterGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ParameterGroupApi.UpdateParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the parameters of a parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.parameterGroupApi.updateParameterGroup({
    xAmzTarget: XAmzTargetUpdateParameterGroup.AmazonDaxv3UpdateParameterGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type ParameterGroupApi.UpdateParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.parameterGroupApi
  .updateParameterGroup({ xAmzTarget: XAmzTargetUpdateParameterGroup.AmazonDaxv3UpdateParameterGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateParameterGroup](src/models/xamz-target-update-parameter-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.parameterGroupApi.updateParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ParameterGroupApi.UpdateParameterGroupError](src/resources/parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.parameterGroupApi.updateParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ParameterGroupApi.UpdateParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Queries

> Source: [Queries](src/resources/queries.ts)

<details>
<summary><code>executeStatement(request: Queries.ExecuteStatementRequest, options?: RequestOptions): ApiPromise&lt;undefined, Queries.ExecuteStatementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation allows you to perform reads and singleton writes on data stored in DynamoDB, using PartiQL. For PartiQL reads (SELECT statement), if the total number of processed items exceeds the maximum dataset size limit of 1 MB, the read stops and results are returned to the user as a LastEvaluatedKey value to continue the read in a subsequent operation. If the filter criteria in WHERE clause does not match any data, the read will return an empty result set. A single SELECT statement response can return up to the maximum number of items (if using the Limit parameter) or a maximum of 1 MB of data (and then apply any filtering to the results using WHERE clause). If LastEvaluatedKey is present in the response, you need to paginate the result set. If NextToken is present, you need to paginate the result set and include NextToken.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queries.executeStatement({
    xAmzTarget: XAmzTargetAmazonDynamoDbQueriesApi.DynamoDb20120810ExecuteStatement,
  });
} catch (err) {
  // TODO: Handle 'err' of type Queries.ExecuteStatementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queries
  .executeStatement({ xAmzTarget: XAmzTargetAmazonDynamoDbQueriesApi.DynamoDb20120810ExecuteStatement })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbQueriesApi](src/models/xamz-target-amazon-dynamo-db-queries-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queries.executeStatement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Queries.ExecuteStatementError](src/resources/queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queries.executeStatement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Queries.ExecuteStatementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeTransaction(request: Queries.ExecuteTransactionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Queries.ExecuteTransactionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation allows you to perform transactional reads or writes on data stored in DynamoDB, using PartiQL. The entire transaction must consist of either read statements or write statements, you cannot mix both in one transaction. The EXISTS function is an exception and can be used to check the condition of specific attributes of the item in a similar manner to ConditionCheck in the TransactWriteItems API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queries.executeTransaction({
    xAmzTarget: XAmzTargetExecuteTransaction.DynamoDb20120810ExecuteTransaction,
  });
} catch (err) {
  // TODO: Handle 'err' of type Queries.ExecuteTransactionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queries
  .executeTransaction({ xAmzTarget: XAmzTargetExecuteTransaction.DynamoDb20120810ExecuteTransaction })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExecuteTransaction](src/models/xamz-target-execute-transaction.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queries.executeTransaction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Queries.ExecuteTransactionError](src/resources/queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queries.executeTransaction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Queries.ExecuteTransactionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>query2(request: Queries.Query2Request, options?: RequestOptions): ApiPromise&lt;undefined, Queries.Query2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You must provide the name of the partition key attribute and a single value for that attribute. Query returns all items with that partition key value. Optionally, you can provide a sort key attribute and use a comparison operator to refine the search results. Use the KeyConditionExpression parameter to provide a specific value for the partition key. The Query operation will return all of the items from the table or index with that partition key value. You can optionally narrow the scope of the Query operation by specifying a sort key value and a comparison operator in KeyConditionExpression. To further refine the Query results, you can optionally provide a FilterExpression. A FilterExpression determines which items within the results should be returned to you. All of the other results are discarded. A Query operation always returns a result set. If no matching items are found, the result set will be empty. Queries that do not return results consume the minimum number of read capacity units for that type of read operation. DynamoDB calculates the number of read capacity units consumed based on item size, not on the amount of data that is returned to an application. The number of cap

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queries.query2({ xAmzTarget: XAmzTargetQuery.DynamoDb20120810Query });
} catch (err) {
  // TODO: Handle 'err' of type Queries.Query2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queries
  .query2({ xAmzTarget: XAmzTargetQuery.DynamoDb20120810Query })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetQuery](src/models/xamz-target-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queries.query2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Queries.Query2Error](src/resources/queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queries.query2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Queries.Query2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>scan2(request: Queries.Scan2Request, options?: RequestOptions): ApiPromise&lt;undefined, Queries.Scan2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The Scan operation returns one or more items and item attributes by accessing every item in a table or a secondary index. To have DynamoDB return fewer items, you can provide a FilterExpression operation. If the total size of scanned items exceeds the maximum dataset size limit of 1 MB, the scan completes and results are returned to the user. The LastEvaluatedKey value is also returned and the requestor can use the LastEvaluatedKey to continue the scan in a subsequent operation. Each scan response also includes number of items that were scanned (ScannedCount) as part of the request. If using a FilterExpression, a scan result can result in no items meeting the criteria and the Count will result in zero. If you did not use a FilterExpression in the scan request, then Count is the same as ScannedCount. Count and ScannedCount only return the count of items specific to a single scan request and, unless the table is less than 1MB, do not represent the total number of items in the table. A single Scan operation first reads up to the maximum number of items set (if using the Limit parameter) or a maximum of 1 MB of data and then applies any filtering to the results if a FilterExpression is

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queries.scan2({ xAmzTarget: XAmzTargetScan.DynamoDb20120810Scan });
} catch (err) {
  // TODO: Handle 'err' of type Queries.Scan2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queries.scan2({ xAmzTarget: XAmzTargetScan.DynamoDb20120810Scan }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetScan](src/models/xamz-target-scan.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queries.scan2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Queries.Scan2Error](src/resources/queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queries.scan2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Queries.Scan2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResourcePolicies

> Source: [ResourcePolicies](src/resources/resource-policies.ts)

<details>
<summary><code>deleteResourcePolicy(request: ResourcePolicies.DeleteResourcePolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicies.DeleteResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the resource-based policy attached to the resource, which can be a table or stream. DeleteResourcePolicy is an idempotent operation; running it multiple times on the same resource doesn't result in an error response, unless you specify an ExpectedRevisionId, which will then return a PolicyNotFoundException. To make sure that you don't inadvertently lock yourself out of your own resources, the root principal in your Amazon Web Services account can perform DeleteResourcePolicy requests, even if your resource-based policy explicitly denies the root principal's access. DeleteResourcePolicy is an asynchronous operation. If you issue a GetResourcePolicy request immediately after running the DeleteResourcePolicy request, DynamoDB might still return the deleted policy. This is because the policy for your resource might not have been deleted yet. Wait for a few seconds, and then try the GetResourcePolicy request again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicies.deleteResourcePolicy({
    xAmzTarget: XAmzTargetAmazonDynamoDbResourcePoliciesApi.DynamoDb20120810DeleteResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicies.DeleteResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicies
  .deleteResourcePolicy({
    xAmzTarget: XAmzTargetAmazonDynamoDbResourcePoliciesApi.DynamoDb20120810DeleteResourcePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbResourcePoliciesApi](src/models/xamz-target-amazon-dynamo-db-resource-policies-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicies.deleteResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicies.DeleteResourcePolicyError](src/resources/resource-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicies.deleteResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicies.DeleteResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourcePolicy(request: ResourcePolicies.GetResourcePolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicies.GetResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the resource-based policy document attached to the resource, which can be a table or stream, in JSON format. GetResourcePolicy follows an eventually consistent model. The following list describes the outcomes when you issue the GetResourcePolicy request immediately after issuing another request: If you issue a GetResourcePolicy request immediately after a PutResourcePolicy request, DynamoDB might return a PolicyNotFoundException. If you issue a GetResourcePolicyrequest immediately after a DeleteResourcePolicy request, DynamoDB might return the policy that was present before the deletion request. If you issue a GetResourcePolicy request immediately after a CreateTable request, which includes a resource-based policy, DynamoDB might return a ResourceNotFoundException or a PolicyNotFoundException. Because GetResourcePolicy uses an eventually consistent query, the metadata for your policy or table might not be available at that moment. Wait for a few seconds, and then retry the GetResourcePolicy request. After a GetResourcePolicy request returns a policy created using the PutResourcePolicy request, the policy will be applied in the authorization of requests to the resource. Beca

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicies.getResourcePolicy({
    xAmzTarget: XAmzTargetGetResourcePolicy.DynamoDb20120810GetResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicies.GetResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicies
  .getResourcePolicy({ xAmzTarget: XAmzTargetGetResourcePolicy.DynamoDb20120810GetResourcePolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetResourcePolicy](src/models/xamz-target-get-resource-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicies.getResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicies.GetResourcePolicyError](src/resources/resource-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicies.getResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicies.GetResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putResourcePolicy(request: ResourcePolicies.PutResourcePolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicies.PutResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches a resource-based policy document to the resource, which can be a table or stream. When you attach a resource-based policy using this API, the policy application is eventually consistent . PutResourcePolicy is an idempotent operation; running it multiple times on the same resource using the same policy document will return the same revision ID. If you specify an ExpectedRevisionId that doesn't match the current policy's RevisionId, the PolicyNotFoundException will be returned. PutResourcePolicy is an asynchronous operation. If you issue a GetResourcePolicy request immediately after a PutResourcePolicy request, DynamoDB might return your previous policy, if there was one, or return the PolicyNotFoundException. This is because GetResourcePolicy uses an eventually consistent query, and the metadata for your policy or table might not be available at that moment. Wait for a few seconds, and then try the GetResourcePolicy request again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicies.putResourcePolicy({
    xAmzTarget: XAmzTargetPutResourcePolicy.DynamoDb20120810PutResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicies.PutResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicies
  .putResourcePolicy({ xAmzTarget: XAmzTargetPutResourcePolicy.DynamoDb20120810PutResourcePolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutResourcePolicy](src/models/xamz-target-put-resource-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicies.putResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicies.PutResourcePolicyError](src/resources/resource-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicies.putResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicies.PutResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StreamsKinesis

> Source: [StreamsKinesis](src/resources/streams-kinesis.ts)

<details>
<summary><code>describeKinesisStreamingDestination(request: StreamsKinesis.DescribeKinesisStreamingDestinationRequest, options?: RequestOptions): ApiPromise&lt;undefined, StreamsKinesis.DescribeKinesisStreamingDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the status of Kinesis streaming.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.streamsKinesis.describeKinesisStreamingDestination({
    xAmzTarget: XAmzTargetAmazonDynamoDbStreamsKinesisApi.DynamoDb20120810DescribeKinesisStreamingDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type StreamsKinesis.DescribeKinesisStreamingDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamsKinesis
  .describeKinesisStreamingDestination({
    xAmzTarget: XAmzTargetAmazonDynamoDbStreamsKinesisApi.DynamoDb20120810DescribeKinesisStreamingDestination,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbStreamsKinesisApi](src/models/xamz-target-amazon-dynamo-db-streams-kinesis-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamsKinesis.describeKinesisStreamingDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StreamsKinesis.DescribeKinesisStreamingDestinationError](src/resources/streams-kinesis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamsKinesis.describeKinesisStreamingDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StreamsKinesis.DescribeKinesisStreamingDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableKinesisStreamingDestination(request: StreamsKinesis.DisableKinesisStreamingDestinationRequest, options?: RequestOptions): ApiPromise&lt;undefined, StreamsKinesis.DisableKinesisStreamingDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops replication from the DynamoDB table to the Kinesis data stream. This is done without deleting either of the resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.streamsKinesis.disableKinesisStreamingDestination({
    xAmzTarget:
      XAmzTargetDisableKinesisStreamingDestination.DynamoDb20120810DisableKinesisStreamingDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type StreamsKinesis.DisableKinesisStreamingDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamsKinesis
  .disableKinesisStreamingDestination({
    xAmzTarget:
      XAmzTargetDisableKinesisStreamingDestination.DynamoDb20120810DisableKinesisStreamingDestination,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableKinesisStreamingDestination](src/models/xamz-target-disable-kinesis-streaming-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamsKinesis.disableKinesisStreamingDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StreamsKinesis.DisableKinesisStreamingDestinationError](src/resources/streams-kinesis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamsKinesis.disableKinesisStreamingDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StreamsKinesis.DisableKinesisStreamingDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableKinesisStreamingDestination(request: StreamsKinesis.EnableKinesisStreamingDestinationRequest, options?: RequestOptions): ApiPromise&lt;undefined, StreamsKinesis.EnableKinesisStreamingDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts table data replication to the specified Kinesis data stream at a timestamp chosen during the enable workflow. If this operation doesn't return results immediately, use DescribeKinesisStreamingDestination to check if streaming to the Kinesis data stream is ACTIVE.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.streamsKinesis.enableKinesisStreamingDestination({
    xAmzTarget: XAmzTargetEnableKinesisStreamingDestination.DynamoDb20120810EnableKinesisStreamingDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type StreamsKinesis.EnableKinesisStreamingDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamsKinesis
  .enableKinesisStreamingDestination({
    xAmzTarget: XAmzTargetEnableKinesisStreamingDestination.DynamoDb20120810EnableKinesisStreamingDestination,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableKinesisStreamingDestination](src/models/xamz-target-enable-kinesis-streaming-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamsKinesis.enableKinesisStreamingDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StreamsKinesis.EnableKinesisStreamingDestinationError](src/resources/streams-kinesis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamsKinesis.enableKinesisStreamingDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StreamsKinesis.EnableKinesisStreamingDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateKinesisStreamingDestination(request: StreamsKinesis.UpdateKinesisStreamingDestinationRequest, options?: RequestOptions): ApiPromise&lt;undefined, StreamsKinesis.UpdateKinesisStreamingDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The command to update the Kinesis stream destination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.streamsKinesis.updateKinesisStreamingDestination({
    xAmzTarget: XAmzTargetUpdateKinesisStreamingDestination.DynamoDb20120810UpdateKinesisStreamingDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type StreamsKinesis.UpdateKinesisStreamingDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streamsKinesis
  .updateKinesisStreamingDestination({
    xAmzTarget: XAmzTargetUpdateKinesisStreamingDestination.DynamoDb20120810UpdateKinesisStreamingDestination,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateKinesisStreamingDestination](src/models/xamz-target-update-kinesis-streaming-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streamsKinesis.updateKinesisStreamingDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StreamsKinesis.UpdateKinesisStreamingDestinationError](src/resources/streams-kinesis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streamsKinesis.updateKinesisStreamingDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StreamsKinesis.UpdateKinesisStreamingDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SubnetGroupApi

> Source: [SubnetGroupApi](src/resources/subnet-group-api.ts)

<details>
<summary><code>createSubnetGroup(request: SubnetGroupApi.CreateSubnetGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SubnetGroupApi.CreateSubnetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new subnet group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subnetGroupApi.createSubnetGroup({
    xAmzTarget: XAmzTargetAmazonDynamoDbSubnetGroupApi.AmazonDaxv3CreateSubnetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type SubnetGroupApi.CreateSubnetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subnetGroupApi
  .createSubnetGroup({ xAmzTarget: XAmzTargetAmazonDynamoDbSubnetGroupApi.AmazonDaxv3CreateSubnetGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbSubnetGroupApi](src/models/xamz-target-amazon-dynamo-db-subnet-group-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subnetGroupApi.createSubnetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubnetGroupApi.CreateSubnetGroupError](src/resources/subnet-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subnetGroupApi.createSubnetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubnetGroupApi.CreateSubnetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSubnetGroup(request: SubnetGroupApi.DeleteSubnetGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SubnetGroupApi.DeleteSubnetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a subnet group. You cannot delete a subnet group if it is associated with any DAX clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subnetGroupApi.deleteSubnetGroup({
    xAmzTarget: XAmzTargetDeleteSubnetGroup.AmazonDaxv3DeleteSubnetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type SubnetGroupApi.DeleteSubnetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subnetGroupApi
  .deleteSubnetGroup({ xAmzTarget: XAmzTargetDeleteSubnetGroup.AmazonDaxv3DeleteSubnetGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteSubnetGroup](src/models/xamz-target-delete-subnet-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subnetGroupApi.deleteSubnetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubnetGroupApi.DeleteSubnetGroupError](src/resources/subnet-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subnetGroupApi.deleteSubnetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubnetGroupApi.DeleteSubnetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSubnetGroups(request: SubnetGroupApi.DescribeSubnetGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SubnetGroupApi.DescribeSubnetGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of subnet group descriptions. If a subnet group name is specified, the list will contain only the description of that group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subnetGroupApi.describeSubnetGroups({
    xAmzTarget: XAmzTargetDescribeSubnetGroups.AmazonDaxv3DescribeSubnetGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type SubnetGroupApi.DescribeSubnetGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subnetGroupApi
  .describeSubnetGroups({ xAmzTarget: XAmzTargetDescribeSubnetGroups.AmazonDaxv3DescribeSubnetGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeSubnetGroups](src/models/xamz-target-describe-subnet-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subnetGroupApi.describeSubnetGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubnetGroupApi.DescribeSubnetGroupsError](src/resources/subnet-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subnetGroupApi.describeSubnetGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubnetGroupApi.DescribeSubnetGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubnetGroup(request: SubnetGroupApi.UpdateSubnetGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SubnetGroupApi.UpdateSubnetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an existing subnet group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subnetGroupApi.updateSubnetGroup({
    xAmzTarget: XAmzTargetUpdateSubnetGroup.AmazonDaxv3UpdateSubnetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type SubnetGroupApi.UpdateSubnetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subnetGroupApi
  .updateSubnetGroup({ xAmzTarget: XAmzTargetUpdateSubnetGroup.AmazonDaxv3UpdateSubnetGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateSubnetGroup](src/models/xamz-target-update-subnet-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subnetGroupApi.updateSubnetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubnetGroupApi.UpdateSubnetGroupError](src/resources/subnet-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subnetGroupApi.updateSubnetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubnetGroupApi.UpdateSubnetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tables

> Source: [Tables](src/resources/tables.ts)

<details>
<summary><code>createTable(request: Tables.CreateTableRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tables.CreateTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The CreateTable operation adds a new table to your account. In an Amazon Web Services account, table names must be unique within each Region. That is, you can have two tables with same name if you create the tables in different Regions. CreateTable is an asynchronous operation. Upon receiving a CreateTable request, DynamoDB immediately returns a response with a TableStatus of CREATING. After the table is created, DynamoDB sets the TableStatus to ACTIVE. You can perform read and write operations only on an ACTIVE table. You can optionally define secondary indexes on the new table, as part of the CreateTable operation. If you want to create multiple tables with secondary indexes on them, you must create the tables sequentially. Only one table with secondary indexes can be in the CREATING state at any given time. You can use the DescribeTable action to check the table status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.createTable({
    xAmzTarget: XAmzTargetAmazonDynamoDbTablesApi.DynamoDb20120810CreateTable,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tables.CreateTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .createTable({ xAmzTarget: XAmzTargetAmazonDynamoDbTablesApi.DynamoDb20120810CreateTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbTablesApi](src/models/xamz-target-amazon-dynamo-db-tables-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.createTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.CreateTableError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.createTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.CreateTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTable(request: Tables.DeleteTableRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tables.DeleteTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The DeleteTable operation deletes a table and all of its items. After a DeleteTable request, the specified table is in the DELETING state until DynamoDB completes the deletion. If the table is in the ACTIVE state, you can delete it. If a table is in CREATING or UPDATING states, then DynamoDB returns a ResourceInUseException. If the specified table does not exist, DynamoDB returns a ResourceNotFoundException. If table is already in the DELETING state, no error is returned. DynamoDB might continue to accept data read and write operations, such as GetItem and PutItem, on a table in the DELETING state until the table deletion is complete. For the full list of table states, see TableStatus. When you delete a table, any indexes on that table are also deleted. If you have DynamoDB Streams enabled on the table, then the corresponding stream on that table goes into the DISABLED state, and the stream is automatically deleted after 24 hours. Use the DescribeTable action to check the status of the table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.deleteTable({ xAmzTarget: XAmzTargetDeleteTable.DynamoDb20120810DeleteTable });
} catch (err) {
  // TODO: Handle 'err' of type Tables.DeleteTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .deleteTable({ xAmzTarget: XAmzTargetDeleteTable.DynamoDb20120810DeleteTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteTable](src/models/xamz-target-delete-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.deleteTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.DeleteTableError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.deleteTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.DeleteTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEndpoints(request: Tables.DescribeEndpointsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the regional endpoint information. For more information on policy permissions, please see Internetwork traffic privacy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.describeEndpoints({
    xAmzTarget: XAmzTargetDescribeEndpoints.DynamoDb20120810DescribeEndpoints,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .describeEndpoints({ xAmzTarget: XAmzTargetDescribeEndpoints.DynamoDb20120810DescribeEndpoints })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEndpoints](src/models/xamz-target-describe-endpoints.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.describeEndpoints(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.tables.describeEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLimits(request: Tables.DescribeLimitsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tables.DescribeLimitsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current provisioned-capacity quotas for your Amazon Web Services account in a Region, both for the Region as a whole and for any one DynamoDB table that you create there. When you establish an Amazon Web Services account, the account has initial quotas on the maximum read capacity units and write capacity units that you can provision across all of your DynamoDB tables in a given Region. Also, there are per-table quotas that apply when you create a table there. For more information, see Service, Account, and Table Quotas page in the Amazon DynamoDB Developer Guide. Although you can increase these quotas by filing a case at Amazon Web Services Support Center, obtaining the increase is not instantaneous. The DescribeLimits action lets you write code to compare the capacity you are currently using to those quotas imposed by your account so that you have enough time to apply for an increase before you hit a quota. For example, you could use one of the Amazon Web Services SDKs to do the following: Call DescribeLimits for a particular Region to obtain your current account quotas on provisioned capacity there. Create a variable to hold the aggregate read capacity units provisio

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.describeLimits({ xAmzTarget: XAmzTargetDescribeLimits.DynamoDb20120810DescribeLimits });
} catch (err) {
  // TODO: Handle 'err' of type Tables.DescribeLimitsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .describeLimits({ xAmzTarget: XAmzTargetDescribeLimits.DynamoDb20120810DescribeLimits })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeLimits](src/models/xamz-target-describe-limits.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.describeLimits(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.DescribeLimitsError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.describeLimits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.DescribeLimitsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTable(request: Tables.DescribeTableRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tables.DescribeTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the table, including the current status of the table, when it was created, the primary key schema, and any indexes on the table. If you issue a DescribeTable request immediately after a CreateTable request, DynamoDB might return a ResourceNotFoundException. This is because DescribeTable uses an eventually consistent query, and the metadata for your table might not be available at that moment. Wait for a few seconds, and then try the DescribeTable request again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.describeTable({ xAmzTarget: XAmzTargetDescribeTable.DynamoDb20120810DescribeTable });
} catch (err) {
  // TODO: Handle 'err' of type Tables.DescribeTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .describeTable({ xAmzTarget: XAmzTargetDescribeTable.DynamoDb20120810DescribeTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTable](src/models/xamz-target-describe-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.describeTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.DescribeTableError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.describeTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.DescribeTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTableReplicaAutoScaling(request: Tables.DescribeTableReplicaAutoScalingRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tables.DescribeTableReplicaAutoScalingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes auto scaling settings across replicas of the global table at once.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.describeTableReplicaAutoScaling({
    xAmzTarget: XAmzTargetDescribeTableReplicaAutoScaling.DynamoDb20120810DescribeTableReplicaAutoScaling,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tables.DescribeTableReplicaAutoScalingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .describeTableReplicaAutoScaling({
    xAmzTarget: XAmzTargetDescribeTableReplicaAutoScaling.DynamoDb20120810DescribeTableReplicaAutoScaling,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTableReplicaAutoScaling](src/models/xamz-target-describe-table-replica-auto-scaling.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.describeTableReplicaAutoScaling(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.DescribeTableReplicaAutoScalingError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.describeTableReplicaAutoScaling(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.DescribeTableReplicaAutoScalingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportTableToPointInTime2(request: Tables.ExportTableToPointInTime2Request, options?: RequestOptions): ApiPromise&lt;undefined, Tables.ExportTableToPointInTime2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you can export data from any time within the point in time recovery window.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.exportTableToPointInTime2({
    xAmzTarget: XAmzTargetExportTableToPointInTime.DynamoDb20120810ExportTableToPointInTime,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tables.ExportTableToPointInTime2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .exportTableToPointInTime2({
    xAmzTarget: XAmzTargetExportTableToPointInTime.DynamoDb20120810ExportTableToPointInTime,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExportTableToPointInTime](src/models/xamz-target-export-table-to-point-in-time.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.exportTableToPointInTime2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.ExportTableToPointInTime2Error](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.exportTableToPointInTime2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.ExportTableToPointInTime2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importTable2(request: Tables.ImportTable2Request, options?: RequestOptions): ApiPromise&lt;undefined, Tables.ImportTable2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports table data from an S3 bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.importTable2({ xAmzTarget: XAmzTargetImportTable.DynamoDb20120810ImportTable });
} catch (err) {
  // TODO: Handle 'err' of type Tables.ImportTable2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .importTable2({ xAmzTarget: XAmzTargetImportTable.DynamoDb20120810ImportTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetImportTable](src/models/xamz-target-import-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.importTable2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.ImportTable2Error](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.importTable2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.ImportTable2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTables(request: Tables.ListTablesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tables.ListTablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array of table names associated with the current account and endpoint. The output from ListTables is paginated, with each page returning a maximum of 100 table names.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.listTables({ xAmzTarget: XAmzTargetListTables.DynamoDb20120810ListTables });
} catch (err) {
  // TODO: Handle 'err' of type Tables.ListTablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .listTables({ xAmzTarget: XAmzTargetListTables.DynamoDb20120810ListTables })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTables](src/models/xamz-target-list-tables.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.listTables(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.ListTablesError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.listTables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.ListTablesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreTableFromBackup2(request: Tables.RestoreTableFromBackup2Request, options?: RequestOptions): ApiPromise&lt;undefined, Tables.RestoreTableFromBackup2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. You can call RestoreTableFromBackup at a maximum rate of 10 times per second. You must manually set up the following on the restored table: Auto scaling policies IAM policies Amazon CloudWatch metrics and alarms Tags Stream settings Time to Live (TTL) settings

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.restoreTableFromBackup2({
    xAmzTarget: XAmzTargetRestoreTableFromBackup.DynamoDb20120810RestoreTableFromBackup,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tables.RestoreTableFromBackup2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .restoreTableFromBackup2({
    xAmzTarget: XAmzTargetRestoreTableFromBackup.DynamoDb20120810RestoreTableFromBackup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRestoreTableFromBackup](src/models/xamz-target-restore-table-from-backup.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.restoreTableFromBackup2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.RestoreTableFromBackup2Error](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.restoreTableFromBackup2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.RestoreTableFromBackup2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreTableToPointInTime2(request: Tables.RestoreTableToPointInTime2Request, options?: RequestOptions): ApiPromise&lt;undefined, Tables.RestoreTableToPointInTime2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restores the specified table to the specified point in time within EarliestRestorableDateTime and LatestRestorableDateTime. You can restore your table to any point in time in the last 35 days. You can set the recovery period to any value between 1 and 35 days. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. When you restore using point in time recovery, DynamoDB restores your table data to the state based on the selected date and time (day:hour:minute:second) to a new table. Along with data, the following are also included on the new restored table using point in time recovery: Global secondary indexes (GSIs) Local secondary indexes (LSIs) Provisioned read and write capacity Encryption settings All these settings come from the current settings of the source table at the time of restore. You must manually set up the following on the restored table: Auto scaling policies IAM policies Amazon CloudWatch metrics and alarms Tags Stream settings Time to Live (TTL) settings Point in time recovery settings

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.restoreTableToPointInTime2({
    xAmzTarget: XAmzTargetRestoreTableToPointInTime.DynamoDb20120810RestoreTableToPointInTime,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tables.RestoreTableToPointInTime2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .restoreTableToPointInTime2({
    xAmzTarget: XAmzTargetRestoreTableToPointInTime.DynamoDb20120810RestoreTableToPointInTime,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRestoreTableToPointInTime](src/models/xamz-target-restore-table-to-point-in-time.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.restoreTableToPointInTime2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.RestoreTableToPointInTime2Error](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.restoreTableToPointInTime2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.RestoreTableToPointInTime2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTable(request: Tables.UpdateTableRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tables.UpdateTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the provisioned throughput settings, global secondary indexes, DynamoDB Streams settings, or global table replica settings for a given table. You can only perform one of the following operations at once: Modify the provisioned throughput settings of the table. Remove a global secondary index from the table. Create a new global secondary index on the table. After the index begins backfilling, you can use UpdateTable to perform other operations. Enable or disable disassociation protection for the local global table replica. Disassociate the local global table replica and keep it as a standalone regional table. The Disassociate action must be the only replica update in the request. If the request includes any other update, UpdateTable fails with a ValidationException and the disassociation does not start. UpdateTable is an asynchronous operation; while it's executing, the table status changes from ACTIVE to UPDATING. While it's UPDATING, you can't issue another UpdateTable request. Use DescribeTable to monitor the table's status. To use this operation to disassociate a local replica, you must have the dynamodb:UpdateTable and dynamodb:DisassociateTableReplica IAM permissions 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.updateTable({ xAmzTarget: XAmzTargetUpdateTable.DynamoDb20120810UpdateTable });
} catch (err) {
  // TODO: Handle 'err' of type Tables.UpdateTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .updateTable({ xAmzTarget: XAmzTargetUpdateTable.DynamoDb20120810UpdateTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTable](src/models/xamz-target-update-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.updateTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.UpdateTableError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.updateTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.UpdateTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTableReplicaAutoScaling(request: Tables.UpdateTableReplicaAutoScalingRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tables.UpdateTableReplicaAutoScalingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates auto scaling settings on your global tables at once.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tables.updateTableReplicaAutoScaling({
    xAmzTarget: XAmzTargetUpdateTableReplicaAutoScaling.DynamoDb20120810UpdateTableReplicaAutoScaling,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tables.UpdateTableReplicaAutoScalingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tables
  .updateTableReplicaAutoScaling({
    xAmzTarget: XAmzTargetUpdateTableReplicaAutoScaling.DynamoDb20120810UpdateTableReplicaAutoScaling,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTableReplicaAutoScaling](src/models/xamz-target-update-table-replica-auto-scaling.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tables.updateTableReplicaAutoScaling(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tables.UpdateTableReplicaAutoScalingError](src/resources/tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tables.updateTableReplicaAutoScaling(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tables.UpdateTableReplicaAutoScalingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTags(request: Tags.ListTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tags.ListTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all of the tags for a DAX cluster. You can call ListTags up to 10 times per second, per account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.listTags({ xAmzTarget: XAmzTargetAmazonDynamoDbTagsApi.AmazonDaxv3ListTags });
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listTags({ xAmzTarget: XAmzTargetAmazonDynamoDbTagsApi.AmazonDaxv3ListTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbTagsApi](src/models/xamz-target-amazon-dynamo-db-tags-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.ListTagsError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.ListTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsOfResource(request: Tags.ListTagsOfResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tags.ListTagsOfResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all tags on an Amazon DynamoDB resource. You can call ListTagsOfResource up to 10 times per second, per account. For an overview on tagging DynamoDB resources, see Tagging for DynamoDB in the Amazon DynamoDB Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.listTagsOfResource({
    xAmzTarget: XAmzTargetListTagsOfResource.DynamoDb20120810ListTagsOfResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsOfResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listTagsOfResource({ xAmzTarget: XAmzTargetListTagsOfResource.DynamoDb20120810ListTagsOfResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsOfResource](src/models/xamz-target-list-tags-of-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsOfResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.ListTagsOfResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsOfResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.ListTagsOfResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associate a set of tags with an Amazon DynamoDB resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. You can call TagResource up to five times per second, per account. TagResource is an asynchronous operation. If you issue a ListTagsOfResource request immediately after a TagResource request, DynamoDB might return your previous tag set, if there was one, or an empty tag set. This is because ListTagsOfResource uses an eventually consistent query, and the metadata for your tags or table might not be available at that moment. Wait for a few seconds, and then try the ListTagsOfResource request again. The application or removal of tags using TagResource and UntagResource APIs is eventually consistent. ListTagsOfResource API will only reflect the changes after a few seconds. For an overview on tagging DynamoDB resources, see Tagging for DynamoDB in the Amazon DynamoDB Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.tagResource({ xAmzTarget: XAmzTargetTagResource.DynamoDb20120810TagResource });
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .tagResource({ xAmzTarget: XAmzTargetTagResource.DynamoDb20120810TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Transactions

> Source: [Transactions](src/resources/transactions.ts)

<details>
<summary><code>executeTransaction2(request: Transactions.ExecuteTransaction2Request, options?: RequestOptions): ApiPromise&lt;undefined, Transactions.ExecuteTransaction2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This operation allows you to perform transactional reads or writes on data stored in DynamoDB, using PartiQL. The entire transaction must consist of either read statements or write statements, you cannot mix both in one transaction. The EXISTS function is an exception and can be used to check the condition of specific attributes of the item in a similar manner to ConditionCheck in the TransactWriteItems API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transactions.executeTransaction2({
    xAmzTarget: XAmzTargetExecuteTransaction.DynamoDb20120810ExecuteTransaction,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transactions.ExecuteTransaction2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transactions
  .executeTransaction2({ xAmzTarget: XAmzTargetExecuteTransaction.DynamoDb20120810ExecuteTransaction })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExecuteTransaction](src/models/xamz-target-execute-transaction.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transactions.executeTransaction2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transactions.ExecuteTransaction2Error](src/resources/transactions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transactions.executeTransaction2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transactions.ExecuteTransaction2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>transactGetItems2(request: Transactions.TransactGetItems2Request, options?: RequestOptions): ApiPromise&lt;undefined, Transactions.TransactGetItems2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

TransactGetItems is a synchronous operation that atomically retrieves multiple items from one or more tables (but not from indexes) in a single account and Region. A TransactGetItems call can contain up to 100 TransactGetItem objects, each of which contains a Get structure that specifies an item to retrieve from a table in the account and Region. A call to TransactGetItems cannot retrieve items from tables in more than one Amazon Web Services account or Region. The aggregate size of the items in the transaction cannot exceed 4 MB. DynamoDB rejects the entire TransactGetItems request if any of the following is true: A conflicting operation is in the process of updating an item to be read. There is insufficient provisioned capacity for the transaction to be completed. There is a user error, such as an invalid data format. The aggregate size of the items in the transaction exceeded 4 MB.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transactions.transactGetItems2({
    xAmzTarget: XAmzTargetTransactGetItems.DynamoDb20120810TransactGetItems,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transactions.TransactGetItems2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transactions
  .transactGetItems2({ xAmzTarget: XAmzTargetTransactGetItems.DynamoDb20120810TransactGetItems })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTransactGetItems](src/models/xamz-target-transact-get-items.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transactions.transactGetItems2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transactions.TransactGetItems2Error](src/resources/transactions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transactions.transactGetItems2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transactions.TransactGetItems2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>transactWriteItems2(request: Transactions.TransactWriteItems2Request, options?: RequestOptions): ApiPromise&lt;undefined, Transactions.TransactWriteItems2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

TransactWriteItems is a synchronous write operation that groups up to 100 action requests. These actions can target items in different tables, but not in different Amazon Web Services accounts or Regions, and no two actions can target the same item. For example, you cannot both ConditionCheck and Update the same item. The aggregate size of the items in the transaction cannot exceed 4 MB. The actions are completed atomically so that either all of them succeed, or all of them fail. They are defined by the following objects: Put — Initiates a PutItem operation to write a new item. This structure specifies the primary key of the item to be written, the name of the table to write it in, an optional condition expression that must be satisfied for the write to succeed, a list of the item's attributes, and a field indicating whether to retrieve the item's attributes if the condition is not met. Update — Initiates an UpdateItem operation to update an existing item. This structure specifies the primary key of the item to be updated, the name of the table where it resides, an optional condition expression that must be satisfied for the update to succeed, an expression that defines one or more

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.transactions.transactWriteItems2({
    xAmzTarget: XAmzTargetTransactWriteItems.DynamoDb20120810TransactWriteItems,
  });
} catch (err) {
  // TODO: Handle 'err' of type Transactions.TransactWriteItems2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transactions
  .transactWriteItems2({ xAmzTarget: XAmzTargetTransactWriteItems.DynamoDb20120810TransactWriteItems })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTransactWriteItems](src/models/xamz-target-transact-write-items.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transactions.transactWriteItems2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Transactions.TransactWriteItems2Error](src/resources/transactions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transactions.transactWriteItems2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Transactions.TransactWriteItems2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ttl

> Source: [Ttl](src/resources/ttl.ts)

<details>
<summary><code>describeTimeToLive(request: Ttl.DescribeTimeToLiveRequest, options?: RequestOptions): ApiPromise&lt;undefined, Ttl.DescribeTimeToLiveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gives a description of the Time to Live (TTL) status on the specified table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.ttl.describeTimeToLive({
    xAmzTarget: XAmzTargetAmazonDynamoDbTtlApi.DynamoDb20120810DescribeTimeToLive,
  });
} catch (err) {
  // TODO: Handle 'err' of type Ttl.DescribeTimeToLiveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ttl
  .describeTimeToLive({ xAmzTarget: XAmzTargetAmazonDynamoDbTtlApi.DynamoDb20120810DescribeTimeToLive })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonDynamoDbTtlApi](src/models/xamz-target-amazon-dynamo-db-ttl-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ttl.describeTimeToLive(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Ttl.DescribeTimeToLiveError](src/resources/ttl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ttl.describeTimeToLive(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Ttl.DescribeTimeToLiveError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTimeToLive(request: Ttl.UpdateTimeToLiveRequest, options?: RequestOptions): ApiPromise&lt;undefined, Ttl.UpdateTimeToLiveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The UpdateTimeToLive method enables or disables Time to Live (TTL) for the specified table. A successful UpdateTimeToLive call returns the current TimeToLiveSpecification. It can take up to one hour for the change to fully process. Any additional UpdateTimeToLive calls for the same table during this one hour duration result in a ValidationException. TTL compares the current time in epoch time format to the time stored in the TTL attribute of an item. If the epoch time value stored in the attribute is less than the current time, the item is marked as expired and subsequently deleted. The epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC. DynamoDB deletes expired items on a best-effort basis to ensure availability of throughput for other data operations. DynamoDB typically deletes expired items within two days of expiration. The exact duration within which an item gets deleted after expiration is specific to the nature of the workload. Items that have expired and not been deleted will still show up in reads, queries, and scans. As items are deleted, they are removed from any local secondary index and global secondary index immediately in the sam

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.ttl.updateTimeToLive({
    xAmzTarget: XAmzTargetUpdateTimeToLive.DynamoDb20120810UpdateTimeToLive,
  });
} catch (err) {
  // TODO: Handle 'err' of type Ttl.UpdateTimeToLiveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ttl
  .updateTimeToLive({ xAmzTarget: XAmzTargetUpdateTimeToLive.DynamoDb20120810UpdateTimeToLive })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTimeToLive](src/models/xamz-target-update-time-to-live.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ttl.updateTimeToLive(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Ttl.UpdateTimeToLiveError](src/resources/ttl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ttl.updateTimeToLive(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Ttl.UpdateTimeToLiveError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDynamodbError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

