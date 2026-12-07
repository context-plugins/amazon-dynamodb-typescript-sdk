import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsUpdateSchema,
  type AutoScalingSettingsUpdate,
} from "./auto-scaling-settings-update.js";

export type GlobalTableGlobalSecondaryIndexSettingsUpdate = {
  /**
   * The name of the global secondary index. The name must be unique among all other indexes on this
   * table.
   */
  indexName: string;
  /**
   * The maximum number of writes consumed per second before DynamoDB returns a ThrottlingException.
   */
  provisionedWriteCapacityUnits?: number;
  provisionedWriteCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalTableGlobalSecondaryIndexSettingsUpdateSchema: Schema<GlobalTableGlobalSecondaryIndexSettingsUpdate> =
  s.object<GlobalTableGlobalSecondaryIndexSettingsUpdate>(
    {
      indexName: s.string(),
      provisionedWriteCapacityUnits: s.optional(s.int()),
      provisionedWriteCapacityAutoScalingSettingsUpdate: s.optional(
        s.lazy(() => autoScalingSettingsUpdateSchema),
      ),
      _keysMap: {
        indexName: "IndexName",
        provisionedWriteCapacityUnits: "ProvisionedWriteCapacityUnits",
        provisionedWriteCapacityAutoScalingSettingsUpdate:
          "ProvisionedWriteCapacityAutoScalingSettingsUpdate",
      },
    },
    { additionalProperties: s.json() },
  );
