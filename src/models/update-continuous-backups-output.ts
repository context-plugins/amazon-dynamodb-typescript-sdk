import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  continuousBackupsDescriptionSchema,
  type ContinuousBackupsDescription,
} from "./continuous-backups-description.js";

export type UpdateContinuousBackupsOutput = {
  continuousBackupsDescription?: ContinuousBackupsDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContinuousBackupsOutputSchema: Schema<UpdateContinuousBackupsOutput> =
  s.object<UpdateContinuousBackupsOutput>(
    {
      continuousBackupsDescription: s.optional(s.lazy(() => continuousBackupsDescriptionSchema)),
      _keysMap: {
        continuousBackupsDescription: "ContinuousBackupsDescription",
      },
    },
    { additionalProperties: s.json() },
  );
