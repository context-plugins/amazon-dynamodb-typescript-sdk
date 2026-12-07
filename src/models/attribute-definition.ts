import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeTypeSchema, type AttributeType } from "./attribute-type.js";

export type AttributeDefinition = {
  /** A name for the attribute. */
  attributeName: string;
  /**
   * The data type for the attribute, where: S - the attribute is of type String N - the attribute
   * is of type Number B - the attribute is of type Binary
   */
  attributeType: AttributeType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeDefinitionSchema: Schema<AttributeDefinition> = s.object<AttributeDefinition>(
  {
    attributeName: s.string(),
    attributeType: attributeTypeSchema,
    _keysMap: {
      attributeName: "AttributeName",
      attributeType: "AttributeType",
    },
  },
  { additionalProperties: s.json() },
);
