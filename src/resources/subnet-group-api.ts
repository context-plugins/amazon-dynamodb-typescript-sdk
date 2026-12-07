import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbSubnetGroupApiSchema,
  type XAmzTargetAmazonDynamoDbSubnetGroupApi,
} from "../models/xamz-target-amazon-dynamo-db-subnet-group-api.js";
import {
  xAmzTargetDeleteSubnetGroupSchema,
  type XAmzTargetDeleteSubnetGroup,
} from "../models/xamz-target-delete-subnet-group.js";
import {
  xAmzTargetDescribeSubnetGroupsSchema,
  type XAmzTargetDescribeSubnetGroups,
} from "../models/xamz-target-describe-subnet-groups.js";
import {
  xAmzTargetUpdateSubnetGroupSchema,
  type XAmzTargetUpdateSubnetGroup,
} from "../models/xamz-target-update-subnet-group.js";
import type { Servers } from "../servers.js";

export class SubnetGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Subnet Group
   *
   * @remarks
   * Creates a new subnet group.
   *
   * @returns Success
   *
   * @throws {@link SubnetGroupApi.CreateSubnetGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSubnetGroup(
    request: SubnetGroupApi.CreateSubnetGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubnetGroupApi.CreateSubnetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateSubnetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonDynamoDbSubnetGroupApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubnetGroupApi.CreateSubnetGroupError,
      },
      options,
    );
  }

  /**
   * Delete Subnet Group
   *
   * @remarks
   * Deletes a subnet group. You cannot delete a subnet group if it is associated with any DAX
   * clusters.
   *
   * @returns Success
   *
   * @throws {@link SubnetGroupApi.DeleteSubnetGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSubnetGroup(
    request: SubnetGroupApi.DeleteSubnetGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubnetGroupApi.DeleteSubnetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteSubnetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteSubnetGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubnetGroupApi.DeleteSubnetGroupError,
      },
      options,
    );
  }

  /**
   * Describe Subnet Groups
   *
   * @remarks
   * Returns a list of subnet group descriptions. If a subnet group name is specified, the list will
   * contain only the description of that group.
   *
   * @returns Success
   *
   * @throws {@link SubnetGroupApi.DescribeSubnetGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSubnetGroups(
    request: SubnetGroupApi.DescribeSubnetGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubnetGroupApi.DescribeSubnetGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeSubnetGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeSubnetGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubnetGroupApi.DescribeSubnetGroupsError,
      },
      options,
    );
  }

  /**
   * Update Subnet Group
   *
   * @remarks
   * Modifies an existing subnet group.
   *
   * @returns Success
   *
   * @throws {@link SubnetGroupApi.UpdateSubnetGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSubnetGroup(
    request: SubnetGroupApi.UpdateSubnetGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubnetGroupApi.UpdateSubnetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateSubnetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateSubnetGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubnetGroupApi.UpdateSubnetGroupError,
      },
      options,
    );
  }
}

export namespace SubnetGroupApi {
  export type CreateSubnetGroupRequestParams = {
    xAmzTarget: XAmzTargetAmazonDynamoDbSubnetGroupApi;
  };

  export class CreateSubnetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateSubnetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSubnetGroupRequestParams = {
    xAmzTarget: XAmzTargetDeleteSubnetGroup;
  };

  export class DeleteSubnetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSubnetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSubnetGroupsRequestParams = {
    xAmzTarget: XAmzTargetDescribeSubnetGroups;
  };

  export class DescribeSubnetGroupsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSubnetGroupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSubnetGroupRequestParams = {
    xAmzTarget: XAmzTargetUpdateSubnetGroup;
  };

  export class UpdateSubnetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSubnetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
