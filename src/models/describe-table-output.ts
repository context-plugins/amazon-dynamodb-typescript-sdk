import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tableDescriptionSchema, type TableDescription } from "./table-description.js";

export type DescribeTableOutput = {
  table?: TableDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTableOutputSchema: Schema<DescribeTableOutput> = s.object<DescribeTableOutput>(
  {
    table: s.optional(s.lazy(() => tableDescriptionSchema)),
    _keysMap: {
      table: "Table",
    },
  },
  { additionalProperties: s.json() },
);
