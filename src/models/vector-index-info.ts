import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { distanceFunctionSchema, type DistanceFunction } from "./distance-function.js";
import { projectionSchema, type Projection } from "./projection.js";
import { searchSchemaElementSchema, type SearchSchemaElement } from "./search-schema-element.js";
import {
  vectorAttributeDefinitionSchema,
  type VectorAttributeDefinition,
} from "./vector-attribute-definition.js";

export type VectorIndexInfo = {
  /** The name of the vector index. */
  indexName?: string;
  vectorAttribute?: VectorAttributeDefinition;
  /**
   * The search schema that defines partition key and inline filter attributes for the vector index.
   */
  searchSchema?: SearchSchemaElement[];
  projection?: Projection;
  /** The number of dimensions in each vector. */
  dimensions?: number;
  /** The distance function used to calculate similarity between vectors. */
  distanceFunction?: DistanceFunction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorIndexInfoSchema: Schema<VectorIndexInfo> = s.object<VectorIndexInfo>(
  {
    indexName: s.optional(s.string()),
    vectorAttribute: s.optional(s.lazy(() => vectorAttributeDefinitionSchema)),
    searchSchema: s.optional(s.array(s.lazy(() => searchSchemaElementSchema))),
    projection: s.optional(s.lazy(() => projectionSchema)),
    dimensions: s.optional(s.int()),
    distanceFunction: s.optional(s.lazy(() => distanceFunctionSchema)),
    _keysMap: {
      indexName: "IndexName",
      vectorAttribute: "VectorAttribute",
      searchSchema: "SearchSchema",
      projection: "Projection",
      dimensions: "Dimensions",
      distanceFunction: "DistanceFunction",
    },
  },
  { additionalProperties: s.json() },
);
