import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalServerError = {
  /** The server encountered an internal error trying to fulfill the request. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalServerErrorSchema: Schema<InternalServerError> = s.object<InternalServerError>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
