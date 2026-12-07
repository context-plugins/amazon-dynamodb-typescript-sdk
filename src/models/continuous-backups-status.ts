import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** ContinuousBackupsStatus can be one of the following states: ENABLED, DISABLED */
export const ContinuousBackupsStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ContinuousBackupsStatus =
  | (typeof ContinuousBackupsStatus)[keyof typeof ContinuousBackupsStatus]
  | (string & {});

export const continuousBackupsStatusSchema: EnumSchema<ContinuousBackupsStatus> =
  s.enumOf<ContinuousBackupsStatus>(ContinuousBackupsStatus);
