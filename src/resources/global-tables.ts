import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbGlobalTablesApiSchema,
  type XAmzTargetAmazonDynamoDbGlobalTablesApi,
} from "../models/xamz-target-amazon-dynamo-db-global-tables-api.js";
import {
  xAmzTargetDescribeGlobalTableSettingsSchema,
  type XAmzTargetDescribeGlobalTableSettings,
} from "../models/xamz-target-describe-global-table-settings.js";
import {
  xAmzTargetDescribeGlobalTableSchema,
  type XAmzTargetDescribeGlobalTable,
} from "../models/xamz-target-describe-global-table.js";
import {
  xAmzTargetListGlobalTablesSchema,
  type XAmzTargetListGlobalTables,
} from "../models/xamz-target-list-global-tables.js";
import {
  xAmzTargetUpdateGlobalTableSettingsSchema,
  type XAmzTargetUpdateGlobalTableSettings,
} from "../models/xamz-target-update-global-table-settings.js";
import {
  xAmzTargetUpdateGlobalTableSchema,
  type XAmzTargetUpdateGlobalTable,
} from "../models/xamz-target-update-global-table.js";
import type { Servers } from "../servers.js";

export class GlobalTables {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Global Table
   *
   * @remarks
   * Creates a global table from an existing table. A global table creates a replication
   * relationship between two or more DynamoDB tables with the same table name in the provided
   * Regions. This documentation is for version 2017.11.29 (Legacy) of global tables, which should
   * be avoided for new global tables. Customers should use Global Tables version 2019.11.21
   * (Current) when possible, because it provides greater flexibility, higher efficiency, and
   * consumes less write capacity than 2017.11.29 (Legacy). To determine which version you're using,
   * see Determining the global table version you are using. To update existing global tables from
   * version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see Upgrading global tables. If
   * you want to add a new replica table to a global table, each of the following conditions must be
   * true: The table must have the same primary key as all of the other replicas. The table must
   * have the same name as all of the other replicas. The table must have DynamoDB Streams enabled,
   * with the stream containing both the new and the old images of the item. None of the replica
   * tables in the global table can contain any data. If global secondary indexes are specified,
   * then
   *
   * @returns Success
   *
   * @throws {@link GlobalTables.CreateGlobalTableError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGlobalTable(
    request: GlobalTables.CreateGlobalTableRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GlobalTables.CreateGlobalTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateGlobalTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonDynamoDbGlobalTablesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GlobalTables.CreateGlobalTableError,
      },
      options,
    );
  }

  /**
   * Describe Global Table
   *
   * @remarks
   * Returns information about the specified global table. This documentation is for version
   * 2017.11.29 (Legacy) of global tables, which should be avoided for new global tables. Customers
   * should use Global Tables version 2019.11.21 (Current) when possible, because it provides
   * greater flexibility, higher efficiency, and consumes less write capacity than 2017.11.29
   * (Legacy). To determine which version you're using, see Determining the global table version you
   * are using. To update existing global tables from version 2017.11.29 (Legacy) to version
   * 2019.11.21 (Current), see Upgrading global tables.
   *
   * @returns Success
   *
   * @throws {@link GlobalTables.DescribeGlobalTableError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGlobalTable(
    request: GlobalTables.DescribeGlobalTableRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GlobalTables.DescribeGlobalTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGlobalTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeGlobalTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GlobalTables.DescribeGlobalTableError,
      },
      options,
    );
  }

  /**
   * Describe Global Table Settings
   *
   * @remarks
   * Describes Region-specific settings for a global table. This documentation is for version
   * 2017.11.29 (Legacy) of global tables, which should be avoided for new global tables. Customers
   * should use Global Tables version 2019.11.21 (Current) when possible, because it provides
   * greater flexibility, higher efficiency, and consumes less write capacity than 2017.11.29
   * (Legacy). To determine which version you're using, see Determining the global table version you
   * are using. To update existing global tables from version 2017.11.29 (Legacy) to version
   * 2019.11.21 (Current), see Upgrading global tables.
   *
   * @returns Success
   *
   * @throws {@link GlobalTables.DescribeGlobalTableSettingsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGlobalTableSettings(
    request: GlobalTables.DescribeGlobalTableSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GlobalTables.DescribeGlobalTableSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGlobalTableSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeGlobalTableSettingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GlobalTables.DescribeGlobalTableSettingsError,
      },
      options,
    );
  }

  /**
   * List Global Tables
   *
   * @remarks
   * Lists all global tables that have a replica in the specified Region. This documentation is for
   * version 2017.11.29 (Legacy) of global tables, which should be avoided for new global tables.
   * Customers should use Global Tables version 2019.11.21 (Current) when possible, because it
   * provides greater flexibility, higher efficiency, and consumes less write capacity than
   * 2017.11.29 (Legacy). To determine which version you're using, see Determining the global table
   * version you are using. To update existing global tables from version 2017.11.29 (Legacy) to
   * version 2019.11.21 (Current), see Upgrading global tables.
   *
   * @returns Success
   *
   * @throws {@link GlobalTables.ListGlobalTablesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGlobalTables(
    request: GlobalTables.ListGlobalTablesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GlobalTables.ListGlobalTablesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListGlobalTables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListGlobalTablesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GlobalTables.ListGlobalTablesError,
      },
      options,
    );
  }

  /**
   * Update Global Table
   *
   * @remarks
   * Adds or removes replicas in the specified global table. The global table must already exist to
   * be able to use this operation. Any replica to be added must be empty, have the same name as the
   * global table, have the same key schema, have DynamoDB Streams enabled, and have the same
   * provisioned and maximum write capacity units. This documentation is for version 2017.11.29
   * (Legacy) of global tables, which should be avoided for new global tables. Customers should use
   * Global Tables version 2019.11.21 (Current) when possible, because it provides greater
   * flexibility, higher efficiency, and consumes less write capacity than 2017.11.29 (Legacy). To
   * determine which version you're using, see Determining the global table version you are using.
   * To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21
   * (Current), see Upgrading global tables. If you are using global tables Version 2019.11.21
   * (Current) you can use UpdateTable instead. Although you can use UpdateGlobalTable to add
   * replicas and remove replicas in a single request, for simplicity we recommend that you issue
   * separate requests for adding or removing replicas. If global secondary indexes are specified,
   * then t
   *
   * @returns Success
   *
   * @throws {@link GlobalTables.UpdateGlobalTableError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGlobalTable(
    request: GlobalTables.UpdateGlobalTableRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GlobalTables.UpdateGlobalTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateGlobalTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateGlobalTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GlobalTables.UpdateGlobalTableError,
      },
      options,
    );
  }

  /**
   * Update Global Table Settings
   *
   * @remarks
   * Updates settings for a global table. This documentation is for version 2017.11.29 (Legacy) of
   * global tables, which should be avoided for new global tables. Customers should use Global
   * Tables version 2019.11.21 (Current) when possible, because it provides greater flexibility,
   * higher efficiency, and consumes less write capacity than 2017.11.29 (Legacy). To determine
   * which version you're using, see Determining the global table version you are using. To update
   * existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see
   * Upgrading global tables.
   *
   * @returns Success
   *
   * @throws {@link GlobalTables.UpdateGlobalTableSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGlobalTableSettings(
    request: GlobalTables.UpdateGlobalTableSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GlobalTables.UpdateGlobalTableSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateGlobalTableSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateGlobalTableSettingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GlobalTables.UpdateGlobalTableSettingsError,
      },
      options,
    );
  }
}

export namespace GlobalTables {
  export type CreateGlobalTableRequest = {
    xAmzTarget: XAmzTargetAmazonDynamoDbGlobalTablesApi;
  };

  export class CreateGlobalTableError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGlobalTableError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGlobalTableRequest = {
    xAmzTarget: XAmzTargetDescribeGlobalTable;
  };

  export class DescribeGlobalTableError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGlobalTableError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGlobalTableSettingsRequest = {
    xAmzTarget: XAmzTargetDescribeGlobalTableSettings;
  };

  export class DescribeGlobalTableSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGlobalTableSettingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type ListGlobalTablesRequest = {
    xAmzTarget: XAmzTargetListGlobalTables;
  };

  export class ListGlobalTablesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error421", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListGlobalTablesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type UpdateGlobalTableRequest = {
    xAmzTarget: XAmzTargetUpdateGlobalTable;
  };

  export class UpdateGlobalTableError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGlobalTableError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type UpdateGlobalTableSettingsRequest = {
    xAmzTarget: XAmzTargetUpdateGlobalTableSettings;
  };

  export class UpdateGlobalTableSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGlobalTableSettingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }
}
