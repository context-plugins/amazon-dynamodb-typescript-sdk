import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type AttributeValue = {
  /** An attribute of type String. For example: "S": "Hello" */
  s?: string;
  /**
   * An attribute of type Number. For example: "N": "123.45" Numbers are sent across the network to
   * DynamoDB as strings, to maximize compatibility across languages and libraries. However,
   * DynamoDB treats them as number type attributes for mathematical operations.
   */
  n?: string;
  /** An attribute of type Binary. For example: "B": "dGhpcyB0ZXh0IGlzIGJhc2U2NC1lbmNvZGVk" */
  b?: string;
  /** An attribute of type String Set. For example: "SS": ["Giraffe", "Hippo" ,"Zebra"] */
  ss?: string[];
  /**
   * An attribute of type Number Set. For example: "NS": ["42.2", "-19", "7.5", "3.14"] Numbers are
   * sent across the network to DynamoDB as strings, to maximize compatibility across languages and
   * libraries. However, DynamoDB treats them as number type attributes for mathematical operations.
   */
  ns?: string[];
  /** An attribute of type Binary Set. For example: "BS": ["U3Vubnk=", "UmFpbnk=", "U25vd3k="] */
  bs?: string[];
  /** An attribute of type Map. For example: "M": {"Name": {"S": "Joe"}, "Age": {"N": "35"}} */
  m?: Record<string, AttributeValue>;
  /**
   * An attribute of type List. For example: "L": [ {"S": "Cookies"} , {"S": "Coffee"}, {"N":
   * "3.14159"}]
   */
  l?: AttributeValue[];
  /** An attribute of type Null. For example: "NULL": true */
  null?: boolean;
  /** An attribute of type Boolean. For example: "BOOL": true */
  bool?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeValueSchema: Schema<AttributeValue> = s.object<AttributeValue>(
  {
    s: s.optional(s.string()),
    n: s.optional(s.string()),
    b: s.optional(s.string()),
    ss: s.optional(s.array(s.string())),
    ns: s.optional(s.array(s.string())),
    bs: s.optional(s.array(s.string())),
    m: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    l: s.optional(s.array(s.lazy(() => attributeValueSchema))),
    null: s.optional(s.boolean()),
    bool: s.optional(s.boolean()),
    _keysMap: {
      s: "S",
      n: "N",
      b: "B",
      ss: "SS",
      ns: "NS",
      bs: "BS",
      m: "M",
      l: "L",
      null: "NULL",
      bool: "BOOL",
    },
  },
  { additionalProperties: s.json() },
);
