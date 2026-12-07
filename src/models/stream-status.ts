import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the current status of the stream: ENABLING - Streams is currently being enabled on the
 * DynamoDB table. ENABLED - the stream is enabled. DISABLING - Streams is currently being disabled
 * on the DynamoDB table. DISABLED - the stream is disabled.
 */
export const StreamStatus = {
  Enabling: "ENABLING",
  Enabled: "ENABLED",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
} as const;
export type StreamStatus = (typeof StreamStatus)[keyof typeof StreamStatus] | (string & {});

export const streamStatusSchema: EnumSchema<StreamStatus> = s.enumOf<StreamStatus>(StreamStatus);
