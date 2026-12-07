import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The conditions under which changes to this parameter can be applied. For example, requires-reboot
 * indicates that a new value for this parameter will only take effect if a node is rebooted.
 */
export const ChangeType = {
  Immediate: "IMMEDIATE",
  RequiresReboot: "REQUIRES_REBOOT",
} as const;
export type ChangeType = (typeof ChangeType)[keyof typeof ChangeType] | (string & {});

export const changeTypeSchema: EnumSchema<ChangeType> = s.enumOf<ChangeType>(ChangeType);
