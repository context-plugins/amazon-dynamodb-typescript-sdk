import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DaxTag = {
  /**
   * The key for the tag. Tag keys are case sensitive. Every DAX cluster can only have one tag with
   * the same key. If you try to add an existing tag (same key), the existing tag value will be
   * updated to the new value.
   */
  key?: string;
  /** The value of the tag. Tag values are case-sensitive and can be null. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const daxTagSchema: Schema<DaxTag> = s.object<DaxTag>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
