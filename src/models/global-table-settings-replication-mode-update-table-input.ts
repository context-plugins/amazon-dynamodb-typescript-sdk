import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls the settings replication mode for a global table replica. This attribute can be defined
 * using UpdateTable operation only on a regional table with values: ENABLED: Defines settings
 * replication on a regional table to be used as a source table for creating Multi-Account Global
 * Table. DISABLED: Remove settings replication on a regional table. Settings replication needs to
 * be defined to ENABLED again in order to create a Multi-Account Global Table using this table.
 */
export const GlobalTableSettingsReplicationModeUpdateTableInput = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  EnabledWithOverrides: "ENABLED_WITH_OVERRIDES",
} as const;
export type GlobalTableSettingsReplicationModeUpdateTableInput =
  | (typeof GlobalTableSettingsReplicationModeUpdateTableInput)[keyof typeof GlobalTableSettingsReplicationModeUpdateTableInput]
  | (string & {});

export const globalTableSettingsReplicationModeUpdateTableInputSchema: EnumSchema<GlobalTableSettingsReplicationModeUpdateTableInput> =
  s.enumOf<GlobalTableSettingsReplicationModeUpdateTableInput>(
    GlobalTableSettingsReplicationModeUpdateTableInput,
  );
