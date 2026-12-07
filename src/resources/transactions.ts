import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetExecuteTransactionSchema,
  type XAmzTargetExecuteTransaction,
} from "../models/xamz-target-execute-transaction.js";
import {
  xAmzTargetTransactGetItemsSchema,
  type XAmzTargetTransactGetItems,
} from "../models/xamz-target-transact-get-items.js";
import {
  xAmzTargetTransactWriteItemsSchema,
  type XAmzTargetTransactWriteItems,
} from "../models/xamz-target-transact-write-items.js";
import type { Servers } from "../servers.js";

export class Transactions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link Transactions.ExecuteTransaction2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  executeTransaction2(
    request: Transactions.ExecuteTransaction2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transactions.ExecuteTransaction2Error> {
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
        errorFactory: Transactions.ExecuteTransaction2Error,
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
   * @throws {@link Transactions.TransactGetItems2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  transactGetItems2(
    request: Transactions.TransactGetItems2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transactions.TransactGetItems2Error> {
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
        errorFactory: Transactions.TransactGetItems2Error,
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
   * @throws {@link Transactions.TransactWriteItems2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  transactWriteItems2(
    request: Transactions.TransactWriteItems2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Transactions.TransactWriteItems2Error> {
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
        errorFactory: Transactions.TransactWriteItems2Error,
      },
      options,
    );
  }
}

export namespace Transactions {
  export type ExecuteTransaction2Request = {
    xAmzTarget: XAmzTargetExecuteTransaction;
  };

  export class ExecuteTransaction2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteTransaction2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TransactGetItems2Request = {
    xAmzTarget: XAmzTargetTransactGetItems;
  };

  export class TransactGetItems2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TransactGetItems2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TransactWriteItems2Request = {
    xAmzTarget: XAmzTargetTransactWriteItems;
  };

  export class TransactWriteItems2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TransactWriteItems2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }
}
