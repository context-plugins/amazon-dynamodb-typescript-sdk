import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamDescriptionSchema, type StreamDescription } from "./stream-description.js";

export type DescribeStreamOutput = {
  streamDescription?: StreamDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStreamOutputSchema: Schema<DescribeStreamOutput> = s.object<DescribeStreamOutput>(
  {
    streamDescription: s.optional(s.lazy(() => streamDescriptionSchema)),
    _keysMap: {
      streamDescription: "StreamDescription",
    },
  },
  { additionalProperties: s.json() },
);
