import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { batchStatementErrorSchema, type BatchStatementError } from "./batch-statement-error.js";

export type BatchStatementResponse = {
  error?: BatchStatementError;
  /** The table name associated with a failed PartiQL batch statement. */
  tableName?: string;
  /** A DynamoDB item associated with a BatchStatementResponse */
  item?: Record<string, AttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchStatementResponseSchema: Schema<BatchStatementResponse> = s.object<BatchStatementResponse>(
  {
    error: s.optional(s.lazy(() => batchStatementErrorSchema)),
    tableName: s.optional(s.string()),
    item: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    _keysMap: {
      error: "Error",
      tableName: "TableName",
      item: "Item",
    },
  },
  { additionalProperties: s.json() },
);
