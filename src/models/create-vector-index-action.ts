import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  distanceFunctionCreateVectorIndexActionSchema,
  type DistanceFunctionCreateVectorIndexAction,
} from "./distance-function-create-vector-index-action.js";
import { projectionSchema, type Projection } from "./projection.js";
import { searchSchemaElementSchema, type SearchSchemaElement } from "./search-schema-element.js";
import {
  vectorAttributeDefinitionSchema,
  type VectorAttributeDefinition,
} from "./vector-attribute-definition.js";

export type CreateVectorIndexAction = {
  /** The name of the vector index. Must be unique within the table. */
  indexName: string;
  vectorAttribute: VectorAttributeDefinition;
  /** The partition key and inline filter attribute definitions for the vector index. */
  searchSchema?: SearchSchemaElement[];
  projection: Projection;
  /** The number of dimensions in each vector. */
  dimensions: number;
  /**
   * The distance function used to calculate similarity. Valid values: COSINE, EUCLIDEAN,
   * DOT_PRODUCT.
   */
  distanceFunction: DistanceFunctionCreateVectorIndexAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVectorIndexActionSchema: Schema<CreateVectorIndexAction> =
  s.object<CreateVectorIndexAction>(
    {
      indexName: s.string(),
      vectorAttribute: vectorAttributeDefinitionSchema,
      searchSchema: s.optional(s.array(s.lazy(() => searchSchemaElementSchema))),
      projection: projectionSchema,
      dimensions: s.int(),
      distanceFunction: distanceFunctionCreateVectorIndexActionSchema,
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
