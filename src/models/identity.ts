import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Identity = {
  /**
   * A unique identifier for the entity that made the call. For Time To Live, the principalId is
   * "dynamodb.amazonaws.com".
   */
  principalId?: string;
  /** The type of the identity. For Time To Live, the type is "Service". */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitySchema: Schema<Identity> = s.object<Identity>(
  {
    principalId: s.optional(s.string()),
    type: s.optional(s.string()),
    _keysMap: {
      principalId: "PrincipalId",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
