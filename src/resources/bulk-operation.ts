import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbBulkOperationApiSchema,
  type XAmzTargetAmazonDynamoDbBulkOperationApi,
} from "../models/xamz-target-amazon-dynamo-db-bulk-operation-api.js";
import {
  xAmzTargetDecreaseReplicationFactorSchema,
  type XAmzTargetDecreaseReplicationFactor,
} from "../models/xamz-target-decrease-replication-factor.js";
import {
  xAmzTargetDescribeBulkOperationSchema,
  type XAmzTargetDescribeBulkOperation,
} from "../models/xamz-target-describe-bulk-operation.js";
import {
  xAmzTargetIncreaseReplicationFactorSchema,
  type XAmzTargetIncreaseReplicationFactor,
} from "../models/xamz-target-increase-replication-factor.js";
import {
  xAmzTargetListBulkOperationsSchema,
  type XAmzTargetListBulkOperations,
} from "../models/xamz-target-list-bulk-operations.js";
import { xAmzTargetQuerySchema, type XAmzTargetQuery } from "../models/xamz-target-query.js";
import { xAmzTargetRebootNodeSchema, type XAmzTargetRebootNode } from "../models/xamz-target-reboot-node.js";
import { xAmzTargetScanSchema, type XAmzTargetScan } from "../models/xamz-target-scan.js";
import {
  xAmzTargetTransactGetItemsSchema,
  type XAmzTargetTransactGetItems,
} from "../models/xamz-target-transact-get-items.js";
import {
  xAmzTargetTransactWriteItemsSchema,
  type XAmzTargetTransactWriteItems,
} from "../models/xamz-target-transact-write-items.js";
import type { Servers } from "../servers.js";

