import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the replica global secondary index: CREATING - The index is being created.
 * UPDATING - The table/index configuration is being updated. The table/index remains available for
 * data operations when UPDATING DELETING - The index is being deleted. ACTIVE - The index is ready
 * for use.
 */
export const IndexStatusReplicaGlobalSecondaryIndexAutoScalingDescription = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
} as const;
export type IndexStatusReplicaGlobalSecondaryIndexAutoScalingDescription =
  | (typeof IndexStatusReplicaGlobalSecondaryIndexAutoScalingDescription)[keyof typeof IndexStatusReplicaGlobalSecondaryIndexAutoScalingDescription]
  | (string & {});

export const indexStatusReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema: EnumSchema<IndexStatusReplicaGlobalSecondaryIndexAutoScalingDescription> =
  s.enumOf<IndexStatusReplicaGlobalSecondaryIndexAutoScalingDescription>(
    IndexStatusReplicaGlobalSecondaryIndexAutoScalingDescription,
  );
