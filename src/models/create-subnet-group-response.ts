import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetGroupSchema, type SubnetGroup } from "./subnet-group.js";

export type CreateSubnetGroupResponse = {
  subnetGroup?: SubnetGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSubnetGroupResponseSchema: Schema<CreateSubnetGroupResponse> =
  s.object<CreateSubnetGroupResponse>(
    {
      subnetGroup: s.optional(s.lazy(() => subnetGroupSchema)),
      _keysMap: {
        subnetGroup: "SubnetGroup",
      },
    },
    { additionalProperties: s.json() },
  );
