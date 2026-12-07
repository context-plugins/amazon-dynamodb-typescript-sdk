import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTagsOfResource = {
  DynamoDb20120810ListTagsOfResource: "DynamoDB_20120810.ListTagsOfResource",
} as const;
export type XAmzTargetListTagsOfResource =
  | (typeof XAmzTargetListTagsOfResource)[keyof typeof XAmzTargetListTagsOfResource]
  | (string & {});

export const xAmzTargetListTagsOfResourceSchema: EnumSchema<XAmzTargetListTagsOfResource> =
  s.enumOf<XAmzTargetListTagsOfResource>(XAmzTargetListTagsOfResource);
