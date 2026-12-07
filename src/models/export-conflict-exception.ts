import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportConflictException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportConflictExceptionSchema: Schema<ExportConflictException> =
  s.object<ExportConflictException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
