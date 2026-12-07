import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGlobalTableSettingsInput = {
  /** The name of the global table to describe. */
  globalTableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGlobalTableSettingsInputSchema: Schema<DescribeGlobalTableSettingsInput> =
  s.object<DescribeGlobalTableSettingsInput>(
    {
      globalTableName: s.string(),
      _keysMap: {
        globalTableName: "GlobalTableName",
      },
    },
    { additionalProperties: s.json() },
  );
