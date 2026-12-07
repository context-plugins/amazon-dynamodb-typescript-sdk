import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The performance tier for the bulk operation. Valid values are STANDARD and ACCELERATED. If you
 * don't specify a value, the operation uses STANDARD.
 */
export const PerformanceTierStartBulkPutItemsInput = {
  Standard: "STANDARD",
  Accelerated: "ACCELERATED",
} as const;
export type PerformanceTierStartBulkPutItemsInput =
  | (typeof PerformanceTierStartBulkPutItemsInput)[keyof typeof PerformanceTierStartBulkPutItemsInput]
  | (string & {});

export const performanceTierStartBulkPutItemsInputSchema: EnumSchema<PerformanceTierStartBulkPutItemsInput> =
  s.enumOf<PerformanceTierStartBulkPutItemsInput>(PerformanceTierStartBulkPutItemsInput);
