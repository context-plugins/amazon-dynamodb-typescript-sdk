import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This is a legacy parameter. Use FilterExpression instead. For more information, see
 * ConditionalOperator in the Amazon DynamoDB Developer Guide.
 */
export const ConditionalOperator = {
  And: "AND",
  Or: "OR",
} as const;
export type ConditionalOperator =
  | (typeof ConditionalOperator)[keyof typeof ConditionalOperator]
  | (string & {});

export const conditionalOperatorSchema: EnumSchema<ConditionalOperator> =
  s.enumOf<ConditionalOperator>(ConditionalOperator);
