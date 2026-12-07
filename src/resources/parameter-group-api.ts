import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbParameterGroupApiSchema,
  type XAmzTargetAmazonDynamoDbParameterGroupApi,
} from "../models/xamz-target-amazon-dynamo-db-parameter-group-api.js";
import {
  xAmzTargetDeleteParameterGroupSchema,
  type XAmzTargetDeleteParameterGroup,
} from "../models/xamz-target-delete-parameter-group.js";
import {
  xAmzTargetDescribeParameterGroupsSchema,
  type XAmzTargetDescribeParameterGroups,
} from "../models/xamz-target-describe-parameter-groups.js";
import {
  xAmzTargetUpdateParameterGroupSchema,
  type XAmzTargetUpdateParameterGroup,
} from "../models/xamz-target-update-parameter-group.js";
import type { Servers } from "../servers.js";

export class ParameterGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Parameter Group
   *
   * @remarks
   * Creates a new parameter group. A parameter group is a collection of parameters that you apply
   * to all of the nodes in a DAX cluster.
   *
   * @returns Success
   *
   * @throws {@link ParameterGroupApi.CreateParameterGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createParameterGroup(
    request: ParameterGroupApi.CreateParameterGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ParameterGroupApi.CreateParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonDynamoDbParameterGroupApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ParameterGroupApi.CreateParameterGroupError,
      },
      options,
    );
  }

  /**
   * Delete Parameter Group
   *
   * @remarks
   * Deletes the specified parameter group. You cannot delete a parameter group if it is associated
   * with any DAX clusters.
   *
   * @returns Success
   *
   * @throws {@link ParameterGroupApi.DeleteParameterGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteParameterGroup(
    request: ParameterGroupApi.DeleteParameterGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ParameterGroupApi.DeleteParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteParameterGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ParameterGroupApi.DeleteParameterGroupError,
      },
      options,
    );
  }

  /**
   * Describe Parameter Groups
   *
   * @remarks
   * Returns a list of parameter group descriptions. If a parameter group name is specified, the
   * list will contain only the descriptions for that group.
   *
   * @returns Success
   *
   * @throws {@link ParameterGroupApi.DescribeParameterGroupsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeParameterGroups(
    request: ParameterGroupApi.DescribeParameterGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ParameterGroupApi.DescribeParameterGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeParameterGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeParameterGroupsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ParameterGroupApi.DescribeParameterGroupsError,
      },
      options,
    );
  }

  /**
   * Update Parameter Group
   *
   * @remarks
   * Modifies the parameters of a parameter group. You can modify up to 20 parameters in a single
   * request by submitting a list parameter name and value pairs.
   *
   * @returns Success
   *
   * @throws {@link ParameterGroupApi.UpdateParameterGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateParameterGroup(
    request: ParameterGroupApi.UpdateParameterGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ParameterGroupApi.UpdateParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateParameterGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ParameterGroupApi.UpdateParameterGroupError,
      },
      options,
    );
  }
}

export namespace ParameterGroupApi {
  export type CreateParameterGroupRequestParams = {
    xAmzTarget: XAmzTargetAmazonDynamoDbParameterGroupApi;
  };

  export class CreateParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateParameterGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteParameterGroupRequestParams = {
    xAmzTarget: XAmzTargetDeleteParameterGroup;
  };

  export class DeleteParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteParameterGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeParameterGroupsRequestParams = {
    xAmzTarget: XAmzTargetDescribeParameterGroups;
  };

  export class DescribeParameterGroupsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeParameterGroupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateParameterGroupRequestParams = {
    xAmzTarget: XAmzTargetUpdateParameterGroup;
  };

  export class UpdateParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateParameterGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
