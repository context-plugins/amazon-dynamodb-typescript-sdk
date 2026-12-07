import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BulkOperationTableDetail = {
  /** The name or ARN of the table associated with the bulk operation. */
  tableName?: string;
  /** The unique identifier of the table associated with the bulk operation. */
  tableId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bulkOperationTableDetailSchema: Schema<BulkOperationTableDetail> =
  s.object<BulkOperationTableDetail>(
    {
      tableName: s.optional(s.string()),
      tableId: s.optional(s.string()),
      _keysMap: {
        tableName: "TableName",
        tableId: "TableId",
      },
    },
    { additionalProperties: s.json() },
  );
