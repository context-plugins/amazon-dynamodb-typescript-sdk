import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReturnConsumedCapacity = {
  Indexes: "INDEXES",
  Total: "TOTAL",
  None: "NONE",
} as const;
export type ReturnConsumedCapacity =
  | (typeof ReturnConsumedCapacity)[keyof typeof ReturnConsumedCapacity]
  | (string & {});

export const returnConsumedCapacitySchema: EnumSchema<ReturnConsumedCapacity> =
  s.enumOf<ReturnConsumedCapacity>(ReturnConsumedCapacity);
