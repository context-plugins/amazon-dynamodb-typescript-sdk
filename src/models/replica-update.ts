import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createReplicaActionSchema, type CreateReplicaAction } from "./create-replica-action.js";
import { deleteReplicaActionSchema, type DeleteReplicaAction } from "./delete-replica-action.js";

export type ReplicaUpdate = {
  create?: CreateReplicaAction;
  delete?: DeleteReplicaAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaUpdateSchema: Schema<ReplicaUpdate> = s.object<ReplicaUpdate>(
  {
    create: s.optional(s.lazy(() => createReplicaActionSchema)),
    delete: s.optional(s.lazy(() => deleteReplicaActionSchema)),
    _keysMap: {
      create: "Create",
      delete: "Delete",
    },
  },
  { additionalProperties: s.json() },
);
