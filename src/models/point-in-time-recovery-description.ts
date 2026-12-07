import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pointInTimeRecoveryStatusSchema,
  type PointInTimeRecoveryStatus,
} from "./point-in-time-recovery-status.js";

export type PointInTimeRecoveryDescription = {
  /**
   * The current state of point in time recovery: ENABLED - Point in time recovery is enabled.
   * DISABLED - Point in time recovery is disabled.
   */
  pointInTimeRecoveryStatus?: PointInTimeRecoveryStatus;
  /**
   * The number of preceding days for which continuous backups are taken and maintained. Your table
   * data is only recoverable to any point-in-time from within the configured recovery period. This
   * parameter is optional.
   */
  recoveryPeriodInDays?: number;
  /**
   * Specifies the earliest point in time you can restore your table to. You can restore your table
   * to any point in time during the last 35 days.
   */
  earliestRestorableDateTime?: Date;
  /** LatestRestorableDateTime is typically 5 minutes before the current time. */
  latestRestorableDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pointInTimeRecoveryDescriptionSchema: Schema<PointInTimeRecoveryDescription> =
  s.object<PointInTimeRecoveryDescription>(
    {
      pointInTimeRecoveryStatus: s.optional(s.lazy(() => pointInTimeRecoveryStatusSchema)),
      recoveryPeriodInDays: s.optional(s.int()),
      earliestRestorableDateTime: s.optional(s.dateTime()),
      latestRestorableDateTime: s.optional(s.dateTime()),
      _keysMap: {
        pointInTimeRecoveryStatus: "PointInTimeRecoveryStatus",
        recoveryPeriodInDays: "RecoveryPeriodInDays",
        earliestRestorableDateTime: "EarliestRestorableDateTime",
        latestRestorableDateTime: "LatestRestorableDateTime",
      },
    },
    { additionalProperties: s.json() },
  );
