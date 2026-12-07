import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRebootNode = {
  AmazonDaxv3RebootNode: "AmazonDAXV3.RebootNode",
} as const;
export type XAmzTargetRebootNode =
  | (typeof XAmzTargetRebootNode)[keyof typeof XAmzTargetRebootNode]
  | (string & {});

export const xAmzTargetRebootNodeSchema: EnumSchema<XAmzTargetRebootNode> =
  s.enumOf<XAmzTargetRebootNode>(XAmzTargetRebootNode);
