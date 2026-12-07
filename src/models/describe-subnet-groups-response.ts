import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetGroupSchema, type SubnetGroup } from "./subnet-group.js";

export type DescribeSubnetGroupsResponse = {
  /** Provides an identifier to allow retrieval of paginated results. */
  nextToken?: string;
  /** An array of subnet groups. Each element in the array represents a single subnet group. */
  subnetGroups?: SubnetGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSubnetGroupsResponseSchema: Schema<DescribeSubnetGroupsResponse> =
  s.object<DescribeSubnetGroupsResponse>(
    {
      nextToken: s.optional(s.string()),
      subnetGroups: s.optional(s.array(s.lazy(() => subnetGroupSchema))),
      _keysMap: {
        nextToken: "NextToken",
        subnetGroups: "SubnetGroups",
      },
    },
    { additionalProperties: s.json() },
  );
