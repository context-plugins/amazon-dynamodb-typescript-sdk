import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CsvOptions = {
  /** The delimiter used for separating items in the CSV file being imported. */
  delimiter?: string;
  /**
   * List of the headers used to specify a common header for all source CSV files being imported. If
   * this field is specified then the first line of each CSV file is treated as data instead of the
   * header. If this field is not specified the the first line of each CSV file is treated as the
   * header.
   */
  headerList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const csvOptionsSchema: Schema<CsvOptions> = s.object<CsvOptions>(
  {
    delimiter: s.optional(s.string()),
    headerList: s.optional(s.array(s.string())),
    _keysMap: {
      delimiter: "Delimiter",
      headerList: "HeaderList",
    },
  },
  { additionalProperties: s.json() },
);
