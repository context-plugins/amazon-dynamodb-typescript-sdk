import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The performance tier selected for the bulk operation. Valid values are STANDARD and ACCELERATED.
 * If the start request omitted this value, DynamoDB uses STANDARD.
 */
export const PerformanceTier = {
  Standard: "STANDARD",
  Accelerated: "ACCELERATED",
} as const;
export type PerformanceTier = (typeof PerformanceTier)[keyof typeof PerformanceTier] | (string & {});

export const performanceTierSchema: EnumSchema<PerformanceTier> = s.enumOf<PerformanceTier>(PerformanceTier);
