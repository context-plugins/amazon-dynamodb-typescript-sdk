import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates one of the following consistency modes for a global table: EVENTUAL: Indicates that the
 * global table is configured for multi-Region eventual consistency (MREC). STRONG: Indicates that
 * the global table is configured for multi-Region strong consistency (MRSC). If you don't specify
 * this field, the global table consistency mode defaults to EVENTUAL. For more information about
 * global tables consistency modes, see Consistency modes in DynamoDB developer guide.
 */
export const MultiRegionConsistency = {
  Eventual: "EVENTUAL",
  Strong: "STRONG",
} as const;
export type MultiRegionConsistency =
  | (typeof MultiRegionConsistency)[keyof typeof MultiRegionConsistency]
  | (string & {});

export const multiRegionConsistencySchema: EnumSchema<MultiRegionConsistency> =
  s.enumOf<MultiRegionConsistency>(MultiRegionConsistency);
