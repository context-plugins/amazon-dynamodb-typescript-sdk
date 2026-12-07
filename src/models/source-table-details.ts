import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingModeSchema, type BillingMode } from "./billing-mode.js";
import { keySchemaElementSchema, type KeySchemaElement } from "./key-schema-element.js";
import { onDemandThroughputSchema, type OnDemandThroughput } from "./on-demand-throughput.js";
import { provisionedThroughputSchema, type ProvisionedThroughput } from "./provisioned-throughput.js";

export type SourceTableDetails = {
  /** The name of the table for which the backup was created. */
  tableName: string;
  /** Unique identifier for the table for which the backup was created. */
  tableId: string;
  /** ARN of the table for which backup was created. */
  tableArn?: string;
  /** Size of the table in bytes. Note that this is an approximate value. */
  tableSizeBytes?: number;
  /** Schema of the table. */
  keySchema: KeySchemaElement[];
  /** Time when the source table was created. */
  tableCreationDateTime: Date;
  provisionedThroughput: ProvisionedThroughput;
  onDemandThroughput?: OnDemandThroughput;
  /** Number of items in the table. Note that this is an approximate value. */
  itemCount?: number;
  /**
   * Controls how you are charged for read and write throughput and how you manage capacity. This
   * setting can be changed later. PROVISIONED - Sets the read/write capacity mode to PROVISIONED.
   * We recommend using PROVISIONED for predictable workloads. PAY_PER_REQUEST - Sets the read/write
   * capacity mode to PAY_PER_REQUEST. We recommend using PAY_PER_REQUEST for unpredictable
   * workloads.
   */
  billingMode?: BillingMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceTableDetailsSchema: Schema<SourceTableDetails> = s.object<SourceTableDetails>(
  {
    tableName: s.string(),
    tableId: s.string(),
    tableArn: s.optional(s.string()),
    tableSizeBytes: s.optional(s.int()),
    keySchema: s.array(s.lazy(() => keySchemaElementSchema)),
    tableCreationDateTime: s.dateTime(),
    provisionedThroughput: provisionedThroughputSchema,
    onDemandThroughput: s.optional(s.lazy(() => onDemandThroughputSchema)),
    itemCount: s.optional(s.int()),
    billingMode: s.optional(s.lazy(() => billingModeSchema)),
    _keysMap: {
      tableName: "TableName",
      tableId: "TableId",
      tableArn: "TableArn",
      tableSizeBytes: "TableSizeBytes",
      keySchema: "KeySchema",
      tableCreationDateTime: "TableCreationDateTime",
      provisionedThroughput: "ProvisionedThroughput",
      onDemandThroughput: "OnDemandThroughput",
      itemCount: "ItemCount",
      billingMode: "BillingMode",
    },
  },
  { additionalProperties: s.json() },
);
