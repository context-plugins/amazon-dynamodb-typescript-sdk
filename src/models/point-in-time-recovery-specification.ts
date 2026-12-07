import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PointInTimeRecoverySpecification = {
  /**
   * Indicates whether point in time recovery is enabled (true) or disabled (false) on the table.
   */
  pointInTimeRecoveryEnabled: boolean;
  /**
   * The number of preceding days for which continuous backups are taken and maintained. Your table
   * data is only recoverable to any point-in-time from within the configured recovery period. This
   * parameter is optional. If no value is provided, the value will default to 35.
   */
  recoveryPeriodInDays?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pointInTimeRecoverySpecificationSchema: Schema<PointInTimeRecoverySpecification> =
  s.object<PointInTimeRecoverySpecification>(
    {
      pointInTimeRecoveryEnabled: s.boolean(),
      recoveryPeriodInDays: s.optional(s.int()),
      _keysMap: {
        pointInTimeRecoveryEnabled: "PointInTimeRecoveryEnabled",
        recoveryPeriodInDays: "RecoveryPeriodInDays",
      },
    },
    { additionalProperties: s.json() },
  );
