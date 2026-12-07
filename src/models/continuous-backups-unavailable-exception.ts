import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContinuousBackupsUnavailableException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const continuousBackupsUnavailableExceptionSchema: Schema<ContinuousBackupsUnavailableException> =
  s.object<ContinuousBackupsUnavailableException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
