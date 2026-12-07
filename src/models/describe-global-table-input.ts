import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGlobalTableInput = {
  /** The name of the global table. */
  globalTableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGlobalTableInputSchema: Schema<DescribeGlobalTableInput> =
  s.object<DescribeGlobalTableInput>(
    {
      globalTableName: s.string(),
      _keysMap: {
        globalTableName: "GlobalTableName",
      },
    },
    { additionalProperties: s.json() },
  );
