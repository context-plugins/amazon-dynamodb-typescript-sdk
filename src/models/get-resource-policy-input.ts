import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourcePolicyInput = {
  /**
   * The Amazon Resource Name (ARN) of the DynamoDB resource to which the policy is attached. The
   * resources you can specify include tables and streams.
   */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePolicyInputSchema: Schema<GetResourcePolicyInput> = s.object<GetResourcePolicyInput>(
  {
    resourceArn: s.string(),
    _keysMap: {
      resourceArn: "ResourceArn",
    },
  },
  { additionalProperties: s.json() },
);
