import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";

export type DescribeEndpointsResponse = {
  /** List of endpoints. */
  endpoints: Endpoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEndpointsResponseSchema: Schema<DescribeEndpointsResponse> =
  s.object<DescribeEndpointsResponse>(
    {
      endpoints: s.array(s.lazy(() => endpointSchema)),
      _keysMap: {
        endpoints: "Endpoints",
      },
    },
    { additionalProperties: s.json() },
  );
