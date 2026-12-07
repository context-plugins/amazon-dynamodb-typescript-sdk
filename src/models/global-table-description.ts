import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalTableStatusSchema, type GlobalTableStatus } from "./global-table-status.js";
import { replicaDescriptionSchema, type ReplicaDescription } from "./replica-description.js";

export type GlobalTableDescription = {
  /** The Regions where the global table has replicas. */
  replicationGroup?: ReplicaDescription[];
  /** The unique identifier of the global table. */
  globalTableArn?: string;
  /** The creation time of the global table. */
  creationDateTime?: Date;
  /**
   * The current state of the global table: CREATING - The global table is being created. UPDATING -
   * The global table is being updated. DELETING - The global table is being deleted. ACTIVE - The
   * global table is ready for use.
   */
  globalTableStatus?: GlobalTableStatus;
  /** The global table name. */
  globalTableName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalTableDescriptionSchema: Schema<GlobalTableDescription> = s.object<GlobalTableDescription>(
  {
    replicationGroup: s.optional(s.array(s.lazy(() => replicaDescriptionSchema))),
    globalTableArn: s.optional(s.string()),
    creationDateTime: s.optional(s.dateTime()),
    globalTableStatus: s.optional(s.lazy(() => globalTableStatusSchema)),
    globalTableName: s.optional(s.string()),
    _keysMap: {
      replicationGroup: "ReplicationGroup",
      globalTableArn: "GlobalTableArn",
      creationDateTime: "CreationDateTime",
      globalTableStatus: "GlobalTableStatus",
      globalTableName: "GlobalTableName",
    },
  },
  { additionalProperties: s.json() },
);
