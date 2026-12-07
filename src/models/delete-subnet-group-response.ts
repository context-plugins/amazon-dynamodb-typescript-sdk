import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSubnetGroupResponse = {
  /** A user-specified message for this action (i.e., a reason for deleting the subnet group). */
  deletionMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSubnetGroupResponseSchema: Schema<DeleteSubnetGroupResponse> =
  s.object<DeleteSubnetGroupResponse>(
    {
      deletionMessage: s.optional(s.string()),
      _keysMap: {
        deletionMessage: "DeletionMessage",
      },
    },
    { additionalProperties: s.json() },
  );
