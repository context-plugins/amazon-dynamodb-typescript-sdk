import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the global table: CREATING - The global table is being created. UPDATING -
 * The global table is being updated. DELETING - The global table is being deleted. ACTIVE - The
 * global table is ready for use.
 */
export const GlobalTableStatus = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type GlobalTableStatus = (typeof GlobalTableStatus)[keyof typeof GlobalTableStatus] | (string & {});

export const globalTableStatusSchema: EnumSchema<GlobalTableStatus> =
  s.enumOf<GlobalTableStatus>(GlobalTableStatus);
