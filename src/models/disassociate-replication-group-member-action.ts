import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateReplicationGroupMemberAction = {
  /**
   * The Region of the replica to disassociate. Set this value to the Region where you send the
   * UpdateTable request. You must use credentials for the account that owns the replica.
   */
  regionName: string;
  /**
   * The mode for handling pending replication before disassociation completes. You must specify
   * WAIT_FOR_REPLICATION. For more information, see Disassociating a global table replica in the
   * Amazon DynamoDB Developer Guide.
   *
   * @default "WAIT_FOR_REPLICATION"
   */
  disassociationMode?: "WAIT_FOR_REPLICATION";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateReplicationGroupMemberActionSchema: Schema<DisassociateReplicationGroupMemberAction> =
  s.object<DisassociateReplicationGroupMemberAction>(
    {
      regionName: s.string(),
      disassociationMode: s.defaulted(s.literal("WAIT_FOR_REPLICATION"), "WAIT_FOR_REPLICATION"),
      _keysMap: {
        regionName: "RegionName",
        disassociationMode: "DisassociationMode",
      },
    },
    { additionalProperties: s.json() },
  );
