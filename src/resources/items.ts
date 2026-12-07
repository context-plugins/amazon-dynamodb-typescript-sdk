import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetBatchGetItemSchema,
  type XAmzTargetBatchGetItem,
} from "../models/xamz-target-batch-get-item.js";
import { xAmzTargetDeleteItemSchema, type XAmzTargetDeleteItem } from "../models/xamz-target-delete-item.js";
import { xAmzTargetGetItemSchema, type XAmzTargetGetItem } from "../models/xamz-target-get-item.js";
import { xAmzTargetPutItemSchema, type XAmzTargetPutItem } from "../models/xamz-target-put-item.js";
import { xAmzTargetUpdateItemSchema, type XAmzTargetUpdateItem } from "../models/xamz-target-update-item.js";
import type { Servers } from "../servers.js";

export class Items {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link Items.BatchGetItem2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetItem2(
    request: Items.BatchGetItem2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Items.BatchGetItem2Error> {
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
        errorFactory: Items.BatchGetItem2Error,
      },
      options,
    );
  }

  /**
   * Delete Item
   *
   * @remarks
   * Deletes a single item in a table by primary key. You can perform a conditional delete operation
   * that deletes the item if it exists, or if it has an expected attribute value. In addition to
   * deleting an item, you can also return the item's attribute values in the same operation, using
   * the ReturnValues parameter. Unless you specify conditions, the DeleteItem is an idempotent
   * operation; running it multiple times on the same item or attribute does not result in an error
   * response. Conditional deletes are useful for deleting items only if specific conditions are
   * met. If those conditions are met, DynamoDB performs the delete. Otherwise, the item is not
   * deleted.
   *
   * @returns Success
   *
   * @throws {@link Items.DeleteItemError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteItem(
    request: Items.DeleteItemRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Items.DeleteItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteItem"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteItemSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Items.DeleteItemError,
      },
      options,
    );
  }

  /**
   * Get Item
   *
   * @remarks
   * The GetItem operation returns a set of attributes for the item with the given primary key. If
   * there is no matching item, GetItem does not return any data and there will be no Item element
   * in the response. GetItem provides an eventually consistent read by default. If your application
   * requires a strongly consistent read, set ConsistentRead to true. Although a strongly consistent
   * read might take more time than an eventually consistent read, it always returns the last
   * updated value.
   *
   * @returns Success
   *
   * @throws {@link Items.GetItemError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getItem(
    request: Items.GetItemRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Items.GetItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetItem"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetItemSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Items.GetItemError,
      },
      options,
    );
  }

  /**
   * Put Item
   *
   * @remarks
   * Creates a new item, or replaces an old item with a new item. If an item that has the same
   * primary key as the new item already exists in the specified table, the new item completely
   * replaces the existing item. You can perform a conditional put operation (add a new item if one
   * with the specified primary key doesn't exist), or replace an existing item if it has certain
   * attribute values. You can return the item's attribute values in the same operation, using the
   * ReturnValues parameter. When you add an item, the primary key attributes are the only required
   * attributes. Empty String and Binary attribute values are allowed. Attribute values of type
   * String and Binary must have a length greater than zero if the attribute is used as a key
   * attribute for a table or index. Set type attributes cannot be empty. Invalid Requests with
   * empty values will be rejected with a ValidationException exception. To prevent a new item from
   * replacing an existing item, use a conditional expression that contains the attribute_not_exists
   * function with the name of the attribute being used as the partition key for the table. Since
   * every record must contain that attribute, the attribute_not_exists function will only s
   *
   * @returns Success
   *
   * @throws {@link Items.PutItemError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putItem(
    request: Items.PutItemRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Items.PutItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutItem"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutItemSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Items.PutItemError,
      },
      options,
    );
  }

  /**
   * Update Item
   *
   * @remarks
   * Edits an existing item's attributes, or adds a new item to the table if it does not already
   * exist. You can put, delete, or add attribute values. You can also perform a conditional update
   * on an existing item (insert a new attribute name-value pair if it doesn't exist, or replace an
   * existing name-value pair if it has certain expected attribute values). You can also return the
   * item's attribute values in the same UpdateItem operation using the ReturnValues parameter.
   *
   * @returns Success
   *
   * @throws {@link Items.UpdateItemError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateItem(
    request: Items.UpdateItemRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Items.UpdateItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateItem"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateItemSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Items.UpdateItemError,
      },
      options,
    );
  }
}

export namespace Items {
  export type BatchGetItem2Request = {
    xAmzTarget: XAmzTargetBatchGetItem;
  };

  export class BatchGetItem2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetItem2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteItemRequest = {
    xAmzTarget: XAmzTargetDeleteItem;
  };

  export class DeleteItemError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteItemError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type GetItemRequest = {
    xAmzTarget: XAmzTargetGetItem;
  };

  export class GetItemError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetItemError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutItemRequest = {
    xAmzTarget: XAmzTargetPutItem;
  };

  export class PutItemError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutItemError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type UpdateItemRequest = {
    xAmzTarget: XAmzTargetUpdateItem;
  };

  export class UpdateItemError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateItemError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }
}
