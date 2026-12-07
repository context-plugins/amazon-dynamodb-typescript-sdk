import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbTagsApiSchema,
  type XAmzTargetAmazonDynamoDbTagsApi,
} from "../models/xamz-target-amazon-dynamo-db-tags-api.js";
import {
  xAmzTargetListTagsOfResourceSchema,
  type XAmzTargetListTagsOfResource,
} from "../models/xamz-target-list-tags-of-resource.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import type { Servers } from "../servers.js";

export class Tags {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Tags
   *
   * @remarks
   * List all of the tags for a DAX cluster. You can call ListTags up to 10 times per second, per
   * account.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTags(
    request: Tags.ListTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tags.ListTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonDynamoDbTagsApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tags.ListTagsError,
      },
      options,
    );
  }

  /**
   * List Tags Of Resource
   *
   * @remarks
   * List all tags on an Amazon DynamoDB resource. You can call ListTagsOfResource up to 10 times
   * per second, per account. For an overview on tagging DynamoDB resources, see Tagging for
   * DynamoDB in the Amazon DynamoDB Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTagsOfResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsOfResource(
    request: Tags.ListTagsOfResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tags.ListTagsOfResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsOfResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsOfResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tags.ListTagsOfResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associate a set of tags with an Amazon DynamoDB resource. You can then activate these
   * user-defined tags so that they appear on the Billing and Cost Management console for cost
   * allocation tracking. You can call TagResource up to five times per second, per account.
   * TagResource is an asynchronous operation. If you issue a ListTagsOfResource request immediately
   * after a TagResource request, DynamoDB might return your previous tag set, if there was one, or
   * an empty tag set. This is because ListTagsOfResource uses an eventually consistent query, and
   * the metadata for your tags or table might not be available at that moment. Wait for a few
   * seconds, and then try the ListTagsOfResource request again. The application or removal of tags
   * using TagResource and UntagResource APIs is eventually consistent. ListTagsOfResource API will
   * only reflect the changes after a few seconds. For an overview on tagging DynamoDB resources,
   * see Tagging for DynamoDB in the Amazon DynamoDB Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Tags.TagResourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Tags.TagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tags.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tags.TagResourceError,
      },
      options,
    );
  }
}

export namespace Tags {
  export type ListTagsRequestParams = {
    xAmzTarget: XAmzTargetAmazonDynamoDbTagsApi;
  };

  export class ListTagsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsOfResourceRequest = {
    xAmzTarget: XAmzTargetListTagsOfResource;
  };

  export class ListTagsOfResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsOfResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequest = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
