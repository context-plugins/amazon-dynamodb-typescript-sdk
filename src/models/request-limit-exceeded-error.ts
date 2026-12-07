import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { throttlingReasonSchema, type ThrottlingReason } from "./throttling-reason.js";

export type RequestLimitExceededError = {
  message?: string;
  /**
   * A list of ThrottlingReason that provide detailed diagnostic information about why the request
   * was throttled.
   */
  throttlingReasons?: ThrottlingReason[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestLimitExceededErrorSchema: Schema<RequestLimitExceededError> =
  s.object<RequestLimitExceededError>(
    {
      message: s.optional(s.string()),
      throttlingReasons: s.optional(s.array(s.lazy(() => throttlingReasonSchema))),
      _keysMap: {
        throttlingReasons: "ThrottlingReasons",
      },
    },
    { additionalProperties: s.json() },
  );
