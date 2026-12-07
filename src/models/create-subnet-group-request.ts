import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSubnetGroupRequest = {
  /** A name for the subnet group. This value is stored as a lowercase string. */
  subnetGroupName: string;
  /** A description for the subnet group */
  description?: string;
  /** A list of VPC subnet IDs for the subnet group. */
  subnetIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSubnetGroupRequestSchema: Schema<CreateSubnetGroupRequest> =
  s.object<CreateSubnetGroupRequest>(
    {
      subnetGroupName: s.string(),
      description: s.optional(s.string()),
      subnetIds: s.array(s.string()),
      _keysMap: {
        subnetGroupName: "SubnetGroupName",
        description: "Description",
        subnetIds: "SubnetIds",
      },
    },
    { additionalProperties: s.json() },
  );
