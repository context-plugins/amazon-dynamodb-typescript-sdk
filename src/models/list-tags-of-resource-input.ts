import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsOfResourceInput = {
  /**
   * The Amazon DynamoDB resource with tags to be listed. This value is an Amazon Resource Name
   * (ARN).
   */
  resourceArn: string;
  /**
   * An optional string that, if supplied, must be copied from the output of a previous call to
   * ListTagOfResource. When provided in this manner, this API fetches the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsOfResourceInputSchema: Schema<ListTagsOfResourceInput> =
  s.object<ListTagsOfResourceInput>(
    {
      resourceArn: s.string(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
