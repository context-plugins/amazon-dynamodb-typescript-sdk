import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeContinuousBackups = {
  DynamoDb20120810DescribeContinuousBackups: "DynamoDB_20120810.DescribeContinuousBackups",
} as const;
export type XAmzTargetDescribeContinuousBackups =
  | (typeof XAmzTargetDescribeContinuousBackups)[keyof typeof XAmzTargetDescribeContinuousBackups]
  | (string & {});

export const xAmzTargetDescribeContinuousBackupsSchema: EnumSchema<XAmzTargetDescribeContinuousBackups> =
  s.enumOf<XAmzTargetDescribeContinuousBackups>(XAmzTargetDescribeContinuousBackups);
