import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tableDescriptionSchema, type TableDescription } from "./table-description.js";

export type CreateTableOutput = {
  tableDescription?: TableDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTableOutputSchema: Schema<CreateTableOutput> = s.object<CreateTableOutput>(
  {
    tableDescription: s.optional(s.lazy(() => tableDescriptionSchema)),
    _keysMap: {
      tableDescription: "TableDescription",
    },
  },
  { additionalProperties: s.json() },
);
