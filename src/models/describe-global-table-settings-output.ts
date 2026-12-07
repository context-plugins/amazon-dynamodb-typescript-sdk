import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicaSettingsDescriptionSchema,
  type ReplicaSettingsDescription,
} from "./replica-settings-description.js";

export type DescribeGlobalTableSettingsOutput = {
  /** The name of the global table. */
  globalTableName?: string;
  /** The Region-specific settings for the global table. */
  replicaSettings?: ReplicaSettingsDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGlobalTableSettingsOutputSchema: Schema<DescribeGlobalTableSettingsOutput> =
  s.object<DescribeGlobalTableSettingsOutput>(
    {
      globalTableName: s.optional(s.string()),
      replicaSettings: s.optional(s.array(s.lazy(() => replicaSettingsDescriptionSchema))),
      _keysMap: {
        globalTableName: "GlobalTableName",
        replicaSettings: "ReplicaSettings",
      },
    },
    { additionalProperties: s.json() },
  );
