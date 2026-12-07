import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates one of the settings synchronization modes for the global table replica: ENABLED:
 * Indicates that the settings synchronization mode for the global table replica is enabled.
 * DISABLED: Indicates that the settings synchronization mode for the global table replica is
 * disabled. ENABLED_WITH_OVERRIDES: This mode is set by default for a same account global table.
 * Indicates that certain global table settings can be overridden.
 */
export const GlobalTableSettingsReplicationModeReplicaDescription = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  EnabledWithOverrides: "ENABLED_WITH_OVERRIDES",
} as const;
export type GlobalTableSettingsReplicationModeReplicaDescription =
  | (typeof GlobalTableSettingsReplicationModeReplicaDescription)[keyof typeof GlobalTableSettingsReplicationModeReplicaDescription]
  | (string & {});

export const globalTableSettingsReplicationModeReplicaDescriptionSchema: EnumSchema<GlobalTableSettingsReplicationModeReplicaDescription> =
  s.enumOf<GlobalTableSettingsReplicationModeReplicaDescription>(
    GlobalTableSettingsReplicationModeReplicaDescription,
  );
