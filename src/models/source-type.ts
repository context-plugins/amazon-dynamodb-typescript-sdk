import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event source to retrieve events for. If no value is specified, all events are returned. */
export const SourceType = {
  Cluster: "CLUSTER",
  ParameterGroup: "PARAMETER_GROUP",
  SubnetGroup: "SUBNET_GROUP",
} as const;
export type SourceType = (typeof SourceType)[keyof typeof SourceType] | (string & {});

export const sourceTypeSchema: EnumSchema<SourceType> = s.enumOf<SourceType>(SourceType);
