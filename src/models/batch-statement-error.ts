import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { codeSchema, type Code } from "./code.js";

export type BatchStatementError = {
  /** The error code associated with the failed PartiQL batch statement. */
  code?: Code;
  /** The error message associated with the PartiQL batch response. */
  message?: string;
  /**
   * The item which caused the condition check to fail. This will be set if
   * ReturnValuesOnConditionCheckFailure is specified as ALL_OLD.
   */
  item?: Record<string, AttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchStatementErrorSchema: Schema<BatchStatementError> = s.object<BatchStatementError>(
  {
    code: s.optional(s.lazy(() => codeSchema)),
    message: s.optional(s.string()),
    item: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    _keysMap: {
      code: "Code",
      message: "Message",
      item: "Item",
    },
  },
  { additionalProperties: s.json() },
);
