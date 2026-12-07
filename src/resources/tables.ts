import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbTablesApiSchema,
  type XAmzTargetAmazonDynamoDbTablesApi,
} from "../models/xamz-target-amazon-dynamo-db-tables-api.js";
import {
  xAmzTargetDeleteTableSchema,
  type XAmzTargetDeleteTable,
} from "../models/xamz-target-delete-table.js";
import {
  xAmzTargetDescribeEndpointsSchema,
  type XAmzTargetDescribeEndpoints,
} from "../models/xamz-target-describe-endpoints.js";
import {
  xAmzTargetDescribeLimitsSchema,
  type XAmzTargetDescribeLimits,
} from "../models/xamz-target-describe-limits.js";
import {
  xAmzTargetDescribeTableReplicaAutoScalingSchema,
  type XAmzTargetDescribeTableReplicaAutoScaling,
} from "../models/xamz-target-describe-table-replica-auto-scaling.js";
import {
  xAmzTargetDescribeTableSchema,
  type XAmzTargetDescribeTable,
} from "../models/xamz-target-describe-table.js";
import {
  xAmzTargetExportTableToPointInTimeSchema,
  type XAmzTargetExportTableToPointInTime,
} from "../models/xamz-target-export-table-to-point-in-time.js";
import {
  xAmzTargetImportTableSchema,
  type XAmzTargetImportTable,
} from "../models/xamz-target-import-table.js";
import { xAmzTargetListTablesSchema, type XAmzTargetListTables } from "../models/xamz-target-list-tables.js";
import {
  xAmzTargetRestoreTableFromBackupSchema,
  type XAmzTargetRestoreTableFromBackup,
} from "../models/xamz-target-restore-table-from-backup.js";
import {
  xAmzTargetRestoreTableToPointInTimeSchema,
  type XAmzTargetRestoreTableToPointInTime,
} from "../models/xamz-target-restore-table-to-point-in-time.js";
import {
  xAmzTargetUpdateTableReplicaAutoScalingSchema,
  type XAmzTargetUpdateTableReplicaAutoScaling,
} from "../models/xamz-target-update-table-replica-auto-scaling.js";
import {
  xAmzTargetUpdateTableSchema,
  type XAmzTargetUpdateTable,
} from "../models/xamz-target-update-table.js";
import type { Servers } from "../servers.js";

