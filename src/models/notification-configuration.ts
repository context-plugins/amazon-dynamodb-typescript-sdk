import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotificationConfiguration = {
  /** The Amazon Resource Name (ARN) that identifies the topic. */
  topicArn?: string;
  /**
   * The current state of the topic. A value of “active” means that notifications will be sent to
   * the topic. A value of “inactive” means that notifications will not be sent to the topic.
   */
  topicStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationConfigurationSchema: Schema<NotificationConfiguration> =
  s.object<NotificationConfiguration>(
    {
      topicArn: s.optional(s.string()),
      topicStatus: s.optional(s.string()),
      _keysMap: {
        topicArn: "TopicArn",
        topicStatus: "TopicStatus",
      },
    },
    { additionalProperties: s.json() },
  );
