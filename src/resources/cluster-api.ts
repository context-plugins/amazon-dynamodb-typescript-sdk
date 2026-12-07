import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbClusterApiSchema,
  type XAmzTargetAmazonDynamoDbClusterApi,
} from "../models/xamz-target-amazon-dynamo-db-cluster-api.js";
import {
  xAmzTargetDeleteClusterSchema,
  type XAmzTargetDeleteCluster,
} from "../models/xamz-target-delete-cluster.js";
import {
  xAmzTargetDescribeClustersSchema,
  type XAmzTargetDescribeClusters,
} from "../models/xamz-target-describe-clusters.js";
import {
  xAmzTargetUpdateClusterSchema,
  type XAmzTargetUpdateCluster,
} from "../models/xamz-target-update-cluster.js";
import type { Servers } from "../servers.js";

export class ClusterApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Cluster
   *
   * @remarks
   * Creates a DAX cluster. All nodes in the cluster run the same DAX caching software.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.CreateClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCluster(
    request: ClusterApi.CreateClusterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ClusterApi.CreateClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonDynamoDbClusterApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ClusterApi.CreateClusterError,
      },
      options,
    );
  }

  /**
   * Delete Cluster
   *
   * @remarks
   * Deletes a previously provisioned DAX cluster. DeleteCluster deletes all associated nodes, node
   * endpoints and the DAX cluster itself. When you receive a successful response from this action,
   * DAX immediately begins deleting the cluster; you cannot cancel or revert this action.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.DeleteClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCluster(
    request: ClusterApi.DeleteClusterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ClusterApi.DeleteClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteClusterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ClusterApi.DeleteClusterError,
      },
      options,
    );
  }

  /**
   * Describe Clusters
   *
   * @remarks
   * Returns information about all provisioned DAX clusters if no cluster identifier is specified,
   * or about a specific DAX cluster if a cluster identifier is supplied. If the cluster is in the
   * CREATING state, only cluster level information will be displayed until all of the nodes are
   * successfully provisioned. If the cluster is in the DELETING state, only cluster level
   * information will be displayed. If nodes are currently being added to the DAX cluster, node
   * endpoint information and creation time for the additional nodes will not be displayed until
   * they are completely provisioned. When the DAX cluster state is available, the cluster is ready
   * for use. If nodes are currently being removed from the DAX cluster, no endpoint information for
   * the removed nodes is displayed.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.DescribeClustersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeClusters(
    request: ClusterApi.DescribeClustersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ClusterApi.DescribeClustersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeClusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeClustersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ClusterApi.DescribeClustersError,
      },
      options,
    );
  }

  /**
   * Update Cluster
   *
   * @remarks
   * Modifies the settings for a DAX cluster. You can use this action to change one or more cluster
   * configuration parameters by specifying the parameters and the new values.
   *
   * @returns Success
   *
   * @throws {@link ClusterApi.UpdateClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCluster(
    request: ClusterApi.UpdateClusterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ClusterApi.UpdateClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateClusterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ClusterApi.UpdateClusterError,
      },
      options,
    );
  }
}

export namespace ClusterApi {
  export type CreateClusterRequestParams = {
    xAmzTarget: XAmzTargetAmazonDynamoDbClusterApi;
  };

  export class CreateClusterError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateClusterError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type DeleteClusterRequestParams = {
    xAmzTarget: XAmzTargetDeleteCluster;
  };

  export class DeleteClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeClustersRequestParams = {
    xAmzTarget: XAmzTargetDescribeClusters;
  };

  export class DescribeClustersError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeClustersError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateClusterRequestParams = {
    xAmzTarget: XAmzTargetUpdateCluster;
  };

  export class UpdateClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
