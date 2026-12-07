import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteGlobalTableWitnessGroupMemberAction = {
  /** The witness Region name to be removed from the MRSC global table. */
  regionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGlobalTableWitnessGroupMemberActionSchema: Schema<DeleteGlobalTableWitnessGroupMemberAction> =
  s.object<DeleteGlobalTableWitnessGroupMemberAction>(
    {
      regionName: s.string(),
      _keysMap: {
        regionName: "RegionName",
      },
    },
    { additionalProperties: s.json() },
  );
