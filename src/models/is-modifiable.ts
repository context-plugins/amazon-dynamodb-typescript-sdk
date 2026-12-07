import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the customer is allowed to modify the parameter. */
export const IsModifiable = {
  True: "TRUE",
  False: "FALSE",
  Conditional: "CONDITIONAL",
} as const;
export type IsModifiable = (typeof IsModifiable)[keyof typeof IsModifiable] | (string & {});

export const isModifiableSchema: EnumSchema<IsModifiable> = s.enumOf<IsModifiable>(IsModifiable);
