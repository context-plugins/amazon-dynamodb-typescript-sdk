import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { continuousBackupsStatusSchema, type ContinuousBackupsStatus } from "./continuous-backups-status.js";
import {
  pointInTimeRecoveryDescriptionSchema,
  type PointInTimeRecoveryDescription,
} from "./point-in-time-recovery-description.js";

export type ContinuousBackupsDescription = {
  /** ContinuousBackupsStatus can be one of the following states: ENABLED, DISABLED */
  continuousBackupsStatus: ContinuousBackupsStatus;
  pointInTimeRecoveryDescription?: PointInTimeRecoveryDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const continuousBackupsDescriptionSchema: Schema<ContinuousBackupsDescription> =
  s.object<ContinuousBackupsDescription>(
    {
      continuousBackupsStatus: continuousBackupsStatusSchema,
      pointInTimeRecoveryDescription: s.optional(s.lazy(() => pointInTimeRecoveryDescriptionSchema)),
      _keysMap: {
        continuousBackupsStatus: "ContinuousBackupsStatus",
        pointInTimeRecoveryDescription: "PointInTimeRecoveryDescription",
      },
    },
    { additionalProperties: s.json() },
  );
