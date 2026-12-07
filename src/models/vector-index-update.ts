import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createVectorIndexActionSchema, type CreateVectorIndexAction } from "./create-vector-index-action.js";
import { deleteVectorIndexActionSchema, type DeleteVectorIndexAction } from "./delete-vector-index-action.js";

export type VectorIndexUpdate = {
  create?: CreateVectorIndexAction;
  delete?: DeleteVectorIndexAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorIndexUpdateSchema: Schema<VectorIndexUpdate> = s.object<VectorIndexUpdate>(
  {
    create: s.optional(s.lazy(() => createVectorIndexActionSchema)),
    delete: s.optional(s.lazy(() => deleteVectorIndexActionSchema)),
    _keysMap: {
      create: "Create",
      delete: "Delete",
    },
  },
  { additionalProperties: s.json() },
);
