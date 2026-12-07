import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  distanceFunctionVectorIndexSchema,
  type DistanceFunctionVectorIndex,
} from "./distance-function-vector-index.js";
import { projectionSchema, type Projection } from "./projection.js";
import { searchSchemaElementSchema, type SearchSchemaElement } from "./search-schema-element.js";
import {
  vectorAttributeDefinitionSchema,
  type VectorAttributeDefinition,
} from "./vector-attribute-definition.js";

export type VectorIndex = {
  /** The name of the vector index. */
  indexName: string;
  vectorAttribute: VectorAttributeDefinition;
  /**
   * The search schema that defines partition key and inline filter attributes for the vector index.
   */
  searchSchema?: SearchSchemaElement[];
  projection: Projection;
  /** The number of dimensions in each vector. */
  dimensions: number;
  /**
   * The distance function used to calculate similarity between vectors. Valid values: COSINE,
   * EUCLIDEAN, DOT_PRODUCT.
   */
  distanceFunction: DistanceFunctionVectorIndex;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorIndexSchema: Schema<VectorIndex> = s.object<VectorIndex>(
  {
    indexName: s.string(),
    vectorAttribute: vectorAttributeDefinitionSchema,
    searchSchema: s.optional(s.array(s.lazy(() => searchSchemaElementSchema))),
    projection: projectionSchema,
    dimensions: s.int(),
    distanceFunction: distanceFunctionVectorIndexSchema,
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
