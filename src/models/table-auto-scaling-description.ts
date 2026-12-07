import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicaAutoScalingDescriptionSchema,
  type ReplicaAutoScalingDescription,
} from "./replica-auto-scaling-description.js";
import {
  tableStatusTableAutoScalingDescriptionSchema,
  type TableStatusTableAutoScalingDescription,
} from "./table-status-table-auto-scaling-description.js";

export type TableAutoScalingDescription = {
  /** The name of the table. */
  tableName?: string;
  /**
   * The current state of the table: CREATING - The table is being created. UPDATING - The table is
   * being updated. DELETING - The table is being deleted. ACTIVE - The table is ready for use.
   */
  tableStatus?: TableStatusTableAutoScalingDescription;
  /** Represents replicas of the global table. */
  replicas?: ReplicaAutoScalingDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableAutoScalingDescriptionSchema: Schema<TableAutoScalingDescription> =
  s.object<TableAutoScalingDescription>(
    {
      tableName: s.optional(s.string()),
      tableStatus: s.optional(s.lazy(() => tableStatusTableAutoScalingDescriptionSchema)),
      replicas: s.optional(s.array(s.lazy(() => replicaAutoScalingDescriptionSchema))),
      _keysMap: {
        tableName: "TableName",
        tableStatus: "TableStatus",
        replicas: "Replicas",
      },
    },
    { additionalProperties: s.json() },
  );
