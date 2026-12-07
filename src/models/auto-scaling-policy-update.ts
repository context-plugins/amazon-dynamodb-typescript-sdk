import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema,
  type AutoScalingTargetTrackingScalingPolicyConfigurationUpdate,
} from "./auto-scaling-target-tracking-scaling-policy-configuration-update.js";

export type AutoScalingPolicyUpdate = {
  /** The name of the scaling policy. */
  policyName?: string;
  targetTrackingScalingPolicyConfiguration: AutoScalingTargetTrackingScalingPolicyConfigurationUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingPolicyUpdateSchema: Schema<AutoScalingPolicyUpdate> =
  s.object<AutoScalingPolicyUpdate>(
    {
      policyName: s.optional(s.string()),
      targetTrackingScalingPolicyConfiguration:
        autoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema,
      _keysMap: {
        policyName: "PolicyName",
        targetTrackingScalingPolicyConfiguration: "TargetTrackingScalingPolicyConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
