import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbQueriesApiSchema,
  type XAmzTargetAmazonDynamoDbQueriesApi,
} from "../models/xamz-target-amazon-dynamo-db-queries-api.js";
import {
  xAmzTargetExecuteTransactionSchema,
  type XAmzTargetExecuteTransaction,
} from "../models/xamz-target-execute-transaction.js";
import { xAmzTargetQuerySchema, type XAmzTargetQuery } from "../models/xamz-target-query.js";
import { xAmzTargetScanSchema, type XAmzTargetScan } from "../models/xamz-target-scan.js";
import type { Servers } from "../servers.js";

export class Queries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Execute Statement
   *
   * @remarks
   * This operation allows you to perform reads and singleton writes on data stored in DynamoDB,
   * using PartiQL. For PartiQL reads (SELECT statement), if the total number of processed items
   * exceeds the maximum dataset size limit of 1 MB, the read stops and results are returned to the
   * user as a LastEvaluatedKey value to continue the read in a subsequent operation. If the filter
   * criteria in WHERE clause does not match any data, the read will return an empty result set. A
   * single SELECT statement response can return up to the maximum number of items (if using the
   * Limit parameter) or a maximum of 1 MB of data (and then apply any filtering to the results
   * using WHERE clause). If LastEvaluatedKey is present in the response, you need to paginate the
   * result set. If NextToken is present, you need to paginate the result set and include NextToken.
   *
   * @returns Success
   *
   * @throws {@link Queries.ExecuteStatementError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  executeStatement(
    request: Queries.ExecuteStatementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Queries.ExecuteStatementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ExecuteStatement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonDynamoDbQueriesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Queries.ExecuteStatementError,
      },
      options,
    );
  }

  /**
   * Execute Transaction
   *
   * @remarks
   * This operation allows you to perform transactional reads or writes on data stored in DynamoDB,
   * using PartiQL. The entire transaction must consist of either read statements or write
   * statements, you cannot mix both in one transaction. The EXISTS function is an exception and can
   * be used to check the condition of specific attributes of the item in a similar manner to
   * ConditionCheck in the TransactWriteItems API.
   *
   * @returns Success
   *
   * @throws {@link Queries.ExecuteTransactionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  executeTransaction(
    request: Queries.ExecuteTransactionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Queries.ExecuteTransactionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ExecuteTransaction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetExecuteTransactionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Queries.ExecuteTransactionError,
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
   * @throws {@link Queries.Query2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  query2(
    request: Queries.Query2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Queries.Query2Error> {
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
        errorFactory: Queries.Query2Error,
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
   * @throws {@link Queries.Scan2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  scan2(request: Queries.Scan2Request, options?: RequestOptions): ApiPromise<undefined, Queries.Scan2Error> {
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
        errorFactory: Queries.Scan2Error,
      },
      options,
    );
  }
}

export namespace Queries {
  export type ExecuteStatementRequest = {
    xAmzTarget: XAmzTargetAmazonDynamoDbQueriesApi;
  };

  export class ExecuteStatementError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteStatementError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ExecuteTransactionRequest = {
    xAmzTarget: XAmzTargetExecuteTransaction;
  };

  export class ExecuteTransactionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteTransactionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type Query2Request = {
    xAmzTarget: XAmzTargetQuery;
  };

  export class Query2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<Query2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type Scan2Request = {
    xAmzTarget: XAmzTargetScan;
  };

  export class Scan2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<Scan2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
