import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityGroupMembership = {
  /** The unique ID for this security group. */
  securityGroupIdentifier?: string;
  /** The status of this security group. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupMembershipSchema: Schema<SecurityGroupMembership> =
  s.object<SecurityGroupMembership>(
    {
      securityGroupIdentifier: s.optional(s.string()),
      status: s.optional(s.string()),
      _keysMap: {
        securityGroupIdentifier: "SecurityGroupIdentifier",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
