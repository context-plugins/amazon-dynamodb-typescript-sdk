import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceLinkedRoleNotFoundFault = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLinkedRoleNotFoundFaultSchema: Schema<ServiceLinkedRoleNotFoundFault> =
  s.object<ServiceLinkedRoleNotFoundFault>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
