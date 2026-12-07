import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeDefinitionSchema, type AttributeDefinition } from "./attribute-definition.js";
import {
  billingModeCreateTableInputSchema,
  type BillingModeCreateTableInput,
} from "./billing-mode-create-table-input.js";
import { globalSecondaryIndexSchema, type GlobalSecondaryIndex } from "./global-secondary-index.js";
import {
  globalTableSettingsReplicationModeAmazonDynamoDbTablesApiSchema,
  type GlobalTableSettingsReplicationModeAmazonDynamoDbTablesApi,
} from "./global-table-settings-replication-mode-amazon-dynamo-db-tables-api.js";
import { keySchemaElementSchema, type KeySchemaElement } from "./key-schema-element.js";
import { localSecondaryIndexSchema, type LocalSecondaryIndex } from "./local-secondary-index.js";
import { onDemandThroughputSchema, type OnDemandThroughput } from "./on-demand-throughput.js";
import { provisionedThroughputSchema, type ProvisionedThroughput } from "./provisioned-throughput.js";
import { sseSpecificationSchema, type SseSpecification } from "./sse-specification.js";
import { streamSpecificationSchema, type StreamSpecification } from "./stream-specification.js";
import {
  tableClassAmazonDynamoDbTablesApiSchema,
  type TableClassAmazonDynamoDbTablesApi,
} from "./table-class-amazon-dynamo-db-tables-api.js";
import { tagSchema, type Tag } from "./tag.js";
import { vectorIndexSchema, type VectorIndex } from "./vector-index.js";
import { warmThroughputSchema, type WarmThroughput } from "./warm-throughput.js";

