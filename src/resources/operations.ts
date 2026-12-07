import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDecreaseReplicationFactorSchema,
  type XAmzTargetDecreaseReplicationFactor,
} from "../models/xamz-target-decrease-replication-factor.js";
import {
  xAmzTargetDescribeDefaultParametersSchema,
  type XAmzTargetDescribeDefaultParameters,
} from "../models/xamz-target-describe-default-parameters.js";
import {
  xAmzTargetDescribeEventsSchema,
  type XAmzTargetDescribeEvents,
} from "../models/xamz-target-describe-events.js";
import {
  xAmzTargetDescribeParametersSchema,
  type XAmzTargetDescribeParameters,
} from "../models/xamz-target-describe-parameters.js";
import {
  xAmzTargetDescribeStreamSchema,
  type XAmzTargetDescribeStream,
} from "../models/xamz-target-describe-stream.js";
import { xAmzTargetGetRecordsSchema, type XAmzTargetGetRecords } from "../models/xamz-target-get-records.js";
import {
  xAmzTargetGetShardIteratorSchema,
  type XAmzTargetGetShardIterator,
} from "../models/xamz-target-get-shard-iterator.js";
import {
  xAmzTargetIncreaseReplicationFactorSchema,
  type XAmzTargetIncreaseReplicationFactor,
} from "../models/xamz-target-increase-replication-factor.js";
import {
  xAmzTargetListStreamsSchema,
  type XAmzTargetListStreams,
} from "../models/xamz-target-list-streams.js";
import { xAmzTargetRebootNodeSchema, type XAmzTargetRebootNode } from "../models/xamz-target-reboot-node.js";
import {
  xAmzTargetSearchVectorsSchema,
  type XAmzTargetSearchVectors,
} from "../models/xamz-target-search-vectors.js";
import {
  xAmzTargetStartBulkPutItemsSchema,
  type XAmzTargetStartBulkPutItems,
} from "../models/xamz-target-start-bulk-put-items.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link Operations.DecreaseReplicationFactor2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  decreaseReplicationFactor2(
    request: Operations.DecreaseReplicationFactor2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DecreaseReplicationFactor2Error> {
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
        errorFactory: Operations.DecreaseReplicationFactor2Error,
      },
      options,
    );
  }

  /**
   * Describe Default Parameters
   *
   * @remarks
   * Returns the default system parameter information for the DAX caching software.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDefaultParametersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDefaultParameters(
    request: Operations.DescribeDefaultParametersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeDefaultParametersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeDefaultParameters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDefaultParametersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeDefaultParametersError,
      },
      options,
    );
  }

  /**
   * Describe Events
   *
   * @remarks
   * Returns events related to DAX clusters and parameter groups. You can obtain events specific to
   * a particular DAX cluster or parameter group by providing the name as a parameter. By default,
   * only the events occurring within the last 24 hours are returned; however, you can retrieve up
   * to 14 days' worth of events if necessary.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEvents(
    request: Operations.DescribeEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEventsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeEventsError,
      },
      options,
    );
  }

  /**
   * Describe Parameters
   *
   * @remarks
   * Returns the detailed parameter list for a particular parameter group.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeParametersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeParameters(
    request: Operations.DescribeParametersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeParametersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeParameters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeParametersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeParametersError,
      },
      options,
    );
  }

  /**
   * Describe Stream
   *
   * @remarks
   * Returns information about a stream, including the current status of the stream, its Amazon
   * Resource Name (ARN), the composition of its shards, and its corresponding DynamoDB table. You
   * can call DescribeStream at a maximum rate of 10 times per second. Each shard in the stream has
   * a SequenceNumberRange associated with it. If the SequenceNumberRange has a
   * StartingSequenceNumber but no EndingSequenceNumber, then the shard is still open (able to
   * receive more stream records). If both StartingSequenceNumber and EndingSequenceNumber are
   * present, then that shard is closed and can no longer receive more data.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeStreamError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeStream(
    request: Operations.DescribeStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DescribeStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeStreamSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeStreamError,
      },
      options,
    );
  }

  /**
   * Get Records
   *
   * @remarks
   * Retrieves the stream records from a given shard. Specify a shard iterator using the
   * ShardIterator parameter. The shard iterator specifies the position in the shard from which you
   * want to start reading stream records sequentially. If there are no stream records available in
   * the portion of the shard that the iterator points to, GetRecords returns an empty list. Note
   * that it might take multiple calls to get to a portion of the shard that contains stream
   * records. GetRecords can retrieve a maximum of 1 MB of data or 1000 stream records, whichever
   * comes first.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRecordsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRecords(
    request: Operations.GetRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#GetRecords"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRecordsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetRecordsError,
      },
      options,
    );
  }

  /**
   * Get Shard Iterator
   *
   * @remarks
   * Returns a shard iterator. A shard iterator provides information about how to retrieve the
   * stream records from within a shard. Use the shard iterator in a subsequent GetRecords request
   * to read the stream records from the shard. A shard iterator expires 15 minutes after it is
   * returned to the requester.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetShardIteratorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getShardIterator(
    request: Operations.GetShardIteratorRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetShardIteratorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#GetShardIterator"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetShardIteratorSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetShardIteratorError,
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
   * @throws {@link Operations.IncreaseReplicationFactor2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  increaseReplicationFactor2(
    request: Operations.IncreaseReplicationFactor2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.IncreaseReplicationFactor2Error> {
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
        errorFactory: Operations.IncreaseReplicationFactor2Error,
      },
      options,
    );
  }

  /**
   * List Streams
   *
   * @remarks
   * Returns an array of stream ARNs associated with the current account and endpoint. If the
   * TableName parameter is present, then ListStreams will return only the streams ARNs for that
   * table. You can call ListStreams at a maximum rate of 5 times per second.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListStreamsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listStreams(
    request: Operations.ListStreamsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListStreamsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#ListStreams"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListStreamsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListStreamsError,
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
   * @throws {@link Operations.RebootNode2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rebootNode2(
    request: Operations.RebootNode2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RebootNode2Error> {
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
        errorFactory: Operations.RebootNode2Error,
      },
      options,
    );
  }

  /**
   * Search Vectors
   *
   * @remarks
   * Performs a vector similarity search on a vector index associated with an Amazon DynamoDB table,
   * and returns the most similar items sorted by similarity score based on the distance function
   * configured for the index. Score interpretation depends on the distance function: COSINE -
   * Returns the items with the k smallest scores. Scores range from 0 (identical) to 2 (opposite).
   * Lower scores indicate higher similarity. EUCLIDEAN - Returns the items with the k smallest
   * scores. Scores represent the Euclidean distance between vectors. Lower scores indicate higher
   * similarity. DOT_PRODUCT - Returns the items with the k highest scores. Higher scores indicate
   * higher similarity.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchVectorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchVectors(
    request: Operations.SearchVectorsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SearchVectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SearchVectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSearchVectorsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SearchVectorsError,
      },
      options,
    );
  }

  /**
   * Start Bulk Put Items
   *
   * @remarks
   * Starts an asynchronous bulk operation that reads items from Amazon S3 and writes them to an
   * existing DynamoDB table, so you can efficiently load or migrate large datasets.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartBulkPutItemsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startBulkPutItems(
    request: Operations.StartBulkPutItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartBulkPutItemsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartBulkPutItems"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartBulkPutItemsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartBulkPutItemsError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes the association of tags from an Amazon DynamoDB resource. You can call UntagResource up
   * to five times per second, per account. UntagResource is an asynchronous operation. If you issue
   * a ListTagsOfResource request immediately after an UntagResource request, DynamoDB might return
   * your previous tag set, if there was one, or an empty tag set. This is because
   * ListTagsOfResource uses an eventually consistent query, and the metadata for your tags or table
   * might not be available at that moment. Wait for a few seconds, and then try the
   * ListTagsOfResource request again. The application or removal of tags using TagResource and
   * UntagResource APIs is eventually consistent. ListTagsOfResource API will only reflect the
   * changes after a few seconds. For an overview on tagging DynamoDB resources, see Tagging for
   * DynamoDB in the Amazon DynamoDB Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type DecreaseReplicationFactor2Request = {
    xAmzTarget: XAmzTargetDecreaseReplicationFactor;
  };

  export class DecreaseReplicationFactor2Error extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DecreaseReplicationFactor2Error> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDefaultParametersRequestParams = {
    xAmzTarget: XAmzTargetDescribeDefaultParameters;
  };

  export class DescribeDefaultParametersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDefaultParametersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventsRequestParams = {
    xAmzTarget: XAmzTargetDescribeEvents;
  };

  export class DescribeEventsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeParametersRequestParams = {
    xAmzTarget: XAmzTargetDescribeParameters;
  };

  export class DescribeParametersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeParametersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeStreamRequest = {
    xAmzTarget: XAmzTargetDescribeStream;
  };

  export class DescribeStreamError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeStreamError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetRecordsRequest = {
    xAmzTarget: XAmzTargetGetRecords;
  };

  export class GetRecordsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRecordsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetShardIteratorRequest = {
    xAmzTarget: XAmzTargetGetShardIterator;
  };

  export class GetShardIteratorError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetShardIteratorError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type IncreaseReplicationFactor2Request = {
    xAmzTarget: XAmzTargetIncreaseReplicationFactor;
  };

  export class IncreaseReplicationFactor2Error extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<IncreaseReplicationFactor2Error> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListStreamsRequest = {
    xAmzTarget: XAmzTargetListStreams;
  };

  export class ListStreamsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListStreamsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RebootNode2Request = {
    xAmzTarget: XAmzTargetRebootNode;
  };

  export class RebootNode2Error extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RebootNode2Error> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SearchVectorsRequest = {
    xAmzTarget: XAmzTargetSearchVectors;
  };

  export class SearchVectorsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SearchVectorsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartBulkPutItemsRequest = {
    xAmzTarget: XAmzTargetStartBulkPutItems;
  };

  export class StartBulkPutItemsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error421", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartBulkPutItemsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequest = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
