import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionCheckSchema, type ConditionCheck } from "./condition-check.js";
import { deleteSchema, type Delete } from "./delete.js";
import { putSchema, type Put } from "./put.js";
import { updateSchema, type Update } from "./update.js";

export type TransactWriteItem = {
  conditionCheck?: ConditionCheck;
  put?: Put;
  delete?: Delete;
  update?: Update;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transactWriteItemSchema: Schema<TransactWriteItem> = s.object<TransactWriteItem>(
  {
    conditionCheck: s.optional(s.lazy(() => conditionCheckSchema)),
    put: s.optional(s.lazy(() => putSchema)),
    delete: s.optional(s.lazy(() => deleteSchema)),
    update: s.optional(s.lazy(() => updateSchema)),
    _keysMap: {
      conditionCheck: "ConditionCheck",
      put: "Put",
      delete: "Delete",
      update: "Update",
    },
  },
  { additionalProperties: s.json() },
);
