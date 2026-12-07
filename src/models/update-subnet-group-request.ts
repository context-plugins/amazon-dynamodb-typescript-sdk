import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSubnetGroupRequest = {
  /** The name of the subnet group. */
  subnetGroupName: string;
  /** A description of the subnet group. */
  description?: string;
  /** A list of subnet IDs in the subnet group. */
  subnetIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSubnetGroupRequestSchema: Schema<UpdateSubnetGroupRequest> =
  s.object<UpdateSubnetGroupRequest>(
    {
      subnetGroupName: s.string(),
      description: s.optional(s.string()),
      subnetIds: s.optional(s.array(s.string())),
      _keysMap: {
        subnetGroupName: "SubnetGroupName",
        description: "Description",
        subnetIds: "SubnetIds",
      },
    },
    { additionalProperties: s.json() },
  );
