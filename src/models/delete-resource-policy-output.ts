import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteResourcePolicyOutput = {
  /**
   * A unique string that represents the revision ID of the policy. If you're comparing revision
   * IDs, make sure to always use string comparison logic. This value will be empty if you make a
   * request against a resource without a policy.
   */
  revisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteResourcePolicyOutputSchema: Schema<DeleteResourcePolicyOutput> =
  s.object<DeleteResourcePolicyOutput>(
    {
      revisionId: s.optional(s.string()),
      _keysMap: {
        revisionId: "RevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
