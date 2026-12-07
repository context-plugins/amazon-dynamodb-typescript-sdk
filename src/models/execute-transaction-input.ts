import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterizedStatementSchema, type ParameterizedStatement } from "./parameterized-statement.js";
import {
  returnConsumedCapacityExecuteTransactionInputSchema,
  type ReturnConsumedCapacityExecuteTransactionInput,
} from "./return-consumed-capacity-execute-transaction-input.js";

export type ExecuteTransactionInput = {
  /** The list of PartiQL statements representing the transaction to run. */
  transactStatements: ParameterizedStatement[];
  /**
   * Set this value to get remaining results, if NextToken was returned in the statement response.
   */
  clientRequestToken?: string;
  /**
   * Determines the level of detail about either provisioned or on-demand throughput consumption
   * that is returned in the response. For more information, see TransactGetItems and
   * TransactWriteItems.
   */
  returnConsumedCapacity?: ReturnConsumedCapacityExecuteTransactionInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeTransactionInputSchema: Schema<ExecuteTransactionInput> =
  s.object<ExecuteTransactionInput>(
    {
      transactStatements: s.array(s.lazy(() => parameterizedStatementSchema)),
      clientRequestToken: s.optional(s.string()),
      returnConsumedCapacity: s.optional(s.lazy(() => returnConsumedCapacityExecuteTransactionInputSchema)),
      _keysMap: {
        transactStatements: "TransactStatements",
        clientRequestToken: "ClientRequestToken",
        returnConsumedCapacity: "ReturnConsumedCapacity",
      },
    },
    { additionalProperties: s.json() },
  );
