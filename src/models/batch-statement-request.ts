import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  returnValuesOnConditionCheckFailureSchema,
  type ReturnValuesOnConditionCheckFailure,
} from "./return-values-on-condition-check-failure.js";

export type BatchStatementRequest = {
  /** A valid PartiQL statement. */
  statement: string;
  /** The parameters associated with a PartiQL statement in the batch request. */
  parameters?: AttributeValue[];
  /** The read consistency of the PartiQL batch request. */
  consistentRead?: boolean;
  /**
   * An optional parameter that returns the item attributes for a PartiQL batch request operation
   * that failed a condition check. There is no additional cost associated with requesting a return
   * value aside from the small network and processing overhead of receiving a larger response. No
   * read capacity units are consumed.
   */
  returnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchStatementRequestSchema: Schema<BatchStatementRequest> = s.object<BatchStatementRequest>(
  {
    statement: s.string(),
    parameters: s.optional(s.array(s.lazy(() => attributeValueSchema))),
    consistentRead: s.optional(s.boolean()),
    returnValuesOnConditionCheckFailure: s.optional(s.lazy(() => returnValuesOnConditionCheckFailureSchema)),
    _keysMap: {
      statement: "Statement",
      parameters: "Parameters",
      consistentRead: "ConsistentRead",
      returnValuesOnConditionCheckFailure: "ReturnValuesOnConditionCheckFailure",
    },
  },
  { additionalProperties: s.json() },
);
