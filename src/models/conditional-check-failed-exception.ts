import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type ConditionalCheckFailedException = {
  /** The conditional request failed. */
  message?: string;
  /** Item which caused the ConditionalCheckFailedException. */
  item?: Record<string, AttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionalCheckFailedExceptionSchema: Schema<ConditionalCheckFailedException> =
  s.object<ConditionalCheckFailedException>(
    {
      message: s.optional(s.string()),
      item: s.optional(
        s.record(
          s.string(),
          s.lazy(() => attributeValueSchema),
        ),
      ),
      _keysMap: {
        item: "Item",
      },
    },
    { additionalProperties: s.json() },
  );
