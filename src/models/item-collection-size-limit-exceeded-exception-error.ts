import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ItemCollectionSizeLimitExceededExceptionError = {
  /** The total size of an item collection has exceeded the maximum limit of 10 gigabytes. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemCollectionSizeLimitExceededExceptionErrorSchema: Schema<ItemCollectionSizeLimitExceededExceptionError> =
  s.object<ItemCollectionSizeLimitExceededExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
