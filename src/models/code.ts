import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code associated with the failed PartiQL batch statement. */
export const Code = {
  ConditionalCheckFailed: "ConditionalCheckFailed",
  ItemCollectionSizeLimitExceeded: "ItemCollectionSizeLimitExceeded",
  RequestLimitExceeded: "RequestLimitExceeded",
  ValidationError: "ValidationError",
  ProvisionedThroughputExceeded: "ProvisionedThroughputExceeded",
  TransactionConflict: "TransactionConflict",
  ThrottlingError: "ThrottlingError",
  InternalServerError: "InternalServerError",
  ResourceNotFound: "ResourceNotFound",
  AccessDenied: "AccessDenied",
  DuplicateItem: "DuplicateItem",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
