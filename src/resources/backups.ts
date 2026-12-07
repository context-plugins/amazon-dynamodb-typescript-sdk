import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteBackupSchema,
  type XAmzTargetDeleteBackup,
} from "../models/xamz-target-delete-backup.js";
import {
  xAmzTargetDescribeBackupSchema,
  type XAmzTargetDescribeBackup,
} from "../models/xamz-target-describe-backup.js";
import {
  xAmzTargetDescribeContinuousBackupsSchema,
  type XAmzTargetDescribeContinuousBackups,
} from "../models/xamz-target-describe-continuous-backups.js";
import {
  xAmzTargetListBackupsSchema,
  type XAmzTargetListBackups,
} from "../models/xamz-target-list-backups.js";
import {
  xAmzTargetRestoreTableFromBackupSchema,
  type XAmzTargetRestoreTableFromBackup,
} from "../models/xamz-target-restore-table-from-backup.js";
import {
  xAmzTargetRestoreTableToPointInTimeSchema,
  type XAmzTargetRestoreTableToPointInTime,
} from "../models/xamz-target-restore-table-to-point-in-time.js";
import {
  xAmzTargetUpdateContinuousBackupsSchema,
  type XAmzTargetUpdateContinuousBackups,
} from "../models/xamz-target-update-continuous-backups.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Backups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Backup
   *
   * @remarks
   * Creates a backup for an existing table. Each time you create an on-demand backup, the entire
   * table data is backed up. There is no limit to the number of on-demand backups that can be
   * taken. When you create an on-demand backup, a time marker of the request is cataloged, and the
   * backup is created asynchronously, by applying all changes until the time of the request to the
   * last full table snapshot. Backup requests are processed instantaneously and become available
   * for restore within minutes. You can call CreateBackup at a maximum rate of 50 times per second.
   * All backups in DynamoDB work without consuming any provisioned throughput on the table. If you
   * submit a backup request on 2018-12-14 at 14:25:00, the backup is guaranteed to contain all data
   * committed to the table up to 14:24:00, and data committed after 14:26:00 will not be. The
   * backup might contain data modifications made between 14:24:00 and 14:26:00. On-demand backup
   * does not support causal consistency. Along with data, the following are also included on the
   * backups: Global secondary indexes (GSIs) Local secondary indexes (LSIs) Streams Provisioned
   * read and write capacity
   *
   * @returns Success
   *
   * @throws {@link Backups.CreateBackupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBackup(
    request: Backups.CreateBackupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Backups.CreateBackupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateBackup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Backups.CreateBackupError,
      },
      options,
    );
  }

  /**
   * Delete Backup
   *
   * @remarks
   * Deletes an existing backup of a table. You can call DeleteBackup at a maximum rate of 10 times
   * per second.
   *
   * @returns Success
   *
   * @throws {@link Backups.DeleteBackupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBackup(
    request: Backups.DeleteBackupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Backups.DeleteBackupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteBackup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBackupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Backups.DeleteBackupError,
      },
      options,
    );
  }

  /**
   * Describe Backup
   *
   * @remarks
   * Describes an existing backup of a table. You can call DescribeBackup at a maximum rate of 10
   * times per second.
   *
   * @returns Success
   *
   * @throws {@link Backups.DescribeBackupError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeBackup(
    request: Backups.DescribeBackupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Backups.DescribeBackupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeBackup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeBackupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Backups.DescribeBackupError,
      },
      options,
    );
  }

  /**
   * Describe Continuous Backups
   *
   * @remarks
   * Checks the status of continuous backups and point in time recovery on the specified table.
   * Continuous backups are ENABLED on all tables at table creation. If point in time recovery is
   * enabled, PointInTimeRecoveryStatus will be set to ENABLED. After continuous backups and point
   * in time recovery are enabled, you can restore to any point in time within
   * EarliestRestorableDateTime and LatestRestorableDateTime. LatestRestorableDateTime is typically
   * 5 minutes before the current time. You can restore your table to any point in time in the last
   * 35 days. You can set the recovery period to any value between 1 and 35 days. You can call
   * DescribeContinuousBackups at a maximum rate of 10 times per second.
   *
   * @returns Success
   *
   * @throws {@link Backups.DescribeContinuousBackupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeContinuousBackups(
    request: Backups.DescribeContinuousBackupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Backups.DescribeContinuousBackupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeContinuousBackups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeContinuousBackupsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Backups.DescribeContinuousBackupsError,
      },
      options,
    );
  }

  /**
   * List Backups
   *
   * @remarks
   * List DynamoDB backups that are associated with an Amazon Web Services account and weren't made
   * with Amazon Web Services Backup. To list these backups for a given table, specify TableName.
   * ListBackups returns a paginated list of results with at most 1 MB worth of items in a page. You
   * can also specify a maximum number of entries to be returned in a page. In the request, start
   * time is inclusive, but end time is exclusive. Note that these boundaries are for the time at
   * which the original backup was requested. You can call ListBackups a maximum of five times per
   * second. If you want to retrieve the complete list of backups made with Amazon Web Services
   * Backup, use the Amazon Web Services Backup list API.
   *
   * @returns Success
   *
   * @throws {@link Backups.ListBackupsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBackups(
    request: Backups.ListBackupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Backups.ListBackupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListBackups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListBackupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Backups.ListBackupsError,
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
   * @throws {@link Backups.RestoreTableFromBackupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreTableFromBackup(
    request: Backups.RestoreTableFromBackupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Backups.RestoreTableFromBackupError> {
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
        errorFactory: Backups.RestoreTableFromBackupError,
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
   * @throws {@link Backups.RestoreTableToPointInTimeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreTableToPointInTime(
    request: Backups.RestoreTableToPointInTimeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Backups.RestoreTableToPointInTimeError> {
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
        errorFactory: Backups.RestoreTableToPointInTimeError,
      },
      options,
    );
  }

  /**
   * Update Continuous Backups
   *
   * @remarks
   * UpdateContinuousBackups enables or disables point in time recovery for the specified table. A
   * successful UpdateContinuousBackups call returns the current ContinuousBackupsDescription.
   * Continuous backups are ENABLED on all tables at table creation. If point in time recovery is
   * enabled, PointInTimeRecoveryStatus will be set to ENABLED. Once continuous backups and point in
   * time recovery are enabled, you can restore to any point in time within
   * EarliestRestorableDateTime and LatestRestorableDateTime. LatestRestorableDateTime is typically
   * 5 minutes before the current time. You can restore your table to any point in time in the last
   * 35 days. You can set the RecoveryPeriodInDays to any value between 1 and 35 days.
   *
   * @returns Success
   *
   * @throws {@link Backups.UpdateContinuousBackupsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContinuousBackups(
    request: Backups.UpdateContinuousBackupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Backups.UpdateContinuousBackupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateContinuousBackups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateContinuousBackupsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Backups.UpdateContinuousBackupsError,
      },
      options,
    );
  }
}

export namespace Backups {
  export type CreateBackupRequest = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateBackupError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBackupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBackupRequest = {
    xAmzTarget: XAmzTargetDeleteBackup;
  };

  export class DeleteBackupError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBackupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type DescribeBackupRequest = {
    xAmzTarget: XAmzTargetDescribeBackup;
  };

  export class DescribeBackupError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBackupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type DescribeContinuousBackupsRequest = {
    xAmzTarget: XAmzTargetDescribeContinuousBackups;
  };

  export class DescribeContinuousBackupsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContinuousBackupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListBackupsRequest = {
    xAmzTarget: XAmzTargetListBackups;
  };

  export class ListBackupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error421", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListBackupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type RestoreTableFromBackupRequest = {
    xAmzTarget: XAmzTargetRestoreTableFromBackup;
  };

  export class RestoreTableFromBackupError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestoreTableFromBackupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type RestoreTableToPointInTimeRequest = {
    xAmzTarget: XAmzTargetRestoreTableToPointInTime;
  };

  export class RestoreTableToPointInTimeError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestoreTableToPointInTimeError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateContinuousBackupsRequest = {
    xAmzTarget: XAmzTargetUpdateContinuousBackups;
  };

  export class UpdateContinuousBackupsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContinuousBackupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }
}
