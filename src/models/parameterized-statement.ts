import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  returnValuesOnConditionCheckFailureParameterizedStatementSchema,
  type ReturnValuesOnConditionCheckFailureParameterizedStatement,
} from "./return-values-on-condition-check-failure-parameterized-statement.js";

export type ParameterizedStatement = {
  /** A PartiQL statement that uses parameters. */
  statement: string;
  /** The parameter values. */
  parameters?: AttributeValue[];
  /**
   * An optional parameter that returns the item attributes for a PartiQL ParameterizedStatement
   * operation that failed a condition check. There is no additional cost associated with requesting
   * a return value aside from the small network and processing overhead of receiving a larger
   * response. No read capacity units are consumed.
   */
  returnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailureParameterizedStatement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterizedStatementSchema: Schema<ParameterizedStatement> = s.object<ParameterizedStatement>(
  {
    statement: s.string(),
    parameters: s.optional(s.array(s.lazy(() => attributeValueSchema))),
    returnValuesOnConditionCheckFailure: s.optional(
      s.lazy(() => returnValuesOnConditionCheckFailureParameterizedStatementSchema),
    ),
    _keysMap: {
      statement: "Statement",
      parameters: "Parameters",
      returnValuesOnConditionCheckFailure: "ReturnValuesOnConditionCheckFailure",
    },
  },
  { additionalProperties: s.json() },
);
