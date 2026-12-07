import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type DescribeParametersResponse = {
  /** Provides an identifier to allow retrieval of paginated results. */
  nextToken?: string;
  /**
   * A list of parameters within a parameter group. Each element in the list represents one
   * parameter.
   */
  parameters?: Parameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeParametersResponseSchema: Schema<DescribeParametersResponse> =
  s.object<DescribeParametersResponse>(
    {
      nextToken: s.optional(s.string()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      _keysMap: {
        nextToken: "NextToken",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
