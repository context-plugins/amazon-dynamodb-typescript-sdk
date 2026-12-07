import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingSettingsDescriptionSchema,
  type AutoScalingSettingsDescription,
} from "./auto-scaling-settings-description.js";
import {
  indexStatusAmazonDynamoDbGlobalTablesApiSchema,
  type IndexStatusAmazonDynamoDbGlobalTablesApi,
} from "./index-status-amazon-dynamo-db-global-tables-api.js";

export type ReplicaGlobalSecondaryIndexSettingsDescription = {
  /**
   * The name of the global secondary index. The name must be unique among all other indexes on this
   * table.
   */
  indexName: string;
  /**
   * The current status of the global secondary index: CREATING - The global secondary index is
   * being created. UPDATING - The global secondary index is being updated. DELETING - The global
   * secondary index is being deleted. ACTIVE - The global secondary index is ready for use.
   */
  indexStatus?: IndexStatusAmazonDynamoDbGlobalTablesApi;
  /**
   * The maximum number of strongly consistent reads consumed per second before DynamoDB returns a
   * ThrottlingException.
   */
  provisionedReadCapacityUnits?: number;
  provisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  /**
   * The maximum number of writes consumed per second before DynamoDB returns a ThrottlingException.
   */
  provisionedWriteCapacityUnits?: number;
  provisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaGlobalSecondaryIndexSettingsDescriptionSchema: Schema<ReplicaGlobalSecondaryIndexSettingsDescription> =
  s.object<ReplicaGlobalSecondaryIndexSettingsDescription>(
    {
      indexName: s.string(),
      indexStatus: s.optional(s.lazy(() => indexStatusAmazonDynamoDbGlobalTablesApiSchema)),
      provisionedReadCapacityUnits: s.optional(s.int()),
      provisionedReadCapacityAutoScalingSettings: s.optional(
        s.lazy(() => autoScalingSettingsDescriptionSchema),
      ),
      provisionedWriteCapacityUnits: s.optional(s.int()),
      provisionedWriteCapacityAutoScalingSettings: s.optional(
        s.lazy(() => autoScalingSettingsDescriptionSchema),
      ),
      _keysMap: {
        indexName: "IndexName",
        indexStatus: "IndexStatus",
        provisionedReadCapacityUnits: "ProvisionedReadCapacityUnits",
        provisionedReadCapacityAutoScalingSettings: "ProvisionedReadCapacityAutoScalingSettings",
        provisionedWriteCapacityUnits: "ProvisionedWriteCapacityUnits",
        provisionedWriteCapacityAutoScalingSettings: "ProvisionedWriteCapacityAutoScalingSettings",
      },
    },
    { additionalProperties: s.json() },
  );
