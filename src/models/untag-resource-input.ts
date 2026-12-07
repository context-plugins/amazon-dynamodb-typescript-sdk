import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceInput = {
  /**
   * The DynamoDB resource that the tags will be removed from. This value is an Amazon Resource Name
   * (ARN).
   */
  resourceArn: string;
  /**
   * A list of tag keys. Existing tags of the resource whose keys are members of this list will be
   * removed from the DynamoDB resource.
   */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceInputSchema: Schema<UntagResourceInput> = s.object<UntagResourceInput>(
  {
    resourceArn: s.string(),
    tagKeys: s.array(s.string()),
    _keysMap: {
      resourceArn: "ResourceArn",
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
