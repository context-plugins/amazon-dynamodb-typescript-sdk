import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbResourcePoliciesApiSchema,
  type XAmzTargetAmazonDynamoDbResourcePoliciesApi,
} from "../models/xamz-target-amazon-dynamo-db-resource-policies-api.js";
import {
  xAmzTargetGetResourcePolicySchema,
  type XAmzTargetGetResourcePolicy,
} from "../models/xamz-target-get-resource-policy.js";
import {
  xAmzTargetPutResourcePolicySchema,
  type XAmzTargetPutResourcePolicy,
} from "../models/xamz-target-put-resource-policy.js";
import type { Servers } from "../servers.js";

export class ResourcePolicies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Resource Policy
   *
   * @remarks
   * Deletes the resource-based policy attached to the resource, which can be a table or stream.
   * DeleteResourcePolicy is an idempotent operation; running it multiple times on the same resource
   * doesn't result in an error response, unless you specify an ExpectedRevisionId, which will then
   * return a PolicyNotFoundException. To make sure that you don't inadvertently lock yourself out
   * of your own resources, the root principal in your Amazon Web Services account can perform
   * DeleteResourcePolicy requests, even if your resource-based policy explicitly denies the root
   * principal's access. DeleteResourcePolicy is an asynchronous operation. If you issue a
   * GetResourcePolicy request immediately after running the DeleteResourcePolicy request, DynamoDB
   * might still return the deleted policy. This is because the policy for your resource might not
   * have been deleted yet. Wait for a few seconds, and then try the GetResourcePolicy request
   * again.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicies.DeleteResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteResourcePolicy(
    request: ResourcePolicies.DeleteResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicies.DeleteResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonDynamoDbResourcePoliciesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicies.DeleteResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Get Resource Policy
   *
   * @remarks
   * Returns the resource-based policy document attached to the resource, which can be a table or
   * stream, in JSON format. GetResourcePolicy follows an eventually consistent model. The following
   * list describes the outcomes when you issue the GetResourcePolicy request immediately after
   * issuing another request: If you issue a GetResourcePolicy request immediately after a
   * PutResourcePolicy request, DynamoDB might return a PolicyNotFoundException. If you issue a
   * GetResourcePolicyrequest immediately after a DeleteResourcePolicy request, DynamoDB might
   * return the policy that was present before the deletion request. If you issue a
   * GetResourcePolicy request immediately after a CreateTable request, which includes a
   * resource-based policy, DynamoDB might return a ResourceNotFoundException or a
   * PolicyNotFoundException. Because GetResourcePolicy uses an eventually consistent query, the
   * metadata for your policy or table might not be available at that moment. Wait for a few
   * seconds, and then retry the GetResourcePolicy request. After a GetResourcePolicy request
   * returns a policy created using the PutResourcePolicy request, the policy will be applied in the
   * authorization of requests to the resource. Beca
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicies.GetResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourcePolicy(
    request: ResourcePolicies.GetResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicies.GetResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicies.GetResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Put Resource Policy
   *
   * @remarks
   * Attaches a resource-based policy document to the resource, which can be a table or stream. When
   * you attach a resource-based policy using this API, the policy application is eventually
   * consistent . PutResourcePolicy is an idempotent operation; running it multiple times on the
   * same resource using the same policy document will return the same revision ID. If you specify
   * an ExpectedRevisionId that doesn't match the current policy's RevisionId, the
   * PolicyNotFoundException will be returned. PutResourcePolicy is an asynchronous operation. If
   * you issue a GetResourcePolicy request immediately after a PutResourcePolicy request, DynamoDB
   * might return your previous policy, if there was one, or return the PolicyNotFoundException.
   * This is because GetResourcePolicy uses an eventually consistent query, and the metadata for
   * your policy or table might not be available at that moment. Wait for a few seconds, and then
   * try the GetResourcePolicy request again.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicies.PutResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putResourcePolicy(
    request: ResourcePolicies.PutResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicies.PutResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicies.PutResourcePolicyError,
      },
      options,
    );
  }
}

export namespace ResourcePolicies {
  export type DeleteResourcePolicyRequest = {
    xAmzTarget: XAmzTargetAmazonDynamoDbResourcePoliciesApi;
  };

  export class DeleteResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourcePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetResourcePolicyRequest = {
    xAmzTarget: XAmzTargetGetResourcePolicy;
  };

  export class GetResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutResourcePolicyRequest = {
    xAmzTarget: XAmzTargetPutResourcePolicy;
  };

  export class PutResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error421", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutResourcePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 421, kind: "error421", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
