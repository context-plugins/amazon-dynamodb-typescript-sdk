import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Represents the warm throughput status being created or updated on a global secondary index. The
 * status can only be UPDATING or ACTIVE.
 */
export const StatusGlobalSecondaryIndexWarmThroughputDescription = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
} as const;
export type StatusGlobalSecondaryIndexWarmThroughputDescription =
  | (typeof StatusGlobalSecondaryIndexWarmThroughputDescription)[keyof typeof StatusGlobalSecondaryIndexWarmThroughputDescription]
  | (string & {});

export const statusGlobalSecondaryIndexWarmThroughputDescriptionSchema: EnumSchema<StatusGlobalSecondaryIndexWarmThroughputDescription> =
  s.enumOf<StatusGlobalSecondaryIndexWarmThroughputDescription>(
    StatusGlobalSecondaryIndexWarmThroughputDescription,
  );
