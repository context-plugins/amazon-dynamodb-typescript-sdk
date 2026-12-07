import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteRequestSchema, type DeleteRequest } from "./delete-request.js";
import { putRequestSchema, type PutRequest } from "./put-request.js";

export type WriteRequest = {
  putRequest?: PutRequest;
  deleteRequest?: DeleteRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const writeRequestSchema: Schema<WriteRequest> = s.object<WriteRequest>(
  {
    putRequest: s.optional(s.lazy(() => putRequestSchema)),
    deleteRequest: s.optional(s.lazy(() => deleteRequestSchema)),
    _keysMap: {
      putRequest: "PutRequest",
      deleteRequest: "DeleteRequest",
    },
  },
  { additionalProperties: s.json() },
);
