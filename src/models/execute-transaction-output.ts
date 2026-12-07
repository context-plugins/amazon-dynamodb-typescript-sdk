import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { consumedCapacitySchema, type ConsumedCapacity } from "./consumed-capacity.js";
import { itemResponseSchema, type ItemResponse } from "./item-response.js";

export type ExecuteTransactionOutput = {
  /** The response to a PartiQL transaction. */
  responses?: ItemResponse[];
  /**
   * The capacity units consumed by the entire operation. The values of the list are ordered
   * according to the ordering of the statements.
   */
  consumedCapacity?: ConsumedCapacity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeTransactionOutputSchema: Schema<ExecuteTransactionOutput> =
  s.object<ExecuteTransactionOutput>(
    {
      responses: s.optional(s.array(s.lazy(() => itemResponseSchema))),
      consumedCapacity: s.optional(s.array(s.lazy(() => consumedCapacitySchema))),
      _keysMap: {
        responses: "Responses",
        consumedCapacity: "ConsumedCapacity",
      },
    },
    { additionalProperties: s.json() },
  );
