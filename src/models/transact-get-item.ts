import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { getSchema, type Get } from "./get.js";

export type TransactGetItem = {
  get: Get;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transactGetItemSchema: Schema<TransactGetItem> = s.object<TransactGetItem>(
  {
    get: getSchema,
    _keysMap: {
      get: "Get",
    },
  },
  { additionalProperties: s.json() },
);
