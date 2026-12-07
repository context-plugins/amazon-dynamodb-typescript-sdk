import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListStreams = {
  DynamoDbStreams20120810ListStreams: "DynamoDBStreams_20120810.ListStreams",
} as const;
export type XAmzTargetListStreams =
  | (typeof XAmzTargetListStreams)[keyof typeof XAmzTargetListStreams]
  | (string & {});

export const xAmzTargetListStreamsSchema: EnumSchema<XAmzTargetListStreams> =
  s.enumOf<XAmzTargetListStreams>(XAmzTargetListStreams);
