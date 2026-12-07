import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsUpdateSchema,
  type AutoScalingSettingsUpdate,
} from "./auto-scaling-settings-update.js";

export type GlobalSecondaryIndexAutoScalingUpdate = {
  /** The name of the global secondary index. */
  indexName?: string;
  provisionedWriteCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalSecondaryIndexAutoScalingUpdateSchema: Schema<GlobalSecondaryIndexAutoScalingUpdate> =
  s.object<GlobalSecondaryIndexAutoScalingUpdate>(
    {
      indexName: s.optional(s.string()),
      provisionedWriteCapacityAutoScalingUpdate: s.optional(s.lazy(() => autoScalingSettingsUpdateSchema)),
      _keysMap: {
        indexName: "IndexName",
        provisionedWriteCapacityAutoScalingUpdate: "ProvisionedWriteCapacityAutoScalingUpdate",
      },
    },
    { additionalProperties: s.json() },
  );
