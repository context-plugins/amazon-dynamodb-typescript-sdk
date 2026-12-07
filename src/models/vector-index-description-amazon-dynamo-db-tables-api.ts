import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  distanceFunctionVectorIndexDescriptionSchema,
  type DistanceFunctionVectorIndexDescription,
} from "./distance-function-vector-index-description.js";
import {
  indexStatusVectorIndexDescriptionSchema,
  type IndexStatusVectorIndexDescription,
} from "./index-status-vector-index-description.js";
import { projectionSchema, type Projection } from "./projection.js";
import { searchSchemaElementSchema, type SearchSchemaElement } from "./search-schema-element.js";
import {
  vectorAttributeDefinitionSchema,
  type VectorAttributeDefinition,
} from "./vector-attribute-definition.js";

export type VectorIndexDescriptionAmazonDynamoDbTablesApi = {
  /** The name of the vector index. */
  indexName?: string;
  /**
   * The search schema that defines partition key and inline filter attributes for the vector index.
   */
  searchSchema?: SearchSchemaElement[];
  projection?: Projection;
  vectorAttribute?: VectorAttributeDefinition;
  /** The number of dimensions in each vector. */
  dimensions?: number;
  /** The distance function used to calculate similarity between vectors. */
  distanceFunction?: DistanceFunctionVectorIndexDescription;
  /**
   * The current state of the vector index: CREATING - The index is being created. ACTIVE - The
   * index is ready for use. DELETING - The index is being deleted.
   */
  indexStatus?: IndexStatusVectorIndexDescription;
  /**
   * Specifies whether the index is currently backfilling. During backfill, SearchVectors operations
   * might return incomplete results.
   */
  backfilling?: boolean;
  /**
   * The total size of the vector index, in bytes. Amazon DynamoDB updates this value approximately
   * every six hours. Recent changes might not be reflected in this value.
   */
  indexSizeBytes?: number;
  /**
   * The number of items indexed in the vector index. Amazon DynamoDB updates this value
   * approximately every six hours. Recent changes might not be reflected in this value.
   */
  itemCount?: number;
  /** The Amazon Resource Name (ARN) that uniquely identifies the vector index. */
  indexArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorIndexDescriptionAmazonDynamoDbTablesApiSchema: Schema<VectorIndexDescriptionAmazonDynamoDbTablesApi> =
  s.object<VectorIndexDescriptionAmazonDynamoDbTablesApi>(
    {
      indexName: s.optional(s.string()),
      searchSchema: s.optional(s.array(s.lazy(() => searchSchemaElementSchema))),
      projection: s.optional(s.lazy(() => projectionSchema)),
      vectorAttribute: s.optional(s.lazy(() => vectorAttributeDefinitionSchema)),
      dimensions: s.optional(s.int()),
      distanceFunction: s.optional(s.lazy(() => distanceFunctionVectorIndexDescriptionSchema)),
      indexStatus: s.optional(s.lazy(() => indexStatusVectorIndexDescriptionSchema)),
      backfilling: s.optional(s.boolean()),
      indexSizeBytes: s.optional(s.int()),
      itemCount: s.optional(s.int()),
      indexArn: s.optional(s.string()),
      _keysMap: {
        indexName: "IndexName",
        searchSchema: "SearchSchema",
        projection: "Projection",
        vectorAttribute: "VectorAttribute",
        dimensions: "Dimensions",
        distanceFunction: "DistanceFunction",
        indexStatus: "IndexStatus",
        backfilling: "Backfilling",
        indexSizeBytes: "IndexSizeBytes",
        itemCount: "ItemCount",
        indexArn: "IndexArn",
      },
    },
    { additionalProperties: s.json() },
  );
