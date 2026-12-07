import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the witness Region in the MRSC global table. */
export const WitnessStatus = {
  Creating: "CREATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
} as const;
export type WitnessStatus = (typeof WitnessStatus)[keyof typeof WitnessStatus] | (string & {});

export const witnessStatusSchema: EnumSchema<WitnessStatus> = s.enumOf<WitnessStatus>(WitnessStatus);
