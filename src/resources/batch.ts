import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbBatchApiSchema,
  type XAmzTargetAmazonDynamoDbBatchApi,
} from "../models/xamz-target-amazon-dynamo-db-batch-api.js";
import {
  xAmzTargetBatchGetItemSchema,
  type XAmzTargetBatchGetItem,
} from "../models/xamz-target-batch-get-item.js";
import {
  xAmzTargetBatchWriteItemSchema,
  type XAmzTargetBatchWriteItem,
} from "../models/xamz-target-batch-write-item.js";
import type { Servers } from "../servers.js";

export class Batch {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Execute Statement
   *
   * @remarks
   * This operation allows you to perform batch reads or writes on data stored in DynamoDB, using
   * PartiQL. Each read statement in a BatchExecuteStatement must specify an equality condition on
   * all key attributes. This enforces that each SELECT statement in a batch returns at most a
   * single item. For more information, see Running batch operations with PartiQL for DynamoDB . The
   * entire batch must consist of either read statements or write statements, you cannot mix both in
   * one batch. A HTTP 200 response does not mean that all statements in the BatchExecuteStatement
   * succeeded. Error details for individual statements can be found under the Error field of the
   * BatchStatementResponse for each statement.
   *
   * @returns Success
   *
   * @throws {@link Batch.BatchExecuteStatementError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchExecuteStatement(
    request: Batch.BatchExecuteStatementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Batch.BatchExecuteStatementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchExecuteStatement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonDynamoDbBatchApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Batch.BatchExecuteStatementError,
      },
      options,
    );
  }

  /**
   * Batch Get Item
   *
   * @remarks
   * The BatchGetItem operation returns the attributes of one or more items from one or more tables.
   * You identify requested items by primary key. A single operation can retrieve up to 16 MB of
   * data, which can contain as many as 100 items. BatchGetItem returns a partial result if the
   * response size limit is exceeded, the table's provisioned throughput is exceeded, more than 1MB
   * per partition is requested, or an internal processing failure occurs. If a partial result is
   * returned, the operation returns a value for UnprocessedKeys. You can use this value to retry
   * the operation starting with the next item to get. If you request more than 100 items,
   * BatchGetItem returns a ValidationException with the message "Too many items requested for the
   * BatchGetItem call." For example, if you ask to retrieve 100 items, but each individual item is
   * 300 KB in size, the system returns 52 items (so as not to exceed the 16 MB limit). It also
   * returns an appropriate UnprocessedKeys value so you can get the next page of results. If
   * desired, your application can include its own logic to assemble the pages of results into one
   * dataset. If none of the items can be processed due to insufficient provisioned throughput o
   *
   * @returns Success
   *
   * @throws {@link Batch.BatchGetItemError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetItem(
    request: Batch.BatchGetItemRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Batch.BatchGetItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetItem"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchGetItemSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Batch.BatchGetItemError,
      },
      options,
    );
  }

  /**
   * Batch Write Item
   *
   * @remarks
   * The BatchWriteItem operation puts or deletes multiple items in one or more tables. A single
   * call to BatchWriteItem can transmit up to 16MB of data over the network, consisting of up to 25
   * item put or delete operations. While individual items can be up to 400 KB once stored, it's
   * important to note that an item's representation might be greater than 400KB while being sent in
   * DynamoDB's JSON format for the API call. For more details on this distinction, see Naming Rules
   * and Data Types. BatchWriteItem cannot update items. If you perform a BatchWriteItem operation
   * on an existing item, that item's values will be overwritten by the operation and it will appear
   * like it was updated. To update items, we recommend you use the UpdateItem action. The
   * individual PutItem and DeleteItem operations specified in BatchWriteItem are atomic; however
   * BatchWriteItem as a whole is not. If any requested operations fail because the table's
   * provisioned throughput is exceeded or an internal processing failure occurs, the failed
   * operations are returned in the UnprocessedItems response parameter. You can investigate and
   * optionally resend the requests. Typically, you would call BatchWriteItem in a loop. Each ite
   *
   * @returns Success
   *
   * @throws {@link Batch.BatchWriteItemError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchWriteItem(
    request: Batch.BatchWriteItemRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Batch.BatchWriteItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchWriteItem"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchWriteItemSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Batch.BatchWriteItemError,
      },
      options,
    );
  }
}

export namespace Batch {
  export type BatchExecuteStatementRequest = {
    xAmzTarget: XAmzTargetAmazonDynamoDbBatchApi;
  };

  export class BatchExecuteStatementError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchExecuteStatementError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type BatchGetItemRequest = {
    xAmzTarget: XAmzTargetBatchGetItem;
  };

  export class BatchGetItemError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetItemError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type BatchWriteItemRequest = {
    xAmzTarget: XAmzTargetBatchWriteItem;
  };

  export class BatchWriteItemError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchWriteItemError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
