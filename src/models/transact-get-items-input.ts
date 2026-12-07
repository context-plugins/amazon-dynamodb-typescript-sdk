import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  returnConsumedCapacityTransactGetItemsInputSchema,
  type ReturnConsumedCapacityTransactGetItemsInput,
} from "./return-consumed-capacity-transact-get-items-input.js";
import { transactGetItemSchema, type TransactGetItem } from "./transact-get-item.js";

export type TransactGetItemsInput = {
  /**
   * An ordered array of up to 100 TransactGetItem objects, each of which contains a Get structure.
   */
  transactItems: TransactGetItem[];
  /**
   * A value of TOTAL causes consumed capacity information to be returned, and a value of NONE
   * prevents that information from being returned. No other value is valid.
   */
  returnConsumedCapacity?: ReturnConsumedCapacityTransactGetItemsInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transactGetItemsInputSchema: Schema<TransactGetItemsInput> = s.object<TransactGetItemsInput>(
  {
    transactItems: s.array(s.lazy(() => transactGetItemSchema)),
    returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacityTransactGetItemsInputSchema)),
    _keysMap: {
      transactItems: "TransactItems",
      returnConsumedCapacity: "ReturnConsumedCapacity",
    },
  },
  { additionalProperties: s.json() },
);
