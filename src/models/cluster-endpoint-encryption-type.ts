import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of encryption supported by the cluster's endpoint. Values are: NONE for no encryption
 * TLS for Transport Layer Security
 */
export const ClusterEndpointEncryptionType = {
  None: "NONE",
  Tls: "TLS",
} as const;
export type ClusterEndpointEncryptionType =
  | (typeof ClusterEndpointEncryptionType)[keyof typeof ClusterEndpointEncryptionType]
  | (string & {});

export const clusterEndpointEncryptionTypeSchema: EnumSchema<ClusterEndpointEncryptionType> =
  s.enumOf<ClusterEndpointEncryptionType>(ClusterEndpointEncryptionType);
