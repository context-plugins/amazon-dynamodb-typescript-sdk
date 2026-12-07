import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteReplicationGroupMemberAction = {
  /** The Region where the replica exists. */
  regionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReplicationGroupMemberActionSchema: Schema<DeleteReplicationGroupMemberAction> =
  s.object<DeleteReplicationGroupMemberAction>(
    {
      regionName: s.string(),
      _keysMap: {
        regionName: "RegionName",
      },
    },
    { additionalProperties: s.json() },
  );
