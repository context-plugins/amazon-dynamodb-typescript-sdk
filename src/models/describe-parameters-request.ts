import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeParametersRequest = {
  /** The name of the parameter group. */
  parameterGroupName: string;
  /** How the parameter is defined. For example, system denotes a system-defined parameter. */
  source?: string;
  /**
   * The maximum number of results to include in the response. If more results exist than the
   * specified MaxResults value, a token is included in the response so that the remaining results
   * can be retrieved. The value for MaxResults must be between 20 and 100.
   */
  maxResults?: number;
  /**
   * An optional token returned from a prior request. Use this token for pagination of results from
   * this action. If this parameter is specified, the response includes only results beyond the
   * token, up to the value specified by MaxResults.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeParametersRequestSchema: Schema<DescribeParametersRequest> =
  s.object<DescribeParametersRequest>(
    {
      parameterGroupName: s.string(),
      source: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        parameterGroupName: "ParameterGroupName",
        source: "Source",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
