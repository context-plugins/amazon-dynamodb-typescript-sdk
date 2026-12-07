import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteResourcePolicyInput = {
  /**
   * The Amazon Resource Name (ARN) of the DynamoDB resource from which the policy will be removed.
   * The resources you can specify include tables and streams. If you remove the policy of a table,
   * it will also remove the permissions for the table's indexes defined in that policy document.
   * This is because index permissions are defined in the table's policy.
   */
  resourceArn: string;
  /**
   * A string value that you can use to conditionally delete your policy. When you provide an
   * expected revision ID, if the revision ID of the existing policy on the resource doesn't match
   * or if there's no policy attached to the resource, the request will fail and return a
   * PolicyNotFoundException.
   */
  expectedRevisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteResourcePolicyInputSchema: Schema<DeleteResourcePolicyInput> =
  s.object<DeleteResourcePolicyInput>(
    {
      resourceArn: s.string(),
      expectedRevisionId: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        expectedRevisionId: "ExpectedRevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
