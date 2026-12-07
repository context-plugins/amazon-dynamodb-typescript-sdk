import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of point in time recovery: ENABLED - Point in time recovery is enabled.
 * DISABLED - Point in time recovery is disabled.
 */
export const PointInTimeRecoveryStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type PointInTimeRecoveryStatus =
  | (typeof PointInTimeRecoveryStatus)[keyof typeof PointInTimeRecoveryStatus]
  | (string & {});

export const pointInTimeRecoveryStatusSchema: EnumSchema<PointInTimeRecoveryStatus> =
  s.enumOf<PointInTimeRecoveryStatus>(PointInTimeRecoveryStatus);
