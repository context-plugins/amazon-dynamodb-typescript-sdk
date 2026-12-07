import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterGroupSchema, type ParameterGroup } from "./parameter-group.js";

export type DescribeParameterGroupsResponse = {
  /** Provides an identifier to allow retrieval of paginated results. */
  nextToken?: string;
  /** An array of parameter groups. Each element in the array represents one parameter group. */
  parameterGroups?: ParameterGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeParameterGroupsResponseSchema: Schema<DescribeParameterGroupsResponse> =
  s.object<DescribeParameterGroupsResponse>(
    {
      nextToken: s.optional(s.string()),
      parameterGroups: s.optional(s.array(s.lazy(() => parameterGroupSchema))),
      _keysMap: {
        nextToken: "NextToken",
        parameterGroups: "ParameterGroups",
      },
    },
    { additionalProperties: s.json() },
  );
