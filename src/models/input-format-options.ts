import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { csvOptionsSchema, type CsvOptions } from "./csv-options.js";

export type InputFormatOptions = {
  csv?: CsvOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputFormatOptionsSchema: Schema<InputFormatOptions> = s.object<InputFormatOptions>(
  {
    csv: s.optional(s.lazy(() => csvOptionsSchema)),
    _keysMap: {
      csv: "Csv",
    },
  },
  { additionalProperties: s.json() },
);
