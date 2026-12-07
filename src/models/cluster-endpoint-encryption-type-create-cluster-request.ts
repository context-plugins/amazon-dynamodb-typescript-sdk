import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of encryption the cluster's endpoint should support. Values are: NONE for no encryption
 * TLS for Transport Layer Security
 */
export const ClusterEndpointEncryptionTypeCreateClusterRequest = {
  None: "NONE",
  Tls: "TLS",
} as const;
export type ClusterEndpointEncryptionTypeCreateClusterRequest =
  | (typeof ClusterEndpointEncryptionTypeCreateClusterRequest)[keyof typeof ClusterEndpointEncryptionTypeCreateClusterRequest]
  | (string & {});

export const clusterEndpointEncryptionTypeCreateClusterRequestSchema: EnumSchema<ClusterEndpointEncryptionTypeCreateClusterRequest> =
  s.enumOf<ClusterEndpointEncryptionTypeCreateClusterRequest>(
    ClusterEndpointEncryptionTypeCreateClusterRequest,
  );
