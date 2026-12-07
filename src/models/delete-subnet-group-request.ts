import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSubnetGroupRequest = {
  /** The name of the subnet group to delete. */
  subnetGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSubnetGroupRequestSchema: Schema<DeleteSubnetGroupRequest> =
  s.object<DeleteSubnetGroupRequest>(
    {
      subnetGroupName: s.string(),
      _keysMap: {
        subnetGroupName: "SubnetGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
