import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteGlobalSecondaryIndexAction = {
  /** The name of the global secondary index to be deleted. */
  indexName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGlobalSecondaryIndexActionSchema: Schema<DeleteGlobalSecondaryIndexAction> =
  s.object<DeleteGlobalSecondaryIndexAction>(
    {
      indexName: s.string(),
      _keysMap: {
        indexName: "IndexName",
      },
    },
    { additionalProperties: s.json() },
  );
