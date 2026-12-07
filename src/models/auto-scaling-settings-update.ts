import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoScalingPolicyUpdateSchema, type AutoScalingPolicyUpdate } from "./auto-scaling-policy-update.js";

export type AutoScalingSettingsUpdate = {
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
  /** Role ARN used for configuring auto scaling policy. */
  autoScalingRoleArn?: string;
  scalingPolicyUpdate?: AutoScalingPolicyUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingSettingsUpdateSchema: Schema<AutoScalingSettingsUpdate> =
  s.object<AutoScalingSettingsUpdate>(
    {
      minimumUnits: s.optional(s.int()),
      maximumUnits: s.optional(s.int()),
      autoScalingDisabled: s.optional(s.boolean()),
      autoScalingRoleArn: s.optional(s.string()),
      scalingPolicyUpdate: s.optional(s.lazy(() => autoScalingPolicyUpdateSchema)),
      _keysMap: {
        minimumUnits: "MinimumUnits",
        maximumUnits: "MaximumUnits",
        autoScalingDisabled: "AutoScalingDisabled",
        autoScalingRoleArn: "AutoScalingRoleArn",
        scalingPolicyUpdate: "ScalingPolicyUpdate",
      },
    },
    { additionalProperties: s.json() },
  );
