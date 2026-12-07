import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the global secondary index: CREATING - The index is being created. UPDATING
 * - The index is being updated. DELETING - The index is being deleted. ACTIVE - The index is ready
 * for use.
 */
export const IndexStatus = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
} as const;
export type IndexStatus = (typeof IndexStatus)[keyof typeof IndexStatus] | (string & {});

export const indexStatusSchema: EnumSchema<IndexStatus> = s.enumOf<IndexStatus>(IndexStatus);