export class BulkOperation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Bulk Operation
   *
   * @remarks
   * Cancels an in-progress bulk operation asynchronously. Cancellation doesn't remove items that
   * the operation has already written. Use DescribeBulkOperation to monitor the operation until it
   * reaches a terminal status.
   *
   * @returns Success
   *
   * @throws {@link BulkOperation.CancelBulkOperationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelBulkOperation(
    request: BulkOperation.CancelBulkOperationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, BulkOperation.CancelBulkOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelBulkOperation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonDynamoDbBulkOperationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BulkOperation.CancelBulkOperationError,
      },
      options,
    );
  }

  /**
   * Decrease Replication Factor
   *
   * @remarks
   * Removes one or more nodes from a DAX cluster. You cannot use DecreaseReplicationFactor to
   * remove the last node in a DAX cluster. If you need to do this, use DeleteCluster instead.
   *
   * @returns Success
   *
   * @throws {@link BulkOperation.DecreaseReplicationFactorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  decreaseReplicationFactor(
    request: BulkOperation.DecreaseReplicationFactorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BulkOperation.DecreaseReplicationFactorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DecreaseReplicationFactor"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDecreaseReplicationFactorSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BulkOperation.DecreaseReplicationFactorError,
      },
      options,
    );
  }

  /**
   * Describe Bulk Operation
   *
   * @remarks
   * Describes the specified bulk operation.
   *
   * @returns Success
   *
   * @throws {@link BulkOperation.DescribeBulkOperationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeBulkOperation(
    request: BulkOperation.DescribeBulkOperationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, BulkOperation.DescribeBulkOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeBulkOperation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeBulkOperationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BulkOperation.DescribeBulkOperationError,
      },
      options,
    );
  }

  /**
   * Increase Replication Factor
   *
   * @remarks
   * Adds one or more nodes to a DAX cluster.
   *
   * @returns Success
   *
   * @throws {@link BulkOperation.IncreaseReplicationFactorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  increaseReplicationFactor(
    request: BulkOperation.IncreaseReplicationFactorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BulkOperation.IncreaseReplicationFactorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#IncreaseReplicationFactor"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetIncreaseReplicationFactorSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BulkOperation.IncreaseReplicationFactorError,
      },
      options,
    );
  }

  /**
   * List Bulk Operations
   *
   * @remarks
   * Lists bulk operations that started within the past 90 days for the current Amazon Web Services
   * account and Amazon Web Services Region, with the most recent operations first. Results are
   * paginated. Use the NextToken parameter to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link BulkOperation.ListBulkOperationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBulkOperations(
    request: BulkOperation.ListBulkOperationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, BulkOperation.ListBulkOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListBulkOperations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListBulkOperationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BulkOperation.ListBulkOperationsError,
      },
      options,
    );
  }

  /**
   * Query
   *
   * @remarks
   * You must provide the name of the partition key attribute and a single value for that attribute.
   * Query returns all items with that partition key value. Optionally, you can provide a sort key
   * attribute and use a comparison operator to refine the search results. Use the
   * KeyConditionExpression parameter to provide a specific value for the partition key. The Query
   * operation will return all of the items from the table or index with that partition key value.
   * You can optionally narrow the scope of the Query operation by specifying a sort key value and a
   * comparison operator in KeyConditionExpression. To further refine the Query results, you can
   * optionally provide a FilterExpression. A FilterExpression determines which items within the
   * results should be returned to you. All of the other results are discarded. A Query operation
   * always returns a result set. If no matching items are found, the result set will be empty.
   * Queries that do not return results consume the minimum number of read capacity units for that
   * type of read operation. DynamoDB calculates the number of read capacity units consumed based on
   * item size, not on the amount of data that is returned to an application. The number of cap
   *
   * @returns Success
   *
   * @throws {@link BulkOperation.QueryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  query(
    request: BulkOperation.QueryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, BulkOperation.QueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Query"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BulkOperation.QueryError,
      },
      options,
    );
  }

  /**
   * Reboot Node
   *
   * @remarks
   * Reboots a single node of a DAX cluster. The reboot action takes place as soon as possible.
   * During the reboot, the node status is set to REBOOTING. RebootNode restarts the DAX engine
   * process and does not remove the contents of the cache.
   *
   * @returns Success
   *
   * @throws {@link BulkOperation.RebootNodeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rebootNode(
    request: BulkOperation.RebootNodeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BulkOperation.RebootNodeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#RebootNode"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRebootNodeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BulkOperation.RebootNodeError,
      },
      options,
    );
  }

  /**
   * Scan
   *
   * @remarks
   * The Scan operation returns one or more items and item attributes by accessing every item in a
   * table or a secondary index. To have DynamoDB return fewer items, you can provide a
   * FilterExpression operation. If the total size of scanned items exceeds the maximum dataset size
   * limit of 1 MB, the scan completes and results are returned to the user. The LastEvaluatedKey
   * value is also returned and the requestor can use the LastEvaluatedKey to continue the scan in a
   * subsequent operation. Each scan response also includes number of items that were scanned
   * (ScannedCount) as part of the request. If using a FilterExpression, a scan result can result in
   * no items meeting the criteria and the Count will result in zero. If you did not use a
   * FilterExpression in the scan request, then Count is the same as ScannedCount. Count and
   * ScannedCount only return the count of items specific to a single scan request and, unless the
   * table is less than 1MB, do not represent the total number of items in the table. A single Scan
   * operation first reads up to the maximum number of items set (if using the Limit parameter) or a
   * maximum of 1 MB of data and then applies any filtering to the results if a FilterExpression is
   *
   * @returns Success
   *
   * @throws {@link BulkOperation.ScanError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  scan(
    request: BulkOperation.ScanRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, BulkOperation.ScanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#Scan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetScanSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BulkOperation.ScanError,
      },
      options,
    );
  }

  /**
   * Transact Get Items
   *
   * @remarks
   * TransactGetItems is a synchronous operation that atomically retrieves multiple items from one
   * or more tables (but not from indexes) in a single account and Region. A TransactGetItems call
   * can contain up to 100 TransactGetItem objects, each of which contains a Get structure that
   * specifies an item to retrieve from a table in the account and Region. A call to
   * TransactGetItems cannot retrieve items from tables in more than one Amazon Web Services account
   * or Region. The aggregate size of the items in the transaction cannot exceed 4 MB. DynamoDB
   * rejects the entire TransactGetItems request if any of the following is true: A conflicting
   * operation is in the process of updating an item to be read. There is insufficient provisioned
   * capacity for the transaction to be completed. There is a user error, such as an invalid data
   * format. The aggregate size of the items in the transaction exceeded 4 MB.
   *
   * @returns Success
   *
   * @throws {@link BulkOperation.TransactGetItemsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  transactGetItems(
    request: BulkOperation.TransactGetItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, BulkOperation.TransactGetItemsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TransactGetItems"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTransactGetItemsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BulkOperation.TransactGetItemsError,
      },
      options,
    );
  }

  /**
   * Transact Write Items
   *
   * @remarks
   * TransactWriteItems is a synchronous write operation that groups up to 100 action requests.
   * These actions can target items in different tables, but not in different Amazon Web Services
   * accounts or Regions, and no two actions can target the same item. For example, you cannot both
   * ConditionCheck and Update the same item. The aggregate size of the items in the transaction
   * cannot exceed 4 MB. The actions are completed atomically so that either all of them succeed, or
   * all of them fail. They are defined by the following objects: Put — Initiates a PutItem
   * operation to write a new item. This structure specifies the primary key of the item to be
   * written, the name of the table to write it in, an optional condition expression that must be
   * satisfied for the write to succeed, a list of the item's attributes, and a field indicating
   * whether to retrieve the item's attributes if the condition is not met. Update — Initiates an
   * UpdateItem operation to update an existing item. This structure specifies the primary key of
   * the item to be updated, the name of the table where it resides, an optional condition
   * expression that must be satisfied for the update to succeed, an expression that defines one or
   * more
   *
   * @returns Success
   *
   * @throws {@link BulkOperation.TransactWriteItemsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  transactWriteItems(
    request: BulkOperation.TransactWriteItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, BulkOperation.TransactWriteItemsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TransactWriteItems"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTransactWriteItemsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BulkOperation.TransactWriteItemsError,
      },
      options,
    );
  }
}

export namespace BulkOperation {
  export type CancelBulkOperationRequest = {
    xAmzTarget: XAmzTargetAmazonDynamoDbBulkOperationApi;
  };

  export class CancelBulkOperationError extends ApiError {
    declare readonly payload: Declared<"error421", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelBulkOperationError> = [
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DecreaseReplicationFactorRequestParams = {
    xAmzTarget: XAmzTargetDecreaseReplicationFactor;
  };

  export class DecreaseReplicationFactorError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DecreaseReplicationFactorError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeBulkOperationRequest = {
    xAmzTarget: XAmzTargetDescribeBulkOperation;
  };

  export class DescribeBulkOperationError extends ApiError {
    declare readonly payload: Declared<"error421", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBulkOperationError> = [
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type IncreaseReplicationFactorRequestParams = {
    xAmzTarget: XAmzTargetIncreaseReplicationFactor;
  };

  export class IncreaseReplicationFactorError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<IncreaseReplicationFactorError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListBulkOperationsRequest = {
    xAmzTarget: XAmzTargetListBulkOperations;
  };

  export class ListBulkOperationsError extends ApiError {
    declare readonly payload: Declared<"error421", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListBulkOperationsError> = [
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type QueryRequest = {
    xAmzTarget: XAmzTargetQuery;
  };

  export class QueryError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<QueryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RebootNodeRequestParams = {
    xAmzTarget: XAmzTargetRebootNode;
  };

  export class RebootNodeError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RebootNodeError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ScanRequest = {
    xAmzTarget: XAmzTargetScan;
  };

  export class ScanError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ScanError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TransactGetItemsRequest = {
    xAmzTarget: XAmzTargetTransactGetItems;
  };

  export class TransactGetItemsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TransactGetItemsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TransactWriteItemsRequest = {
    xAmzTarget: XAmzTargetTransactWriteItems;
  };

  export class TransactWriteItemsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TransactWriteItemsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }
}
