import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  continuousBackupsDescriptionSchema,
  type ContinuousBackupsDescription,
} from "./continuous-backups-description.js";

export type DescribeContinuousBackupsOutput = {
  continuousBackupsDescription?: ContinuousBackupsDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContinuousBackupsOutputSchema: Schema<DescribeContinuousBackupsOutput> =
  s.object<DescribeContinuousBackupsOutput>(
    {
      continuousBackupsDescription: s.optional(s.lazy(() => continuousBackupsDescriptionSchema)),
      _keysMap: {
        continuousBackupsDescription: "ContinuousBackupsDescription",
      },
    },
    { additionalProperties: s.json() },
  );
