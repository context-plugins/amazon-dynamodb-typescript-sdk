import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourcePolicyOutput = {
  /**
   * The resource-based policy document attached to the resource, which can be a table or stream, in
   * JSON format.
   */
  policy?: string;
  /**
   * A unique string that represents the revision ID of the policy. If you're comparing revision
   * IDs, make sure to always use string comparison logic.
   */
  revisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePolicyOutputSchema: Schema<GetResourcePolicyOutput> =
  s.object<GetResourcePolicyOutput>(
    {
      policy: s.optional(s.string()),
      revisionId: s.optional(s.string()),
      _keysMap: {
        policy: "Policy",
        revisionId: "RevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
