import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeToLiveSpecificationSchema, type TimeToLiveSpecification } from "./time-to-live-specification.js";

export type UpdateTimeToLiveOutput = {
  timeToLiveSpecification?: TimeToLiveSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTimeToLiveOutputSchema: Schema<UpdateTimeToLiveOutput> = s.object<UpdateTimeToLiveOutput>(
  {
    timeToLiveSpecification: s.optional(s.lazy(() => timeToLiveSpecificationSchema)),
    _keysMap: {
      timeToLiveSpecification: "TimeToLiveSpecification",
    },
  },
  { additionalProperties: s.json() },
);
