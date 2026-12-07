import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedNetworkType = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
  DualStack: "dual_stack",
} as const;
export type SupportedNetworkType =
  | (typeof SupportedNetworkType)[keyof typeof SupportedNetworkType]
  | (string & {});

export const supportedNetworkTypeSchema: EnumSchema<SupportedNetworkType> =
  s.enumOf<SupportedNetworkType>(SupportedNetworkType);
