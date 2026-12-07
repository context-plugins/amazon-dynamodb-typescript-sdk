import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbContributorInsightsApiSchema,
  type XAmzTargetAmazonDynamoDbContributorInsightsApi,
} from "../models/xamz-target-amazon-dynamo-db-contributor-insights-api.js";
import {
  xAmzTargetListContributorInsightsSchema,
  type XAmzTargetListContributorInsights,
} from "../models/xamz-target-list-contributor-insights.js";
import {
  xAmzTargetUpdateContributorInsightsSchema,
  type XAmzTargetUpdateContributorInsights,
} from "../models/xamz-target-update-contributor-insights.js";
import type { Servers } from "../servers.js";

export class ContributorInsights {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Contributor Insights
   *
   * @remarks
   * Returns information about contributor insights for a given table or global secondary index.
   *
   * @returns Success
   *
   * @throws {@link ContributorInsights.DescribeContributorInsightsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeContributorInsights(
    request: ContributorInsights.DescribeContributorInsightsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContributorInsights.DescribeContributorInsightsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeContributorInsights"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonDynamoDbContributorInsightsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContributorInsights.DescribeContributorInsightsError,
      },
      options,
    );
  }

  /**
   * List Contributor Insights
   *
   * @remarks
   * Returns a list of ContributorInsightsSummary for a table and all its global secondary indexes.
   *
   * @returns Success
   *
   * @throws {@link ContributorInsights.ListContributorInsightsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContributorInsights(
    request: ContributorInsights.ListContributorInsightsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContributorInsights.ListContributorInsightsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListContributorInsights"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListContributorInsightsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContributorInsights.ListContributorInsightsError,
      },
      options,
    );
  }

  /**
   * Update Contributor Insights
   *
   * @remarks
   * Updates the status for contributor insights for a specific table or index. CloudWatch
   * Contributor Insights for DynamoDB graphs display the partition key and (if applicable) sort key
   * of frequently accessed items and frequently throttled items in plaintext. If you require the
   * use of Amazon Web Services Key Management Service (KMS) to encrypt this table’s partition key
   * and sort key data with an Amazon Web Services managed key or customer managed key, you should
   * not enable CloudWatch Contributor Insights for DynamoDB for this table.
   *
   * @returns Success
   *
   * @throws {@link ContributorInsights.UpdateContributorInsightsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContributorInsights(
    request: ContributorInsights.UpdateContributorInsightsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContributorInsights.UpdateContributorInsightsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateContributorInsights"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateContributorInsightsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContributorInsights.UpdateContributorInsightsError,
      },
      options,
    );
  }
}

export namespace ContributorInsights {
  export type DescribeContributorInsightsRequest = {
    xAmzTarget: XAmzTargetAmazonDynamoDbContributorInsightsApi;
  };

  export class DescribeContributorInsightsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContributorInsightsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListContributorInsightsRequest = {
    xAmzTarget: XAmzTargetListContributorInsights;
  };

  export class ListContributorInsightsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListContributorInsightsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateContributorInsightsRequest = {
    xAmzTarget: XAmzTargetUpdateContributorInsights;
  };

  export class UpdateContributorInsightsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContributorInsightsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
