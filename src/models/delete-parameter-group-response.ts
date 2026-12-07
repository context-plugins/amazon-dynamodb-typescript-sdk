import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteParameterGroupResponse = {
  /** A user-specified message for this action (i.e., a reason for deleting the parameter group). */
  deletionMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteParameterGroupResponseSchema: Schema<DeleteParameterGroupResponse> =
  s.object<DeleteParameterGroupResponse>(
    {
      deletionMessage: s.optional(s.string()),
      _keysMap: {
        deletionMessage: "DeletionMessage",
      },
    },
    { additionalProperties: s.json() },
  );
