import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the vector index: CREATING - The index is being created. ACTIVE - The index
 * is ready for use. DELETING - The index is being deleted.
 */
export const IndexStatusVectorIndexDescription = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
} as const;
export type IndexStatusVectorIndexDescription =
  | (typeof IndexStatusVectorIndexDescription)[keyof typeof IndexStatusVectorIndexDescription]
  | (string & {});

export const indexStatusVectorIndexDescriptionSchema: EnumSchema<IndexStatusVectorIndexDescription> =
  s.enumOf<IndexStatusVectorIndexDescription>(IndexStatusVectorIndexDescription);
