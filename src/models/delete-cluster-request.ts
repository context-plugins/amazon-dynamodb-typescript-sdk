import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteClusterRequest = {
  /** The name of the cluster to be deleted. */
  clusterName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteClusterRequestSchema: Schema<DeleteClusterRequest> = s.object<DeleteClusterRequest>(
  {
    clusterName: s.string(),
    _keysMap: {
      clusterName: "ClusterName",
    },
  },
  { additionalProperties: s.json() },
);
