import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchStatementResponseSchema, type BatchStatementResponse } from "./batch-statement-response.js";
import { consumedCapacitySchema, type ConsumedCapacity } from "./consumed-capacity.js";

export type BatchExecuteStatementOutput = {
  /**
   * The response to each PartiQL statement in the batch. The values of the list are ordered
   * according to the ordering of the request statements.
   */
  responses?: BatchStatementResponse[];
  /**
   * The capacity units consumed by the entire operation. The values of the list are ordered
   * according to the ordering of the statements.
   */
  consumedCapacity?: ConsumedCapacity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchExecuteStatementOutputSchema: Schema<BatchExecuteStatementOutput> =
  s.object<BatchExecuteStatementOutput>(
    {
      responses: s.optional(s.array(s.lazy(() => batchStatementResponseSchema))),
      consumedCapacity: s.optional(s.array(s.lazy(() => consumedCapacitySchema))),
      _keysMap: {
        responses: "Responses",
        consumedCapacity: "ConsumedCapacity",
      },
    },
    { additionalProperties: s.json() },
  );
