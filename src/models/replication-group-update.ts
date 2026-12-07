import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createReplicationGroupMemberActionSchema,
  type CreateReplicationGroupMemberAction,
} from "./create-replication-group-member-action.js";
import {
  deleteReplicationGroupMemberActionSchema,
  type DeleteReplicationGroupMemberAction,
} from "./delete-replication-group-member-action.js";
import {
  disassociateReplicationGroupMemberActionSchema,
  type DisassociateReplicationGroupMemberAction,
} from "./disassociate-replication-group-member-action.js";
import {
  updateReplicationGroupMemberActionSchema,
  type UpdateReplicationGroupMemberAction,
} from "./update-replication-group-member-action.js";

export type ReplicationGroupUpdate = {
  create?: CreateReplicationGroupMemberAction;
  update?: UpdateReplicationGroupMemberAction;
  delete?: DeleteReplicationGroupMemberAction;
  disassociate?: DisassociateReplicationGroupMemberAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationGroupUpdateSchema: Schema<ReplicationGroupUpdate> = s.object<ReplicationGroupUpdate>(
  {
    create: s.optional(s.lazy(() => createReplicationGroupMemberActionSchema)),
    update: s.optional(s.lazy(() => updateReplicationGroupMemberActionSchema)),
    delete: s.optional(s.lazy(() => deleteReplicationGroupMemberActionSchema)),
    disassociate: s.optional(s.lazy(() => disassociateReplicationGroupMemberActionSchema)),
    _keysMap: {
      create: "Create",
      update: "Update",
      delete: "Delete",
      disassociate: "Disassociate",
    },
  },
  { additionalProperties: s.json() },
);
