import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeDefinitionSchema, type AttributeDefinition } from "./attribute-definition.js";
import {
  billingModeAmazonDynamoDbExportsImportsApiSchema,
  type BillingModeAmazonDynamoDbExportsImportsApi,
} from "./billing-mode-amazon-dynamo-db-exports-imports-api.js";
import { globalSecondaryIndexSchema, type GlobalSecondaryIndex } from "./global-secondary-index.js";
import { keySchemaElementSchema, type KeySchemaElement } from "./key-schema-element.js";
import { onDemandThroughputSchema, type OnDemandThroughput } from "./on-demand-throughput.js";
import { provisionedThroughputSchema, type ProvisionedThroughput } from "./provisioned-throughput.js";
import { sseSpecificationSchema, type SseSpecification } from "./sse-specification.js";
import { vectorIndexSchema, type VectorIndex } from "./vector-index.js";

export type TableCreationParameters = {
  /** The name of the table created as part of the import operation. */
  tableName: string;
  /** The attributes of the table created as part of the import operation. */
  attributeDefinitions: AttributeDefinition[];
  /** The primary key and option sort key of the table created as part of the import operation. */
  keySchema: KeySchemaElement[];
  /** The billing mode for provisioning the table created as part of the import operation. */
  billingMode?: BillingModeAmazonDynamoDbExportsImportsApi;
  provisionedThroughput?: ProvisionedThroughput;
  onDemandThroughput?: OnDemandThroughput;
  sseSpecification?: SseSpecification;
  /**
   * The Global Secondary Indexes (GSI) of the table to be created as part of the import operation.
   */
  globalSecondaryIndexes?: GlobalSecondaryIndex[];
  /** The vector indexes of the table to be created as part of the import operation. */
  vectorIndexes?: VectorIndex[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableCreationParametersSchema: Schema<TableCreationParameters> =
  s.object<TableCreationParameters>(
    {
      tableName: s.string(),
      attributeDefinitions: s.array(s.lazy(() => attributeDefinitionSchema)),
      keySchema: s.array(s.lazy(() => keySchemaElementSchema)),
      billingMode: s.optional(s.lazy(() => billingModeAmazonDynamoDbExportsImportsApiSchema)),
      provisionedThroughput: s.optional(s.lazy(() => provisionedThroughputSchema)),
      onDemandThroughput: s.optional(s.lazy(() => onDemandThroughputSchema)),
      sseSpecification: s.optional(s.lazy(() => sseSpecificationSchema)),
      globalSecondaryIndexes: s.optional(s.array(s.lazy(() => globalSecondaryIndexSchema))),
      vectorIndexes: s.optional(s.array(s.lazy(() => vectorIndexSchema))),
      _keysMap: {
        tableName: "TableName",
        attributeDefinitions: "AttributeDefinitions",
        keySchema: "KeySchema",
        billingMode: "BillingMode",
        provisionedThroughput: "ProvisionedThroughput",
        onDemandThroughput: "OnDemandThroughput",
        sseSpecification: "SSESpecification",
        globalSecondaryIndexes: "GlobalSecondaryIndexes",
        vectorIndexes: "VectorIndexes",
      },
    },
    { additionalProperties: s.json() },
  );
