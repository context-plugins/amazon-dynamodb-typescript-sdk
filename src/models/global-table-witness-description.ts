import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { witnessStatusSchema, type WitnessStatus } from "./witness-status.js";

export type GlobalTableWitnessDescription = {
  /**
   * The name of the Amazon Web Services Region that serves as a witness for the MRSC global table.
   */
  regionName?: string;
  /** The current status of the witness Region in the MRSC global table. */
  witnessStatus?: WitnessStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalTableWitnessDescriptionSchema: Schema<GlobalTableWitnessDescription> =
  s.object<GlobalTableWitnessDescription>(
    {
      regionName: s.optional(s.string()),
      witnessStatus: s.optional(s.lazy(() => witnessStatusSchema)),
      _keysMap: {
        regionName: "RegionName",
        witnessStatus: "WitnessStatus",
      },
    },
    { additionalProperties: s.json() },
  );
