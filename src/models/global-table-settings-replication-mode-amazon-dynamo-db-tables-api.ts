import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls the settings synchronization mode for the global table. For multi-account global tables,
 * this parameter is required and the only supported value is ENABLED. For same-account global
 * tables, this parameter is set to ENABLED_WITH_OVERRIDES.
 */
export const GlobalTableSettingsReplicationModeAmazonDynamoDbTablesApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  EnabledWithOverrides: "ENABLED_WITH_OVERRIDES",
} as const;
export type GlobalTableSettingsReplicationModeAmazonDynamoDbTablesApi =
  | (typeof GlobalTableSettingsReplicationModeAmazonDynamoDbTablesApi)[keyof typeof GlobalTableSettingsReplicationModeAmazonDynamoDbTablesApi]
  | (string & {});

export const globalTableSettingsReplicationModeAmazonDynamoDbTablesApiSchema: EnumSchema<GlobalTableSettingsReplicationModeAmazonDynamoDbTablesApi> =
  s.enumOf<GlobalTableSettingsReplicationModeAmazonDynamoDbTablesApi>(
    GlobalTableSettingsReplicationModeAmazonDynamoDbTablesApi,
  );
