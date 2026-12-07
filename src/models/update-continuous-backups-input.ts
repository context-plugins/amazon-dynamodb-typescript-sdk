import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pointInTimeRecoverySpecificationSchema,
  type PointInTimeRecoverySpecification,
} from "./point-in-time-recovery-specification.js";

export type UpdateContinuousBackupsInput = {
  /**
   * The name of the table. You can also provide the Amazon Resource Name (ARN) of the table in this
   * parameter.
   */
  tableName: string;
  pointInTimeRecoverySpecification: PointInTimeRecoverySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContinuousBackupsInputSchema: Schema<UpdateContinuousBackupsInput> =
  s.object<UpdateContinuousBackupsInput>(
    {
      tableName: s.string(),
      pointInTimeRecoverySpecification: pointInTimeRecoverySpecificationSchema,
      _keysMap: {
        tableName: "TableName",
        pointInTimeRecoverySpecification: "PointInTimeRecoverySpecification",
      },
    },
    { additionalProperties: s.json() },
  );
