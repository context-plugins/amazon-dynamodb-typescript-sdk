import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";

export type DescribeEventsRequest = {
  /**
   * The identifier of the event source for which events will be returned. If not specified, then
   * all sources are included in the response.
   */
  sourceName?: string;
  /** The event source to retrieve events for. If no value is specified, all events are returned. */
  sourceType?: SourceType;
  /** The beginning of the time interval to retrieve events for, specified in ISO 8601 format. */
  startTime?: Date;
  /** The end of the time interval for which to retrieve events, specified in ISO 8601 format. */
  endTime?: Date;
  /** The number of minutes' worth of events to retrieve. */
  duration?: number;
  /**
   * The maximum number of results to include in the response. If more results exist than the
   * specified MaxResults value, a token is included in the response so that the remaining results
   * can be retrieved. The value for MaxResults must be between 20 and 100.
   */
  maxResults?: number;
  /**
   * An optional token returned from a prior request. Use this token for pagination of results from
   * this action. If this parameter is specified, the response includes only results beyond the
   * token, up to the value specified by MaxResults.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventsRequestSchema: Schema<DescribeEventsRequest> = s.object<DescribeEventsRequest>(
  {
    sourceName: s.optional(s.string()),
    sourceType: s.optional(s.lazy(() => sourceTypeSchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    duration: s.optional(s.int()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      sourceName: "SourceName",
      sourceType: "SourceType",
      startTime: "StartTime",
      endTime: "EndTime",
      duration: "Duration",
      maxResults: "MaxResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
