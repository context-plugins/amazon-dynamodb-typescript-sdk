import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidParameterCombinationException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidParameterCombinationExceptionSchema: Schema<InvalidParameterCombinationException> =
  s.object<InvalidParameterCombinationException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