export class Tables {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Table
   *
   * @remarks
   * The CreateTable operation adds a new table to your account. In an Amazon Web Services account,
   * table names must be unique within each Region. That is, you can have two tables with same name
   * if you create the tables in different Regions. CreateTable is an asynchronous operation. Upon
   * receiving a CreateTable request, DynamoDB immediately returns a response with a TableStatus of
   * CREATING. After the table is created, DynamoDB sets the TableStatus to ACTIVE. You can perform
   * read and write operations only on an ACTIVE table. You can optionally define secondary indexes
   * on the new table, as part of the CreateTable operation. If you want to create multiple tables
   * with secondary indexes on them, you must create the tables sequentially. Only one table with
   * secondary indexes can be in the CREATING state at any given time. You can use the DescribeTable
   * action to check the table status.
   *
   * @returns Success
   *
   * @throws {@link Tables.CreateTableError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTable(
    request: Tables.CreateTableRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.CreateTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonDynamoDbTablesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.CreateTableError,
      },
      options,
    );
  }

  /**
   * Delete Table
   *
   * @remarks
   * The DeleteTable operation deletes a table and all of its items. After a DeleteTable request,
   * the specified table is in the DELETING state until DynamoDB completes the deletion. If the
   * table is in the ACTIVE state, you can delete it. If a table is in CREATING or UPDATING states,
   * then DynamoDB returns a ResourceInUseException. If the specified table does not exist, DynamoDB
   * returns a ResourceNotFoundException. If table is already in the DELETING state, no error is
   * returned. DynamoDB might continue to accept data read and write operations, such as GetItem and
   * PutItem, on a table in the DELETING state until the table deletion is complete. For the full
   * list of table states, see TableStatus. When you delete a table, any indexes on that table are
   * also deleted. If you have DynamoDB Streams enabled on the table, then the corresponding stream
   * on that table goes into the DISABLED state, and the stream is automatically deleted after 24
   * hours. Use the DescribeTable action to check the status of the table.
   *
   * @returns Success
   *
   * @throws {@link Tables.DeleteTableError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTable(
    request: Tables.DeleteTableRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.DeleteTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.DeleteTableError,
      },
      options,
    );
  }

  /**
   * Describe Endpoints
   *
   * @remarks
   * Returns the regional endpoint information. For more information on policy permissions, please
   * see Internetwork traffic privacy.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEndpoints(
    request: Tables.DescribeEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEndpointsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Limits
   *
   * @remarks
   * Returns the current provisioned-capacity quotas for your Amazon Web Services account in a
   * Region, both for the Region as a whole and for any one DynamoDB table that you create there.
   * When you establish an Amazon Web Services account, the account has initial quotas on the
   * maximum read capacity units and write capacity units that you can provision across all of your
   * DynamoDB tables in a given Region. Also, there are per-table quotas that apply when you create
   * a table there. For more information, see Service, Account, and Table Quotas page in the Amazon
   * DynamoDB Developer Guide. Although you can increase these quotas by filing a case at Amazon Web
   * Services Support Center, obtaining the increase is not instantaneous. The DescribeLimits action
   * lets you write code to compare the capacity you are currently using to those quotas imposed by
   * your account so that you have enough time to apply for an increase before you hit a quota. For
   * example, you could use one of the Amazon Web Services SDKs to do the following: Call
   * DescribeLimits for a particular Region to obtain your current account quotas on provisioned
   * capacity there. Create a variable to hold the aggregate read capacity units provisio
   *
   * @returns Success
   *
   * @throws {@link Tables.DescribeLimitsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeLimits(
    request: Tables.DescribeLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.DescribeLimitsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeLimits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeLimitsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.DescribeLimitsError,
      },
      options,
    );
  }

  /**
   * Describe Table
   *
   * @remarks
   * Returns information about the table, including the current status of the table, when it was
   * created, the primary key schema, and any indexes on the table. If you issue a DescribeTable
   * request immediately after a CreateTable request, DynamoDB might return a
   * ResourceNotFoundException. This is because DescribeTable uses an eventually consistent query,
   * and the metadata for your table might not be available at that moment. Wait for a few seconds,
   * and then try the DescribeTable request again.
   *
   * @returns Success
   *
   * @throws {@link Tables.DescribeTableError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTable(
    request: Tables.DescribeTableRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.DescribeTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.DescribeTableError,
      },
      options,
    );
  }

  /**
   * Describe Table Replica Auto Scaling
   *
   * @remarks
   * Describes auto scaling settings across replicas of the global table at once.
   *
   * @returns Success
   *
   * @throws {@link Tables.DescribeTableReplicaAutoScalingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTableReplicaAutoScaling(
    request: Tables.DescribeTableReplicaAutoScalingRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.DescribeTableReplicaAutoScalingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTableReplicaAutoScaling"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeTableReplicaAutoScalingSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.DescribeTableReplicaAutoScalingError,
      },
      options,
    );
  }

  /**
   * Export Table To Point In Time
   *
   * @remarks
   * Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you
   * can export data from any time within the point in time recovery window.
   *
   * @returns Success
   *
   * @throws {@link Tables.ExportTableToPointInTime2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportTableToPointInTime2(
    request: Tables.ExportTableToPointInTime2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.ExportTableToPointInTime2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ExportTableToPointInTime"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetExportTableToPointInTimeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.ExportTableToPointInTime2Error,
      },
      options,
    );
  }

  /**
   * Import Table
   *
   * @remarks
   * Imports table data from an S3 bucket.
   *
   * @returns Success
   *
   * @throws {@link Tables.ImportTable2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importTable2(
    request: Tables.ImportTable2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.ImportTable2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ImportTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetImportTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.ImportTable2Error,
      },
      options,
    );
  }

  /**
   * List Tables
   *
   * @remarks
   * Returns an array of table names associated with the current account and endpoint. The output
   * from ListTables is paginated, with each page returning a maximum of 100 table names.
   *
   * @returns Success
   *
   * @throws {@link Tables.ListTablesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTables(
    request: Tables.ListTablesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.ListTablesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTablesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.ListTablesError,
      },
      options,
    );
  }

  /**
   * Restore Table From Backup
   *
   * @remarks
   * Creates a new table from an existing backup. Any number of users can execute up to 50
   * concurrent restores (any type of restore) in a given account. You can call
   * RestoreTableFromBackup at a maximum rate of 10 times per second. You must manually set up the
   * following on the restored table: Auto scaling policies IAM policies Amazon CloudWatch metrics
   * and alarms Tags Stream settings Time to Live (TTL) settings
   *
   * @returns Success
   *
   * @throws {@link Tables.RestoreTableFromBackup2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreTableFromBackup2(
    request: Tables.RestoreTableFromBackup2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.RestoreTableFromBackup2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RestoreTableFromBackup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRestoreTableFromBackupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.RestoreTableFromBackup2Error,
      },
      options,
    );
  }

  /**
   * Restore Table To Point In Time
   *
   * @remarks
   * Restores the specified table to the specified point in time within EarliestRestorableDateTime
   * and LatestRestorableDateTime. You can restore your table to any point in time in the last 35
   * days. You can set the recovery period to any value between 1 and 35 days. Any number of users
   * can execute up to 50 concurrent restores (any type of restore) in a given account. When you
   * restore using point in time recovery, DynamoDB restores your table data to the state based on
   * the selected date and time (day:hour:minute:second) to a new table. Along with data, the
   * following are also included on the new restored table using point in time recovery: Global
   * secondary indexes (GSIs) Local secondary indexes (LSIs) Provisioned read and write capacity
   * Encryption settings All these settings come from the current settings of the source table at
   * the time of restore. You must manually set up the following on the restored table: Auto scaling
   * policies IAM policies Amazon CloudWatch metrics and alarms Tags Stream settings Time to Live
   * (TTL) settings Point in time recovery settings
   *
   * @returns Success
   *
   * @throws {@link Tables.RestoreTableToPointInTime2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreTableToPointInTime2(
    request: Tables.RestoreTableToPointInTime2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.RestoreTableToPointInTime2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RestoreTableToPointInTime"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRestoreTableToPointInTimeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.RestoreTableToPointInTime2Error,
      },
      options,
    );
  }

  /**
   * Update Table
   *
   * @remarks
   * Modifies the provisioned throughput settings, global secondary indexes, DynamoDB Streams
   * settings, or global table replica settings for a given table. You can only perform one of the
   * following operations at once: Modify the provisioned throughput settings of the table. Remove a
   * global secondary index from the table. Create a new global secondary index on the table. After
   * the index begins backfilling, you can use UpdateTable to perform other operations. Enable or
   * disable disassociation protection for the local global table replica. Disassociate the local
   * global table replica and keep it as a standalone regional table. The Disassociate action must
   * be the only replica update in the request. If the request includes any other update,
   * UpdateTable fails with a ValidationException and the disassociation does not start. UpdateTable
   * is an asynchronous operation; while it's executing, the table status changes from ACTIVE to
   * UPDATING. While it's UPDATING, you can't issue another UpdateTable request. Use DescribeTable
   * to monitor the table's status. To use this operation to disassociate a local replica, you must
   * have the dynamodb:UpdateTable and dynamodb:DisassociateTableReplica IAM permissions
   *
   * @returns Success
   *
   * @throws {@link Tables.UpdateTableError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTable(
    request: Tables.UpdateTableRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.UpdateTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.UpdateTableError,
      },
      options,
    );
  }

  /**
   * Update Table Replica Auto Scaling
   *
   * @remarks
   * Updates auto scaling settings on your global tables at once.
   *
   * @returns Success
   *
   * @throws {@link Tables.UpdateTableReplicaAutoScalingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTableReplicaAutoScaling(
    request: Tables.UpdateTableReplicaAutoScalingRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tables.UpdateTableReplicaAutoScalingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTableReplicaAutoScaling"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateTableReplicaAutoScalingSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tables.UpdateTableReplicaAutoScalingError,
      },
      options,
    );
  }
}

export namespace Tables {
  export type CreateTableRequest = {
    xAmzTarget: XAmzTargetAmazonDynamoDbTablesApi;
  };

  export class CreateTableError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTableError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTableRequest = {
    xAmzTarget: XAmzTargetDeleteTable;
  };

  export class DeleteTableError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTableError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEndpointsRequest = {
    xAmzTarget: XAmzTargetDescribeEndpoints;
  };

  export type DescribeLimitsRequest = {
    xAmzTarget: XAmzTargetDescribeLimits;
  };

  export class DescribeLimitsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error421", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLimitsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTableRequest = {
    xAmzTarget: XAmzTargetDescribeTable;
  };

  export class DescribeTableError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTableError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTableReplicaAutoScalingRequest = {
    xAmzTarget: XAmzTargetDescribeTableReplicaAutoScaling;
  };

  export class DescribeTableReplicaAutoScalingError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTableReplicaAutoScalingError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ExportTableToPointInTime2Request = {
    xAmzTarget: XAmzTargetExportTableToPointInTime;
  };

  export class ExportTableToPointInTime2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ExportTableToPointInTime2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ImportTable2Request = {
    xAmzTarget: XAmzTargetImportTable;
  };

  export class ImportTable2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ImportTable2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTablesRequest = {
    xAmzTarget: XAmzTargetListTables;
  };

  export class ListTablesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error421", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTablesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type RestoreTableFromBackup2Request = {
    xAmzTarget: XAmzTargetRestoreTableFromBackup;
  };

  export class RestoreTableFromBackup2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestoreTableFromBackup2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type RestoreTableToPointInTime2Request = {
    xAmzTarget: XAmzTargetRestoreTableToPointInTime;
  };

  export class RestoreTableToPointInTime2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestoreTableToPointInTime2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTableRequest = {
    xAmzTarget: XAmzTargetUpdateTable;
  };

  export class UpdateTableError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTableError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTableReplicaAutoScalingRequest = {
    xAmzTarget: XAmzTargetUpdateTableReplicaAutoScaling;
  };

  export class UpdateTableReplicaAutoScalingError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTableReplicaAutoScalingError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
