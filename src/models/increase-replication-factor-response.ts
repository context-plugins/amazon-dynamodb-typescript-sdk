import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSchema, type Cluster } from "./cluster.js";

export type IncreaseReplicationFactorResponse = {
  cluster?: Cluster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const increaseReplicationFactorResponseSchema: Schema<IncreaseReplicationFactorResponse> =
  s.object<IncreaseReplicationFactorResponse>(
    {
      cluster: s.optional(s.lazy(() => clusterSchema)),
      _keysMap: {
        cluster: "Cluster",
      },
    },
    { additionalProperties: s.json() },
  );
