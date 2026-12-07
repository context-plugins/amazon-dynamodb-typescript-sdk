import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyTypeSchema, type KeyType } from "./key-type.js";

export type KeySchemaElement = {
  /** The name of a key attribute. */
  attributeName: string;
  /**
   * The role that this key attribute will assume: HASH - partition key RANGE - sort key The
   * partition key of an item is also known as its hash attribute. The term "hash attribute" derives
   * from DynamoDB's usage of an internal hash function to evenly distribute data items across
   * partitions, based on their partition key values. The sort key of an item is also known as its
   * range attribute. The term "range attribute" derives from the way DynamoDB stores items with the
   * same partition key physically close together, in sorted order by the sort key value.
   */
  keyType: KeyType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keySchemaElementSchema: Schema<KeySchemaElement> = s.object<KeySchemaElement>(
  {
    attributeName: s.string(),
    keyType: keyTypeSchema,
    _keysMap: {
      attributeName: "AttributeName",
      keyType: "KeyType",
    },
  },
  { additionalProperties: s.json() },
);
