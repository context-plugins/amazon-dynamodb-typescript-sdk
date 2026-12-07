import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbTtlApiSchema,
  type XAmzTargetAmazonDynamoDbTtlApi,
} from "../models/xamz-target-amazon-dynamo-db-ttl-api.js";
import {
  xAmzTargetUpdateTimeToLiveSchema,
  type XAmzTargetUpdateTimeToLive,
} from "../models/xamz-target-update-time-to-live.js";
import type { Servers } from "../servers.js";

export class Ttl {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Time To Live
   *
   * @remarks
   * Gives a description of the Time to Live (TTL) status on the specified table.
   *
   * @returns Success
   *
   * @throws {@link Ttl.DescribeTimeToLiveError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTimeToLive(
    request: Ttl.DescribeTimeToLiveRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Ttl.DescribeTimeToLiveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTimeToLive"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonDynamoDbTtlApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Ttl.DescribeTimeToLiveError,
      },
      options,
    );
  }

  /**
   * Update Time To Live
   *
   * @remarks
   * The UpdateTimeToLive method enables or disables Time to Live (TTL) for the specified table. A
   * successful UpdateTimeToLive call returns the current TimeToLiveSpecification. It can take up to
   * one hour for the change to fully process. Any additional UpdateTimeToLive calls for the same
   * table during this one hour duration result in a ValidationException. TTL compares the current
   * time in epoch time format to the time stored in the TTL attribute of an item. If the epoch time
   * value stored in the attribute is less than the current time, the item is marked as expired and
   * subsequently deleted. The epoch time format is the number of seconds elapsed since 12:00:00 AM
   * January 1, 1970 UTC. DynamoDB deletes expired items on a best-effort basis to ensure
   * availability of throughput for other data operations. DynamoDB typically deletes expired items
   * within two days of expiration. The exact duration within which an item gets deleted after
   * expiration is specific to the nature of the workload. Items that have expired and not been
   * deleted will still show up in reads, queries, and scans. As items are deleted, they are removed
   * from any local secondary index and global secondary index immediately in the sam
   *
   * @returns Success
   *
   * @throws {@link Ttl.UpdateTimeToLiveError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTimeToLive(
    request: Ttl.UpdateTimeToLiveRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Ttl.UpdateTimeToLiveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTimeToLive"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateTimeToLiveSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Ttl.UpdateTimeToLiveError,
      },
      options,
    );
  }
}

export namespace Ttl {
  export type DescribeTimeToLiveRequest = {
    xAmzTarget: XAmzTargetAmazonDynamoDbTtlApi;
  };

  export class DescribeTimeToLiveError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTimeToLiveError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTimeToLiveRequest = {
    xAmzTarget: XAmzTargetUpdateTimeToLive;
  };

  export class UpdateTimeToLiveError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTimeToLiveError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
