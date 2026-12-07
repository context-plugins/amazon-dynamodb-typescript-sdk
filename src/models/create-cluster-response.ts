import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSchema, type Cluster } from "./cluster.js";

export type CreateClusterResponse = {
  cluster?: Cluster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createClusterResponseSchema: Schema<CreateClusterResponse> = s.object<CreateClusterResponse>(
  {
    cluster: s.optional(s.lazy(() => clusterSchema)),
    _keysMap: {
      cluster: "Cluster",
    },
  },
  { additionalProperties: s.json() },
);
