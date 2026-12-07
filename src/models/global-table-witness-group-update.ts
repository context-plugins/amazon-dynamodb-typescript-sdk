import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createGlobalTableWitnessGroupMemberActionSchema,
  type CreateGlobalTableWitnessGroupMemberAction,
} from "./create-global-table-witness-group-member-action.js";
import {
  deleteGlobalTableWitnessGroupMemberActionSchema,
  type DeleteGlobalTableWitnessGroupMemberAction,
} from "./delete-global-table-witness-group-member-action.js";

export type GlobalTableWitnessGroupUpdate = {
  create?: CreateGlobalTableWitnessGroupMemberAction;
  delete?: DeleteGlobalTableWitnessGroupMemberAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalTableWitnessGroupUpdateSchema: Schema<GlobalTableWitnessGroupUpdate> =
  s.object<GlobalTableWitnessGroupUpdate>(
    {
      create: s.optional(s.lazy(() => createGlobalTableWitnessGroupMemberActionSchema)),
      delete: s.optional(s.lazy(() => deleteGlobalTableWitnessGroupMemberActionSchema)),
      _keysMap: {
        create: "Create",
        delete: "Delete",
      },
    },
    { additionalProperties: s.json() },
  );
