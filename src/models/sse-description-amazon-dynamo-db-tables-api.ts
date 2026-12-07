import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sseTypeSchema, type SseType } from "./sse-type.js";
import { statusSseDescriptionSchema, type StatusSseDescription } from "./status-sse-description.js";

export type SseDescriptionAmazonDynamoDbTablesApi = {
  /**
   * Represents the current state of server-side encryption. The only supported values are: ENABLED
   * - Server-side encryption is enabled. UPDATING - Server-side encryption is being updated.
   */
  status?: StatusSseDescription;
  /**
   * Server-side encryption type. The only supported value is: KMS - Server-side encryption that
   * uses Key Management Service. The key is stored in your account and is managed by KMS (KMS
   * charges apply).
   */
  sseType?: SseType;
  /** The KMS key ARN used for the KMS encryption. */
  kmsMasterKeyArn?: string;
  /**
   * Indicates the time, in UNIX epoch date format, when DynamoDB detected that the table's KMS key
   * was inaccessible. This attribute will automatically be cleared when DynamoDB detects that the
   * table's KMS key is accessible again. DynamoDB will initiate the table archival process when
   * table's KMS key remains inaccessible for more than seven days from this date.
   */
  inaccessibleEncryptionDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sseDescriptionAmazonDynamoDbTablesApiSchema: Schema<SseDescriptionAmazonDynamoDbTablesApi> =
  s.object<SseDescriptionAmazonDynamoDbTablesApi>(
    {
      status: s.optional(s.lazy(() => statusSseDescriptionSchema)),
      sseType: s.optional(s.lazy(() => sseTypeSchema)),
      kmsMasterKeyArn: s.optional(s.string()),
      inaccessibleEncryptionDateTime: s.optional(s.dateTime()),
      _keysMap: {
        status: "Status",
        sseType: "SSEType",
        kmsMasterKeyArn: "KMSMasterKeyArn",
        inaccessibleEncryptionDateTime: "InaccessibleEncryptionDateTime",
      },
    },
    { additionalProperties: s.json() },
  );
