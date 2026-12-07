import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingPolicyDescriptionSchema,
  type AutoScalingPolicyDescription,
} from "./auto-scaling-policy-description.js";

export type AutoScalingSettingsDescription = {
  /**
   * The minimum capacity units that a global table or global secondary index should be scaled down
   * to.
   */
  minimumUnits?: number;
  /**
   * The maximum capacity units that a global table or global secondary index should be scaled up
   * to.
   */
  maximumUnits?: number;
  /** Disabled auto scaling for this global table or global secondary index. */
  autoScalingDisabled?: boolean;
  /** Role ARN used for configuring the auto scaling policy. */
  autoScalingRoleArn?: string;
  /** Information about the scaling policies. */
  scalingPolicies?: AutoScalingPolicyDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingSettingsDescriptionSchema: Schema<AutoScalingSettingsDescription> =
  s.object<AutoScalingSettingsDescription>(
    {
      minimumUnits: s.optional(s.int()),
      maximumUnits: s.optional(s.int()),
      autoScalingDisabled: s.optional(s.boolean()),
      autoScalingRoleArn: s.optional(s.string()),
      scalingPolicies: s.optional(s.array(s.lazy(() => autoScalingPolicyDescriptionSchema))),
      _keysMap: {
        minimumUnits: "MinimumUnits",
        maximumUnits: "MaximumUnits",
        autoScalingDisabled: "AutoScalingDisabled",
        autoScalingRoleArn: "AutoScalingRoleArn",
        scalingPolicies: "ScalingPolicies",
      },
    },
    { additionalProperties: s.json() },
  );
