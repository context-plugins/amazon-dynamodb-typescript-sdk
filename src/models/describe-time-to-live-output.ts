import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeToLiveDescriptionSchema, type TimeToLiveDescription } from "./time-to-live-description.js";

export type DescribeTimeToLiveOutput = {
  timeToLiveDescription?: TimeToLiveDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTimeToLiveOutputSchema: Schema<DescribeTimeToLiveOutput> =
  s.object<DescribeTimeToLiveOutput>(
    {
      timeToLiveDescription: s.optional(s.lazy(() => timeToLiveDescriptionSchema)),
      _keysMap: {
        timeToLiveDescription: "TimeToLiveDescription",
      },
    },
    { additionalProperties: s.json() },
  );
