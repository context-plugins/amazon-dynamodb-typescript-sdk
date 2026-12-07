import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TableNotFoundException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableNotFoundExceptionSchema: Schema<TableNotFoundException> = s.object<TableNotFoundException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
