import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalTableAlreadyExistsException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalTableAlreadyExistsExceptionSchema: Schema<GlobalTableAlreadyExistsException> =
  s.object<GlobalTableAlreadyExistsException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
