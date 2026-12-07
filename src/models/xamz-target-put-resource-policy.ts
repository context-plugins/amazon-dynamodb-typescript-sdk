import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutResourcePolicy = {
  DynamoDb20120810PutResourcePolicy: "DynamoDB_20120810.PutResourcePolicy",
} as const;
export type XAmzTargetPutResourcePolicy =
  | (typeof XAmzTargetPutResourcePolicy)[keyof typeof XAmzTargetPutResourcePolicy]
  | (string & {});

export const xAmzTargetPutResourcePolicySchema: EnumSchema<XAmzTargetPutResourcePolicy> =
  s.enumOf<XAmzTargetPutResourcePolicy>(XAmzTargetPutResourcePolicy);
