import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalTableDescriptionSchema, type GlobalTableDescription } from "./global-table-description.js";

export type DescribeGlobalTableOutput = {
  globalTableDescription?: GlobalTableDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGlobalTableOutputSchema: Schema<DescribeGlobalTableOutput> =
  s.object<DescribeGlobalTableOutput>(
    {
      globalTableDescription: s.optional(s.lazy(() => globalTableDescriptionSchema)),
      _keysMap: {
        globalTableDescription: "GlobalTableDescription",
      },
    },
    { additionalProperties: s.json() },
  );
