import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema,
  type AutoScalingTargetTrackingScalingPolicyConfigurationDescription,
} from "./auto-scaling-target-tracking-scaling-policy-configuration-description.js";

export type AutoScalingPolicyDescription = {
  /** The name of the scaling policy. */
  policyName?: string;
  targetTrackingScalingPolicyConfiguration?: AutoScalingTargetTrackingScalingPolicyConfigurationDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingPolicyDescriptionSchema: Schema<AutoScalingPolicyDescription> =
  s.object<AutoScalingPolicyDescription>(
    {
      policyName: s.optional(s.string()),
      targetTrackingScalingPolicyConfiguration: s.optional(
        s.lazy(() => autoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema),
      ),
      _keysMap: {
        policyName: "PolicyName",
        targetTrackingScalingPolicyConfiguration: "TargetTrackingScalingPolicyConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
