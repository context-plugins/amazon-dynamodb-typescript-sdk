import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VectorAttributeDefinition = {
  /** The name of the vector attribute. */
  attributeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorAttributeDefinitionSchema: Schema<VectorAttributeDefinition> =
  s.object<VectorAttributeDefinition>(
    {
      attributeName: s.string(),
      _keysMap: {
        attributeName: "AttributeName",
      },
    },
    { additionalProperties: s.json() },
  );
