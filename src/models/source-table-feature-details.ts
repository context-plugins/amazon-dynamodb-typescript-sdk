import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  globalSecondaryIndexInfoSchema,
  type GlobalSecondaryIndexInfo,
} from "./global-secondary-index-info.js";
import { localSecondaryIndexInfoSchema, type LocalSecondaryIndexInfo } from "./local-secondary-index-info.js";
import { sseDescriptionSchema, type SseDescription } from "./sse-description.js";
import { streamSpecificationSchema, type StreamSpecification } from "./stream-specification.js";
import { timeToLiveDescriptionSchema, type TimeToLiveDescription } from "./time-to-live-description.js";
import { vectorIndexInfoSchema, type VectorIndexInfo } from "./vector-index-info.js";

export type SourceTableFeatureDetails = {
  /**
   * Represents the LSI properties for the table when the backup was created. It includes the
   * IndexName, KeySchema and Projection for the LSIs on the table at the time of backup.
   */
  localSecondaryIndexes?: LocalSecondaryIndexInfo[];
  /**
   * Represents the GSI properties for the table when the backup was created. It includes the
   * IndexName, KeySchema, Projection, and ProvisionedThroughput for the GSIs on the table at the
   * time of backup.
   */
  globalSecondaryIndexes?: GlobalSecondaryIndexInfo[];
  streamDescription?: StreamSpecification;
  timeToLiveDescription?: TimeToLiveDescription;
  sseDescription?: SseDescription;
  /**
   * The vector index properties for the table at the time the backup was created, including the
   * index name, vector attribute, dimensions, distance function, search schema, and projection.
   */
  vectorIndexes?: VectorIndexInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceTableFeatureDetailsSchema: Schema<SourceTableFeatureDetails> =
  s.object<SourceTableFeatureDetails>(
    {
      localSecondaryIndexes: s.optional(s.array(s.lazy(() => localSecondaryIndexInfoSchema))),
      globalSecondaryIndexes: s.optional(s.array(s.lazy(() => globalSecondaryIndexInfoSchema))),
      streamDescription: s.optional(s.lazy(() => streamSpecificationSchema)),
      timeToLiveDescription: s.optional(s.lazy(() => timeToLiveDescriptionSchema)),
      sseDescription: s.optional(s.lazy(() => sseDescriptionSchema)),
      vectorIndexes: s.optional(s.array(s.lazy(() => vectorIndexInfoSchema))),
      _keysMap: {
        localSecondaryIndexes: "LocalSecondaryIndexes",
        globalSecondaryIndexes: "GlobalSecondaryIndexes",
        streamDescription: "StreamDescription",
        timeToLiveDescription: "TimeToLiveDescription",
        sseDescription: "SSEDescription",
        vectorIndexes: "VectorIndexes",
      },
    },
    { additionalProperties: s.json() },
  );
