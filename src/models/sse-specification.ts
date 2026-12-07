import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sseTypeSchema, type SseType } from "./sse-type.js";

export type SseSpecification = {
  /**
   * Indicates whether server-side encryption is done using an Amazon Web Services managed key or an
   * Amazon Web Services owned key. If enabled (true), server-side encryption type is set to KMS and
   * an Amazon Web Services managed key is used (KMS charges apply). If disabled (false) or not
   * specified, server-side encryption is set to Amazon Web Services owned key.
   */
  enabled?: boolean;
  /**
   * Server-side encryption type. The only supported value is: KMS - Server-side encryption that
   * uses Key Management Service. The key is stored in your account and is managed by KMS (KMS
   * charges apply).
   */
  sseType?: SseType;
  /**
   * The KMS key that should be used for the KMS encryption. To specify a key, use its key ID,
   * Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this
   * parameter if the key is different from the default DynamoDB key alias/aws/dynamodb.
   */
  kmsMasterKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sseSpecificationSchema: Schema<SseSpecification> = s.object<SseSpecification>(
  {
    enabled: s.optional(s.boolean()),
    sseType: s.optional(s.lazy(() => sseTypeSchema)),
    kmsMasterKeyId: s.optional(s.string()),
    _keysMap: {
      enabled: "Enabled",
      sseType: "SSEType",
      kmsMasterKeyId: "KMSMasterKeyId",
    },
  },
  { additionalProperties: s.json() },
);
