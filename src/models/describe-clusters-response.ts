import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterSchema, type Cluster } from "./cluster.js";

export type DescribeClustersResponse = {
  /** Provides an identifier to allow retrieval of paginated results. */
  nextToken?: string;
  /** The descriptions of your DAX clusters, in response to a DescribeClusters request. */
  clusters?: Cluster[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClustersResponseSchema: Schema<DescribeClustersResponse> =
  s.object<DescribeClustersResponse>(
    {
      nextToken: s.optional(s.string()),
      clusters: s.optional(s.array(s.lazy(() => clusterSchema))),
      _keysMap: {
        nextToken: "NextToken",
        clusters: "Clusters",
      },
    },
    { additionalProperties: s.json() },
  );
