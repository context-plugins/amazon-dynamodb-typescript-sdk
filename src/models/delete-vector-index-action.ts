import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVectorIndexAction = {
  /** The name of the vector index to delete. */
  indexName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVectorIndexActionSchema: Schema<DeleteVectorIndexAction> =
  s.object<DeleteVectorIndexAction>(
    {
      indexName: s.string(),
      _keysMap: {
        indexName: "IndexName",
      },
    },
    { additionalProperties: s.json() },
  );
