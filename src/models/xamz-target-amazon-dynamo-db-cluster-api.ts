import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonDynamoDbClusterApi = {
  AmazonDaxv3CreateCluster: "AmazonDAXV3.CreateCluster",
} as const;
export type XAmzTargetAmazonDynamoDbClusterApi =
  | (typeof XAmzTargetAmazonDynamoDbClusterApi)[keyof typeof XAmzTargetAmazonDynamoDbClusterApi]
  | (string & {});

export const xAmzTargetAmazonDynamoDbClusterApiSchema: EnumSchema<XAmzTargetAmazonDynamoDbClusterApi> =
  s.enumOf<XAmzTargetAmazonDynamoDbClusterApi>(XAmzTargetAmazonDynamoDbClusterApi);
