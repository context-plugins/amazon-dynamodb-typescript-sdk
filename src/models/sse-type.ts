import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Server-side encryption type. The only supported value is: KMS - Server-side encryption that uses
 * Key Management Service. The key is stored in your account and is managed by KMS (KMS charges
 * apply).
 */
export const SseType = {
  Aes256: "AES256",
  Kms: "KMS",
} as const;
export type SseType = (typeof SseType)[keyof typeof SseType] | (string & {});

export const sseTypeSchema: EnumSchema<SseType> = s.enumOf<SseType>(SseType);
