import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the origin of this event - a cluster, a parameter group, a node ID, etc. */
export const SourceTypeEvent = {
  Cluster: "CLUSTER",
  ParameterGroup: "PARAMETER_GROUP",
  SubnetGroup: "SUBNET_GROUP",
} as const;
export type SourceTypeEvent = (typeof SourceTypeEvent)[keyof typeof SourceTypeEvent] | (string & {});

export const sourceTypeEventSchema: EnumSchema<SourceTypeEvent> = s.enumOf<SourceTypeEvent>(SourceTypeEvent);