export type CreateTableInput = {
  /** An array of attributes that describe the key schema for the table and indexes. */
  attributeDefinitions?: AttributeDefinition[];
  /**
   * The name of the table to create. You can also provide the Amazon Resource Name (ARN) of the
   * table in this parameter.
   */
  tableName: string;
  /**
   * Specifies the attributes that make up the primary key for a table or an index. The attributes
   * in KeySchema must also be defined in the AttributeDefinitions array. For more information, see
   * Data Model in the Amazon DynamoDB Developer Guide. Each KeySchemaElement in the array is
   * composed of: AttributeName - The name of this key attribute. KeyType - The role that the key
   * attribute will assume: HASH - partition key RANGE - sort key The partition key of an item is
   * also known as its hash attribute. The term "hash attribute" derives from the DynamoDB usage of
   * an internal hash function to evenly distr
   */
  keySchema?: KeySchemaElement[];
  /**
   * One or more local secondary indexes (the maximum is 5) to be created on the table. Each index
   * is scoped to a given partition key value. There is a 10 GB size limit per partition key value;
   * otherwise, the size of a local secondary index is unconstrained. Each local secondary index in
   * the array includes the following: IndexName - The name of the local secondary index. Must be
   * unique only for this table. KeySchema - Specifies the key schema for the local secondary index.
   * The key schema must begin with the same partition key as the table. Projection - Specifies
   * attributes that are copied (projecte
   */
  localSecondaryIndexes?: LocalSecondaryIndex[];
  /**
   * One or more global secondary indexes (the maximum is 20) to be created on the table. Each
   * global secondary index in the array includes the following: IndexName - The name of the global
   * secondary index. Must be unique only for this table. KeySchema - Specifies the key schema for
   * the global secondary index. Each global secondary index supports up to 4 partition keys and up
   * to 4 sort keys. Projection - Specifies attributes that are copied (projected) from the table
   * into the index. These are in addition to the primary key attributes and index key attributes,
   * which are automatically projected. Each
   */
  globalSecondaryIndexes?: GlobalSecondaryIndex[];
  /**
   * Controls how you are charged for read and write throughput and how you manage capacity. This
   * setting can be changed later. PAY_PER_REQUEST - We recommend using PAY_PER_REQUEST for most
   * DynamoDB workloads. PAY_PER_REQUEST sets the billing mode to On-demand capacity mode.
   * PROVISIONED - We recommend using PROVISIONED for steady workloads with predictable growth where
   * capacity requirements can be reliably forecasted. PROVISIONED sets the billing mode to
   * Provisioned capacity mode.
   */
  billingMode?: BillingModeCreateTableInput;
  provisionedThroughput?: ProvisionedThroughput;
  streamSpecification?: StreamSpecification;
  sseSpecification?: SseSpecification;
  /**
   * A list of key-value pairs to label the table. For more information, see Tagging for DynamoDB.
   */
  tags?: Tag[];
  /** The table class of the new table. Valid values are STANDARD and STANDARD_INFREQUENT_ACCESS. */
  tableClass?: TableClassAmazonDynamoDbTablesApi;
  /**
   * Indicates whether deletion protection is to be enabled (true) or disabled (false) on the table.
   */
  deletionProtectionEnabled?: boolean;
  warmThroughput?: WarmThroughput;
  /**
   * An Amazon Web Services resource-based policy document in JSON format that will be attached to
   * the table. When you attach a resource-based policy while creating a table, the policy
   * application is strongly consistent. The maximum size supported for a resource-based policy
   * document is 20 KB. DynamoDB counts whitespaces when calculating the size of a policy against
   * this limit. For a full list of all considerations that apply for resource-based policies, see
   * Resource-based policy considerations. You need to specify the CreateTable and PutResourcePolicy
   * IAM actions for authorizing a user to create a
   */
  resourcePolicy?: string;
  onDemandThroughput?: OnDemandThroughput;
  /**
   * The Amazon Resource Name (ARN) of the source table used for the creation of a multi-account
   * global table.
   */
  globalTableSourceArn?: string;
  /**
   * Controls the settings synchronization mode for the global table. For multi-account global
   * tables, this parameter is required and the only supported value is ENABLED. For same-account
   * global tables, this parameter is set to ENABLED_WITH_OVERRIDES.
   */
  globalTableSettingsReplicationMode?: GlobalTableSettingsReplicationModeAmazonDynamoDbTablesApi;
  /**
   * One or more vector indexes to be created on the table. Each vector index enables similarity
   * search on a vector attribute. Each element in the list consists of: IndexName - The name of the
   * vector index. Must be unique within the table. VectorAttribute - The attribute that contains
   * vector embeddings. If multiple vector indexes reference the same attribute, they must all use
   * the same number of dimensions. Dimensions - The number of dimensions in each vector.
   * DistanceFunction - The distance function used to calculate similarity. Valid values: COSINE,
   * EUCLIDEAN, DOT_PRODUCT. Projection - Specifies
   */
  vectorIndexes?: VectorIndex[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTableInputSchema: Schema<CreateTableInput> = s.object<CreateTableInput>(
  {
    attributeDefinitions: s.optional(s.array(s.lazy(() => attributeDefinitionSchema))),
    tableName: s.string(),
    keySchema: s.optional(s.array(s.lazy(() => keySchemaElementSchema))),
    localSecondaryIndexes: s.optional(s.array(s.lazy(() => localSecondaryIndexSchema))),
    globalSecondaryIndexes: s.optional(s.array(s.lazy(() => globalSecondaryIndexSchema))),
    billingMode: s.optional(s.lazy(() => billingModeCreateTableInputSchema)),
    provisionedThroughput: s.optional(s.lazy(() => provisionedThroughputSchema)),
    streamSpecification: s.optional(s.lazy(() => streamSpecificationSchema)),
    sseSpecification: s.optional(s.lazy(() => sseSpecificationSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    tableClass: s.optional(s.lazy(() => tableClassAmazonDynamoDbTablesApiSchema)),
    deletionProtectionEnabled: s.optional(s.boolean()),
    warmThroughput: s.optional(s.lazy(() => warmThroughputSchema)),
    resourcePolicy: s.optional(s.string()),
    onDemandThroughput: s.optional(s.lazy(() => onDemandThroughputSchema)),
    globalTableSourceArn: s.optional(s.string()),
    globalTableSettingsReplicationMode: s.optional(
      s.lazy(() => globalTableSettingsReplicationModeAmazonDynamoDbTablesApiSchema),
    ),
    vectorIndexes: s.optional(s.array(s.lazy(() => vectorIndexSchema))),
    _keysMap: {
      attributeDefinitions: "AttributeDefinitions",
      tableName: "TableName",
      keySchema: "KeySchema",
      localSecondaryIndexes: "LocalSecondaryIndexes",
      globalSecondaryIndexes: "GlobalSecondaryIndexes",
      billingMode: "BillingMode",
      provisionedThroughput: "ProvisionedThroughput",
      streamSpecification: "StreamSpecification",
      sseSpecification: "SSESpecification",
      tags: "Tags",
      tableClass: "TableClass",
      deletionProtectionEnabled: "DeletionProtectionEnabled",
      warmThroughput: "WarmThroughput",
      resourcePolicy: "ResourcePolicy",
      onDemandThroughput: "OnDemandThroughput",
      globalTableSourceArn: "GlobalTableSourceArn",
      globalTableSettingsReplicationMode: "GlobalTableSettingsReplicationMode",
      vectorIndexes: "VectorIndexes",
    },
  },
  { additionalProperties: s.json() },
);
