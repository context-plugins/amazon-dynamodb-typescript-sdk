import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createGlobalSecondaryIndexActionSchema,
  type CreateGlobalSecondaryIndexAction,
} from "./create-global-secondary-index-action.js";
import {
  deleteGlobalSecondaryIndexActionSchema,
  type DeleteGlobalSecondaryIndexAction,
} from "./delete-global-secondary-index-action.js";
import {
  updateGlobalSecondaryIndexActionSchema,
  type UpdateGlobalSecondaryIndexAction,
} from "./update-global-secondary-index-action.js";

export type GlobalSecondaryIndexUpdate = {
  update?: UpdateGlobalSecondaryIndexAction;
  create?: CreateGlobalSecondaryIndexAction;
  delete?: DeleteGlobalSecondaryIndexAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalSecondaryIndexUpdateSchema: Schema<GlobalSecondaryIndexUpdate> =
  s.object<GlobalSecondaryIndexUpdate>(
    {
      update: s.optional(s.lazy(() => updateGlobalSecondaryIndexActionSchema)),
      create: s.optional(s.lazy(() => createGlobalSecondaryIndexActionSchema)),
      delete: s.optional(s.lazy(() => deleteGlobalSecondaryIndexActionSchema)),
      _keysMap: {
        update: "Update",
        create: "Create",
        delete: "Delete",
      },
    },
    { additionalProperties: s.json() },
  );
