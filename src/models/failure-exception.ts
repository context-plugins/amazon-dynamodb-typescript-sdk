import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailureException = {
  /** Exception name. */
  exceptionName?: string;
  /** Description of the failure. */
  exceptionDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureExceptionSchema: Schema<FailureException> = s.object<FailureException>(
  {
    exceptionName: s.optional(s.string()),
    exceptionDescription: s.optional(s.string()),
    _keysMap: {
      exceptionName: "ExceptionName",
      exceptionDescription: "ExceptionDescription",
    },
  },
  { additionalProperties: s.json() },
);
