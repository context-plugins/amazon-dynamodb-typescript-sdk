import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchStatementRequestSchema, type BatchStatementRequest } from "./batch-statement-request.js";
import { returnConsumedCapacitySchema, type ReturnConsumedCapacity } from "./return-consumed-capacity.js";

export type BatchExecuteStatementInput = {
  /** The list of PartiQL statements representing the batch to run. */
  statements: BatchStatementRequest[];
  returnConsumedCapacity?: ReturnConsumedCapacity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchExecuteStatementInputSchema: Schema<BatchExecuteStatementInput> =
  s.object<BatchExecuteStatementInput>(
    {
      statements: s.array(s.lazy(() => batchStatementRequestSchema)),
      returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacitySchema)),
      _keysMap: {
        statements: "Statements",
        returnConsumedCapacity: "ReturnConsumedCapacity",
      },
    },
    { additionalProperties: s.json() },
  );
