import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectionTypeSchema, type ProjectionType } from "./projection-type.js";

export type Projection = {
  /**
   * The set of attributes that are projected into the index: KEYS_ONLY - Only the index and primary
   * keys are projected into the index. INCLUDE - In addition to the attributes described in
   * KEYS_ONLY, the secondary index will include other non-key attributes that you specify. ALL -
   * All of the table attributes are projected into the index. When using the DynamoDB console, ALL
   * is selected by default.
   */
  projectionType?: ProjectionType;
  /**
   * Represents the non-key attribute names which will be projected into the index. For global and
   * local secondary indexes, the total count of NonKeyAttributes summed across all of the secondary
   * indexes, must not exceed 100. If you project the same attribute into two different indexes,
   * this counts as two distinct attributes when determining the total. This limit only applies when
   * you specify the ProjectionType of INCLUDE. You still can specify the ProjectionType of ALL to
   * project all attributes from the source table, even if the table has more than 100 attributes.
   */
  nonKeyAttributes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectionSchema: Schema<Projection> = s.object<Projection>(
  {
    projectionType: s.optional(s.lazy(() => projectionTypeSchema)),
    nonKeyAttributes: s.optional(s.array(s.string())),
    _keysMap: {
      projectionType: "ProjectionType",
      nonKeyAttributes: "NonKeyAttributes",
    },
  },
  { additionalProperties: s.json() },
);
