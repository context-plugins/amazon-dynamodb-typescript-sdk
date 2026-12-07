import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonDynamoDbExportsImportsApiSchema,
  type XAmzTargetAmazonDynamoDbExportsImportsApi,
} from "../models/xamz-target-amazon-dynamo-db-exports-imports-api.js";
import {
  xAmzTargetDescribeExportSchema,
  type XAmzTargetDescribeExport,
} from "../models/xamz-target-describe-export.js";
import {
  xAmzTargetDescribeImportSchema,
  type XAmzTargetDescribeImport,
} from "../models/xamz-target-describe-import.js";
import {
  xAmzTargetImportTableSchema,
  type XAmzTargetImportTable,
} from "../models/xamz-target-import-table.js";
import {
  xAmzTargetListExportsSchema,
  type XAmzTargetListExports,
} from "../models/xamz-target-list-exports.js";
import {
  xAmzTargetListImportsSchema,
  type XAmzTargetListImports,
} from "../models/xamz-target-list-imports.js";
import type { Servers } from "../servers.js";

export class ExportsImports {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Export
   *
   * @remarks
   * Describes an existing table export.
   *
   * @returns Success
   *
   * @throws {@link ExportsImports.DescribeExportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeExport(
    request: ExportsImports.DescribeExportRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportsImports.DescribeExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeExport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeExportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportsImports.DescribeExportError,
      },
      options,
    );
  }

  /**
   * Describe Import
   *
   * @remarks
   * Represents the properties of the import.
   *
   * @returns Success
   *
   * @throws {@link ExportsImports.DescribeImportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImport(
    request: ExportsImports.DescribeImportRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportsImports.DescribeImportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeImport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeImportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportsImports.DescribeImportError,
      },
      options,
    );
  }

  /**
   * Export Table To Point In Time
   *
   * @remarks
   * Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you
   * can export data from any time within the point in time recovery window.
   *
   * @returns Success
   *
   * @throws {@link ExportsImports.ExportTableToPointInTimeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportTableToPointInTime(
    request: ExportsImports.ExportTableToPointInTimeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportsImports.ExportTableToPointInTimeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ExportTableToPointInTime"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonDynamoDbExportsImportsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportsImports.ExportTableToPointInTimeError,
      },
      options,
    );
  }

  /**
   * Import Table
   *
   * @remarks
   * Imports table data from an S3 bucket.
   *
   * @returns Success
   *
   * @throws {@link ExportsImports.ImportTableError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importTable(
    request: ExportsImports.ImportTableRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportsImports.ImportTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ImportTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetImportTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportsImports.ImportTableError,
      },
      options,
    );
  }

  /**
   * List Exports
   *
   * @remarks
   * Lists completed exports within the past 90 days, in reverse alphanumeric order of ExportArn.
   *
   * @returns Success
   *
   * @throws {@link ExportsImports.ListExportsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listExports(
    request: ExportsImports.ListExportsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportsImports.ListExportsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListExports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListExportsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportsImports.ListExportsError,
      },
      options,
    );
  }

  /**
   * List Imports
   *
   * @remarks
   * Lists completed imports within the past 90 days.
   *
   * @returns Success
   *
   * @throws {@link ExportsImports.ListImportsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDynamodbError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listImports(
    request: ExportsImports.ListImportsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportsImports.ListImportsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListImports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListImportsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportsImports.ListImportsError,
      },
      options,
    );
  }
}

export namespace ExportsImports {
  export type DescribeExportRequest = {
    xAmzTarget: XAmzTargetDescribeExport;
  };

  export class DescribeExportError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeExportError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeImportRequest = {
    xAmzTarget: XAmzTargetDescribeImport;
  };

  export class DescribeImportError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeImportError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ExportTableToPointInTimeRequest = {
    xAmzTarget: XAmzTargetAmazonDynamoDbExportsImportsApi;
  };

  export class ExportTableToPointInTimeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ExportTableToPointInTimeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ImportTableRequest = {
    xAmzTarget: XAmzTargetImportTable;
  };

  export class ImportTableError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ImportTableError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListExportsRequest = {
    xAmzTarget: XAmzTargetListExports;
  };

  export class ListExportsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListExportsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListImportsRequest = {
    xAmzTarget: XAmzTargetListImports;
  };

  export class ListImportsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListImportsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
