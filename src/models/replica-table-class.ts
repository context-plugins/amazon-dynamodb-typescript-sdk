import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Replica-specific table class. If not specified, uses the source table's table class. */
export const ReplicaTableClass = {
  Standard: "STANDARD",
  StandardInfrequentAccess: "STANDARD_INFREQUENT_ACCESS",
} as const;
export type ReplicaTableClass = (typeof ReplicaTableClass)[keyof typeof ReplicaTableClass] | (string & {});

export const replicaTableClassSchema: EnumSchema<ReplicaTableClass> =
  s.enumOf<ReplicaTableClass>(ReplicaTableClass);
