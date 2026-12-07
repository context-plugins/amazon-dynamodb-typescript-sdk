import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Represents the current state of server-side encryption. The only supported values are: ENABLED -
 * Server-side encryption is enabled. UPDATING - Server-side encryption is being updated.
 */
export const StatusSseDescription = {
  Enabling: "ENABLING",
  Enabled: "ENABLED",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
  Updating: "UPDATING",
} as const;
export type StatusSseDescription =
  | (typeof StatusSseDescription)[keyof typeof StatusSseDescription]
  | (string & {});

export const statusSseDescriptionSchema: EnumSchema<StatusSseDescription> =
  s.enumOf<StatusSseDescription>(StatusSseDescription);
