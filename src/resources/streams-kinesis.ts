import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbStreamsKinesisApiSchema,
  type XAmzTargetAmazonDynamoDbStreamsKinesisApi,
} from "../models/xamz-target-amazon-dynamo-db-streams-kinesis-api.js";
import {
  xAmzTargetDisableKinesisStreamingDestinationSchema,
  type XAmzTargetDisableKinesisStreamingDestination,
} from "../models/xamz-target-disable-kinesis-streaming-destination.js";
import {
  xAmzTargetEnableKinesisStreamingDestinationSchema,
  type XAmzTargetEnableKinesisStreamingDestination,
} from "../models/xamz-target-enable-kinesis-streaming-destination.js";
import {
  xAmzTargetUpdateKinesisStreamingDestinationSchema,
  type XAmzTargetUpdateKinesisStreamingDestination,
} from "../models/xamz-target-update-kinesis-streaming-destination.js";
import type { Servers } from "../servers.js";

export class StreamsKinesis {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Kinesis Streaming Destination
   *
   * @remarks
   * Returns information about the status of Kinesis streaming.
   *
   * @returns Success
   *
   * @throws {@link StreamsKinesis.DescribeKinesisStreamingDestinationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeKinesisStreamingDestination(
    request: StreamsKinesis.DescribeKinesisStreamingDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StreamsKinesis.DescribeKinesisStreamingDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeKinesisStreamingDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonDynamoDbStreamsKinesisApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StreamsKinesis.DescribeKinesisStreamingDestinationError,
      },
      options,
    );
  }

  /**
   * Disable Kinesis Streaming Destination
   *
   * @remarks
   * Stops replication from the DynamoDB table to the Kinesis data stream. This is done without
   * deleting either of the resources.
   *
   * @returns Success
   *
   * @throws {@link StreamsKinesis.DisableKinesisStreamingDestinationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableKinesisStreamingDestination(
    request: StreamsKinesis.DisableKinesisStreamingDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StreamsKinesis.DisableKinesisStreamingDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableKinesisStreamingDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisableKinesisStreamingDestinationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StreamsKinesis.DisableKinesisStreamingDestinationError,
      },
      options,
    );
  }

  /**
   * Enable Kinesis Streaming Destination
   *
   * @remarks
   * Starts table data replication to the specified Kinesis data stream at a timestamp chosen during
   * the enable workflow. If this operation doesn't return results immediately, use
   * DescribeKinesisStreamingDestination to check if streaming to the Kinesis data stream is ACTIVE.
   *
   * @returns Success
   *
   * @throws {@link StreamsKinesis.EnableKinesisStreamingDestinationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableKinesisStreamingDestination(
    request: StreamsKinesis.EnableKinesisStreamingDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StreamsKinesis.EnableKinesisStreamingDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableKinesisStreamingDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetEnableKinesisStreamingDestinationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StreamsKinesis.EnableKinesisStreamingDestinationError,
      },
      options,
    );
  }

  /**
   * Update Kinesis Streaming Destination
   *
   * @remarks
   * The command to update the Kinesis stream destination.
   *
   * @returns Success
   *
   * @throws {@link StreamsKinesis.UpdateKinesisStreamingDestinationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateKinesisStreamingDestination(
    request: StreamsKinesis.UpdateKinesisStreamingDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StreamsKinesis.UpdateKinesisStreamingDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateKinesisStreamingDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateKinesisStreamingDestinationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StreamsKinesis.UpdateKinesisStreamingDestinationError,
      },
      options,
    );
  }
}

export namespace StreamsKinesis {
  export type DescribeKinesisStreamingDestinationRequest = {
    xAmzTarget: XAmzTargetAmazonDynamoDbStreamsKinesisApi;
  };

  export class DescribeKinesisStreamingDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeKinesisStreamingDestinationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisableKinesisStreamingDestinationRequest = {
    xAmzTarget: XAmzTargetDisableKinesisStreamingDestination;
  };

  export class DisableKinesisStreamingDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableKinesisStreamingDestinationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type EnableKinesisStreamingDestinationRequest = {
    xAmzTarget: XAmzTargetEnableKinesisStreamingDestination;
  };

  export class EnableKinesisStreamingDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableKinesisStreamingDestinationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateKinesisStreamingDestinationRequest = {
    xAmzTarget: XAmzTargetUpdateKinesisStreamingDestination;
  };

  export class UpdateKinesisStreamingDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateKinesisStreamingDestinationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
