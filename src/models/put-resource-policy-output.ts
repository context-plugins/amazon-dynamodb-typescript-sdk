import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutResourcePolicyOutput = {
  /**
   * A unique string that represents the revision ID of the policy. If you're comparing revision
   * IDs, make sure to always use string comparison logic.
   */
  revisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourcePolicyOutputSchema: Schema<PutResourcePolicyOutput> =
  s.object<PutResourcePolicyOutput>(
    {
      revisionId: s.optional(s.string()),
      _keysMap: {
        revisionId: "RevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
