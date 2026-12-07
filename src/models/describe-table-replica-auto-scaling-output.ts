import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tableAutoScalingDescriptionSchema,
  type TableAutoScalingDescription,
} from "./table-auto-scaling-description.js";

export type DescribeTableReplicaAutoScalingOutput = {
  tableAutoScalingDescription?: TableAutoScalingDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTableReplicaAutoScalingOutputSchema: Schema<DescribeTableReplicaAutoScalingOutput> =
  s.object<DescribeTableReplicaAutoScalingOutput>(
    {
      tableAutoScalingDescription: s.optional(s.lazy(() => tableAutoScalingDescriptionSchema)),
      _keysMap: {
        tableAutoScalingDescription: "TableAutoScalingDescription",
      },
    },
    { additionalProperties: s.json() },
  );
