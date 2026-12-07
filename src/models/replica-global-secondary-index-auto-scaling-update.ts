import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsUpdateSchema,
  type AutoScalingSettingsUpdate,
} from "./auto-scaling-settings-update.js";

export type ReplicaGlobalSecondaryIndexAutoScalingUpdate = {
  /** The name of the global secondary index. */
  indexName?: string;
  provisionedReadCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaGlobalSecondaryIndexAutoScalingUpdateSchema: Schema<ReplicaGlobalSecondaryIndexAutoScalingUpdate> =
  s.object<ReplicaGlobalSecondaryIndexAutoScalingUpdate>(
    {
      indexName: s.optional(s.string()),
      provisionedReadCapacityAutoScalingUpdate: s.optional(s.lazy(() => autoScalingSettingsUpdateSchema)),
      _keysMap: {
        indexName: "IndexName",
        provisionedReadCapacityAutoScalingUpdate: "ProvisionedReadCapacityAutoScalingUpdate",
      },
    },
    { additionalProperties: s.json() },
  );
