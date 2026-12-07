import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceLinkedRoleNotFoundFaultError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLinkedRoleNotFoundFaultErrorSchema: Schema<ServiceLinkedRoleNotFoundFaultError> =
  s.object<ServiceLinkedRoleNotFoundFaultError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
