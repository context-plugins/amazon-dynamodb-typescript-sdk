import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeToLiveSpecificationSchema, type TimeToLiveSpecification } from "./time-to-live-specification.js";

export type UpdateTimeToLiveInput = {
  /**
   * The name of the table to be configured. You can also provide the Amazon Resource Name (ARN) of
   * the table in this parameter.
   */
  tableName: string;
  timeToLiveSpecification: TimeToLiveSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTimeToLiveInputSchema: Schema<UpdateTimeToLiveInput> = s.object<UpdateTimeToLiveInput>(
  {
    tableName: s.string(),
    timeToLiveSpecification: timeToLiveSpecificationSchema,
    _keysMap: {
      tableName: "TableName",
      timeToLiveSpecification: "TimeToLiveSpecification",
    },
  },
  { additionalProperties: s.json() },
);
