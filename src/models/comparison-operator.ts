import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A comparator for evaluating attributes. For example, equals, greater than, less than, etc. The
 * following comparison operators are available: EQ | NE | LE | LT | GE | GT | NOT_NULL | NULL |
 * CONTAINS | NOT_CONTAINS | BEGINS_WITH | IN | BETWEEN The following are descriptions of each
 * comparison operator. EQ : Equal. EQ is supported for all data types, including lists and maps.
 * AttributeValueList can contain only one AttributeValue element of type String, Number, Binary,
 * String Set, Number Set, or Binary Set. If an item contains an AttributeValue element of a
 * different type than the one provided in
 */
export const ComparisonOperator = {
  Eq: "EQ",
  Ne: "NE",
  In: "IN",
  Le: "LE",
  Lt: "LT",
  Ge: "GE",
  Gt: "GT",
  Between: "BETWEEN",
  NotNull: "NOT_NULL",
  Null: "NULL",
  Contains: "CONTAINS",
  NotContains: "NOT_CONTAINS",
  BeginsWith: "BEGINS_WITH",
} as const;
export type ComparisonOperator = (typeof ComparisonOperator)[keyof typeof ComparisonOperator] | (string & {});

export const comparisonOperatorSchema: EnumSchema<ComparisonOperator> =
  s.enumOf<ComparisonOperator>(ComparisonOperator);
