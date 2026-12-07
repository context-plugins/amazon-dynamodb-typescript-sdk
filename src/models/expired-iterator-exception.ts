import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExpiredIteratorException = {
  /** The provided iterator exceeds the maximum age allowed. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expiredIteratorExceptionSchema: Schema<ExpiredIteratorException> =
  s.object<ExpiredIteratorException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
