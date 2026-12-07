export { AmazonDynamodbClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Backups } from "./resources/backups.js";
export { Batch } from "./resources/batch.js";
export { BulkOperation } from "./resources/bulk-operation.js";
export { ClusterApi } from "./resources/cluster-api.js";
export { ContributorInsights } from "./resources/contributor-insights.js";
export { ExportsImports } from "./resources/exports-imports.js";
export { GlobalTables } from "./resources/global-tables.js";
export { Items } from "./resources/items.js";
export { Operations } from "./resources/operations.js";
export { ParameterGroupApi } from "./resources/parameter-group-api.js";
export { Queries } from "./resources/queries.js";
export { ResourcePolicies } from "./resources/resource-policies.js";
export { StreamsKinesis } from "./resources/streams-kinesis.js";
export { SubnetGroupApi } from "./resources/subnet-group-api.js";
export { Tables } from "./resources/tables.js";
export { Tags } from "./resources/tags.js";
export { Transactions } from "./resources/transactions.js";
export { Ttl } from "./resources/ttl.js";

export { Action, actionSchema } from "./models/action.js";
export {
  ApproximateCreationDateTimePrecision,
  approximateCreationDateTimePrecisionSchema,
} from "./models/approximate-creation-date-time-precision.js";
export {
  ApproximateCreationDateTimePrecisionEnableKinesisStreamingConfiguration,
  approximateCreationDateTimePrecisionEnableKinesisStreamingConfigurationSchema,
} from "./models/approximate-creation-date-time-precision-enable-kinesis-streaming-configuration.js";
export {
  ApproximateCreationDateTimePrecisionUpdateKinesisStreamingConfiguration,
  approximateCreationDateTimePrecisionUpdateKinesisStreamingConfigurationSchema,
} from "./models/approximate-creation-date-time-precision-update-kinesis-streaming-configuration.js";
export { archivalSummarySchema, type ArchivalSummary } from "./models/archival-summary.js";
export { attributeDefinitionSchema, type AttributeDefinition } from "./models/attribute-definition.js";
export { AttributeType, attributeTypeSchema } from "./models/attribute-type.js";
export { attributeValueSchema, type AttributeValue } from "./models/attribute-value.js";
export { attributeValueUpdateSchema, type AttributeValueUpdate } from "./models/attribute-value-update.js";
export {
  autoScalingPolicyDescriptionSchema,
  type AutoScalingPolicyDescription,
} from "./models/auto-scaling-policy-description.js";
export {
  autoScalingPolicyUpdateSchema,
  type AutoScalingPolicyUpdate,
} from "./models/auto-scaling-policy-update.js";
export {
  autoScalingSettingsDescriptionSchema,
  type AutoScalingSettingsDescription,
} from "./models/auto-scaling-settings-description.js";
export {
  autoScalingSettingsUpdateSchema,
  type AutoScalingSettingsUpdate,
} from "./models/auto-scaling-settings-update.js";
export {
  autoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema,
  type AutoScalingTargetTrackingScalingPolicyConfigurationDescription,
} from "./models/auto-scaling-target-tracking-scaling-policy-configuration-description.js";
export {
  autoScalingTargetTrackingScalingPolicyConfigurationUpdateSchema,
  type AutoScalingTargetTrackingScalingPolicyConfigurationUpdate,
} from "./models/auto-scaling-target-tracking-scaling-policy-configuration-update.js";
export { backupDescriptionSchema, type BackupDescription } from "./models/backup-description.js";
export { backupDetailsSchema, type BackupDetails } from "./models/backup-details.js";
export { backupInUseExceptionSchema, type BackupInUseException } from "./models/backup-in-use-exception.js";
export {
  backupInUseExceptionErrorSchema,
  type BackupInUseExceptionError,
} from "./models/backup-in-use-exception-error.js";
export {
  backupNotFoundExceptionSchema,
  type BackupNotFoundException,
} from "./models/backup-not-found-exception.js";
export {
  backupNotFoundExceptionErrorSchema,
  type BackupNotFoundExceptionError,
} from "./models/backup-not-found-exception-error.js";
export { BackupStatus, backupStatusSchema } from "./models/backup-status.js";
export { backupSummarySchema, type BackupSummary } from "./models/backup-summary.js";
export { BackupType, backupTypeSchema } from "./models/backup-type.js";
export {
  BackupTypeListBackupsInput,
  backupTypeListBackupsInputSchema,
} from "./models/backup-type-list-backups-input.js";
export {
  batchExecuteStatementInputSchema,
  type BatchExecuteStatementInput,
} from "./models/batch-execute-statement-input.js";
export {
  batchExecuteStatementOutputSchema,
  type BatchExecuteStatementOutput,
} from "./models/batch-execute-statement-output.js";
export { batchGetItemInputSchema, type BatchGetItemInput } from "./models/batch-get-item-input.js";
export { batchGetItemOutputSchema, type BatchGetItemOutput } from "./models/batch-get-item-output.js";
export { batchStatementErrorSchema, type BatchStatementError } from "./models/batch-statement-error.js";
export { batchStatementRequestSchema, type BatchStatementRequest } from "./models/batch-statement-request.js";
export {
  batchStatementResponseSchema,
  type BatchStatementResponse,
} from "./models/batch-statement-response.js";
export { batchWriteItemInputSchema, type BatchWriteItemInput } from "./models/batch-write-item-input.js";
export { batchWriteItemOutputSchema, type BatchWriteItemOutput } from "./models/batch-write-item-output.js";
export { BillingMode, billingModeSchema } from "./models/billing-mode.js";
export { BillingModeOverride, billingModeOverrideSchema } from "./models/billing-mode-override.js";
export { billingModeSummarySchema, type BillingModeSummary } from "./models/billing-mode-summary.js";
export {
  BillingModeAmazonDynamoDbExportsImportsApi,
  billingModeAmazonDynamoDbExportsImportsApiSchema,
} from "./models/billing-mode-amazon-dynamo-db-exports-imports-api.js";
export {
  BillingModeCreateTableInput,
  billingModeCreateTableInputSchema,
} from "./models/billing-mode-create-table-input.js";
export {
  BillingModeTableCreationParameters,
  billingModeTableCreationParametersSchema,
} from "./models/billing-mode-table-creation-parameters.js";
export {
  BillingModeUpdateTableInput,
  billingModeUpdateTableInputSchema,
} from "./models/billing-mode-update-table-input.js";
export { bulkOperationBytesSchema, type BulkOperationBytes } from "./models/bulk-operation-bytes.js";
export {
  bulkOperationDescriptionSchema,
  type BulkOperationDescription,
} from "./models/bulk-operation-description.js";
export { BulkOperationStatus, bulkOperationStatusSchema } from "./models/bulk-operation-status.js";
export {
  BulkOperationStatusBulkOperationSummary,
  bulkOperationStatusBulkOperationSummarySchema,
} from "./models/bulk-operation-status-bulk-operation-summary.js";
export {
  BulkOperationStatusCancelBulkOperationOutput,
  bulkOperationStatusCancelBulkOperationOutputSchema,
} from "./models/bulk-operation-status-cancel-bulk-operation-output.js";
export { bulkOperationSummarySchema, type BulkOperationSummary } from "./models/bulk-operation-summary.js";
export {
  bulkOperationTableDetailSchema,
  type BulkOperationTableDetail,
} from "./models/bulk-operation-table-detail.js";
export { bulkOperationUsageSchema, type BulkOperationUsage } from "./models/bulk-operation-usage.js";
export {
  bulkOperationVectorBytesSchema,
  type BulkOperationVectorBytes,
} from "./models/bulk-operation-vector-bytes.js";
export {
  cancelBulkOperationInputSchema,
  type CancelBulkOperationInput,
} from "./models/cancel-bulk-operation-input.js";
export {
  cancelBulkOperationOutputSchema,
  type CancelBulkOperationOutput,
} from "./models/cancel-bulk-operation-output.js";
export { capacitySchema, type Capacity } from "./models/capacity.js";
export { ChangeType, changeTypeSchema } from "./models/change-type.js";
export { clusterSchema, type Cluster } from "./models/cluster.js";
export {
  clusterAlreadyExistsFaultSchema,
  type ClusterAlreadyExistsFault,
} from "./models/cluster-already-exists-fault.js";
export {
  clusterAlreadyExistsFaultErrorSchema,
  type ClusterAlreadyExistsFaultError,
} from "./models/cluster-already-exists-fault-error.js";
export {
  ClusterEndpointEncryptionType,
  clusterEndpointEncryptionTypeSchema,
} from "./models/cluster-endpoint-encryption-type.js";
export {
  ClusterEndpointEncryptionTypeCreateClusterRequest,
  clusterEndpointEncryptionTypeCreateClusterRequestSchema,
} from "./models/cluster-endpoint-encryption-type-create-cluster-request.js";
export { clusterNotFoundFaultSchema, type ClusterNotFoundFault } from "./models/cluster-not-found-fault.js";
export {
  clusterNotFoundFaultErrorSchema,
  type ClusterNotFoundFaultError,
} from "./models/cluster-not-found-fault-error.js";
export { Code, codeSchema } from "./models/code.js";
export { ComparisonOperator, comparisonOperatorSchema } from "./models/comparison-operator.js";
export {
  ComparisonOperatorAmazonDynamoDbItemsApi,
  comparisonOperatorAmazonDynamoDbItemsApiSchema,
} from "./models/comparison-operator-amazon-dynamo-db-items-api.js";
export { conditionSchema, type Condition } from "./models/condition.js";
export { conditionCheckSchema, type ConditionCheck } from "./models/condition-check.js";
export {
  conditionalCheckFailedExceptionSchema,
  type ConditionalCheckFailedException,
} from "./models/conditional-check-failed-exception.js";
export {
  conditionalCheckFailedExceptionErrorSchema,
  type ConditionalCheckFailedExceptionError,
} from "./models/conditional-check-failed-exception-error.js";
export { ConditionalOperator, conditionalOperatorSchema } from "./models/conditional-operator.js";
export {
  ConditionalOperatorAmazonDynamoDbItemsApi,
  conditionalOperatorAmazonDynamoDbItemsApiSchema,
} from "./models/conditional-operator-amazon-dynamo-db-items-api.js";
export { consumedCapacitySchema, type ConsumedCapacity } from "./models/consumed-capacity.js";
export {
  continuousBackupsDescriptionSchema,
  type ContinuousBackupsDescription,
} from "./models/continuous-backups-description.js";
export {
  ContinuousBackupsStatus,
  continuousBackupsStatusSchema,
} from "./models/continuous-backups-status.js";
export {
  continuousBackupsUnavailableExceptionSchema,
  type ContinuousBackupsUnavailableException,
} from "./models/continuous-backups-unavailable-exception.js";
export {
  continuousBackupsUnavailableExceptionErrorSchema,
  type ContinuousBackupsUnavailableExceptionError,
} from "./models/continuous-backups-unavailable-exception-error.js";
export {
  ContributorInsightsAction,
  contributorInsightsActionSchema,
} from "./models/contributor-insights-action.js";
export {
  ContributorInsightsMode,
  contributorInsightsModeSchema,
} from "./models/contributor-insights-mode.js";
export {
  ContributorInsightsModeDescribeContributorInsightsOutput,
  contributorInsightsModeDescribeContributorInsightsOutputSchema,
} from "./models/contributor-insights-mode-describe-contributor-insights-output.js";
export {
  ContributorInsightsModeUpdateContributorInsightsInput,
  contributorInsightsModeUpdateContributorInsightsInputSchema,
} from "./models/contributor-insights-mode-update-contributor-insights-input.js";
export {
  ContributorInsightsModeUpdateContributorInsightsOutput,
  contributorInsightsModeUpdateContributorInsightsOutputSchema,
} from "./models/contributor-insights-mode-update-contributor-insights-output.js";
export {
  ContributorInsightsStatus,
  contributorInsightsStatusSchema,
} from "./models/contributor-insights-status.js";
export {
  ContributorInsightsStatusDescribeContributorInsightsOutput,
  contributorInsightsStatusDescribeContributorInsightsOutputSchema,
} from "./models/contributor-insights-status-describe-contributor-insights-output.js";
export {
  ContributorInsightsStatusUpdateContributorInsightsOutput,
  contributorInsightsStatusUpdateContributorInsightsOutputSchema,
} from "./models/contributor-insights-status-update-contributor-insights-output.js";
export {
  contributorInsightsSummarySchema,
  type ContributorInsightsSummary,
} from "./models/contributor-insights-summary.js";
export { createBackupInputSchema, type CreateBackupInput } from "./models/create-backup-input.js";
export { createBackupOutputSchema, type CreateBackupOutput } from "./models/create-backup-output.js";
export { createClusterRequestSchema, type CreateClusterRequest } from "./models/create-cluster-request.js";
export { createClusterResponseSchema, type CreateClusterResponse } from "./models/create-cluster-response.js";
export {
  createGlobalSecondaryIndexActionSchema,
  type CreateGlobalSecondaryIndexAction,
} from "./models/create-global-secondary-index-action.js";
export {
  createGlobalTableInputSchema,
  type CreateGlobalTableInput,
} from "./models/create-global-table-input.js";
export {
  createGlobalTableOutputSchema,
  type CreateGlobalTableOutput,
} from "./models/create-global-table-output.js";
export {
  createGlobalTableWitnessGroupMemberActionSchema,
  type CreateGlobalTableWitnessGroupMemberAction,
} from "./models/create-global-table-witness-group-member-action.js";
export {
  createParameterGroupRequestSchema,
  type CreateParameterGroupRequest,
} from "./models/create-parameter-group-request.js";
export {
  createParameterGroupResponseSchema,
  type CreateParameterGroupResponse,
} from "./models/create-parameter-group-response.js";
export { createReplicaActionSchema, type CreateReplicaAction } from "./models/create-replica-action.js";
export {
  createReplicationGroupMemberActionSchema,
  type CreateReplicationGroupMemberAction,
} from "./models/create-replication-group-member-action.js";
export {
  createSubnetGroupRequestSchema,
  type CreateSubnetGroupRequest,
} from "./models/create-subnet-group-request.js";
export {
  createSubnetGroupResponseSchema,
  type CreateSubnetGroupResponse,
} from "./models/create-subnet-group-response.js";
export { createTableInputSchema, type CreateTableInput } from "./models/create-table-input.js";
export { createTableOutputSchema, type CreateTableOutput } from "./models/create-table-output.js";
export {
  createVectorIndexActionSchema,
  type CreateVectorIndexAction,
} from "./models/create-vector-index-action.js";
export { csvOptionsSchema, type CsvOptions } from "./models/csv-options.js";
export { daxEndpointSchema, type DaxEndpoint } from "./models/dax-endpoint.js";
export { daxSseDescriptionSchema, type DaxSseDescription } from "./models/dax-sse-description.js";
export { daxSseSpecificationSchema, type DaxSseSpecification } from "./models/dax-sse-specification.js";
export { daxTagSchema, type DaxTag } from "./models/dax-tag.js";
export {
  decreaseReplicationFactorRequestSchema,
  type DecreaseReplicationFactorRequest,
} from "./models/decrease-replication-factor-request.js";
export {
  decreaseReplicationFactorResponseSchema,
  type DecreaseReplicationFactorResponse,
} from "./models/decrease-replication-factor-response.js";
export { deleteSchema, type Delete } from "./models/delete.js";
export { deleteBackupInputSchema, type DeleteBackupInput } from "./models/delete-backup-input.js";
export { deleteBackupOutputSchema, type DeleteBackupOutput } from "./models/delete-backup-output.js";
export { deleteClusterRequestSchema, type DeleteClusterRequest } from "./models/delete-cluster-request.js";
export { deleteClusterResponseSchema, type DeleteClusterResponse } from "./models/delete-cluster-response.js";
export {
  deleteGlobalSecondaryIndexActionSchema,
  type DeleteGlobalSecondaryIndexAction,
} from "./models/delete-global-secondary-index-action.js";
export {
  deleteGlobalTableWitnessGroupMemberActionSchema,
  type DeleteGlobalTableWitnessGroupMemberAction,
} from "./models/delete-global-table-witness-group-member-action.js";
export { deleteItemInputSchema, type DeleteItemInput } from "./models/delete-item-input.js";
export { deleteItemOutputSchema, type DeleteItemOutput } from "./models/delete-item-output.js";
export {
  deleteParameterGroupRequestSchema,
  type DeleteParameterGroupRequest,
} from "./models/delete-parameter-group-request.js";
export {
  deleteParameterGroupResponseSchema,
  type DeleteParameterGroupResponse,
} from "./models/delete-parameter-group-response.js";
export { deleteReplicaActionSchema, type DeleteReplicaAction } from "./models/delete-replica-action.js";
export {
  deleteReplicationGroupMemberActionSchema,
  type DeleteReplicationGroupMemberAction,
} from "./models/delete-replication-group-member-action.js";
export { deleteRequestSchema, type DeleteRequest } from "./models/delete-request.js";
export {
  deleteResourcePolicyInputSchema,
  type DeleteResourcePolicyInput,
} from "./models/delete-resource-policy-input.js";
export {
  deleteResourcePolicyOutputSchema,
  type DeleteResourcePolicyOutput,
} from "./models/delete-resource-policy-output.js";
export {
  deleteSubnetGroupRequestSchema,
  type DeleteSubnetGroupRequest,
} from "./models/delete-subnet-group-request.js";
export {
  deleteSubnetGroupResponseSchema,
  type DeleteSubnetGroupResponse,
} from "./models/delete-subnet-group-response.js";
export { deleteTableInputSchema, type DeleteTableInput } from "./models/delete-table-input.js";
export { deleteTableOutputSchema, type DeleteTableOutput } from "./models/delete-table-output.js";
export {
  deleteVectorIndexActionSchema,
  type DeleteVectorIndexAction,
} from "./models/delete-vector-index-action.js";
export { describeBackupInputSchema, type DescribeBackupInput } from "./models/describe-backup-input.js";
export { describeBackupOutputSchema, type DescribeBackupOutput } from "./models/describe-backup-output.js";
export {
  describeBulkOperationInputSchema,
  type DescribeBulkOperationInput,
} from "./models/describe-bulk-operation-input.js";
export {
  describeBulkOperationOutputSchema,
  type DescribeBulkOperationOutput,
} from "./models/describe-bulk-operation-output.js";
export {
  describeClustersRequestSchema,
  type DescribeClustersRequest,
} from "./models/describe-clusters-request.js";
export {
  describeClustersResponseSchema,
  type DescribeClustersResponse,
} from "./models/describe-clusters-response.js";
export {
  describeContinuousBackupsInputSchema,
  type DescribeContinuousBackupsInput,
} from "./models/describe-continuous-backups-input.js";
export {
  describeContinuousBackupsOutputSchema,
  type DescribeContinuousBackupsOutput,
} from "./models/describe-continuous-backups-output.js";
export {
  describeContributorInsightsInputSchema,
  type DescribeContributorInsightsInput,
} from "./models/describe-contributor-insights-input.js";
export {
  describeContributorInsightsOutputSchema,
  type DescribeContributorInsightsOutput,
} from "./models/describe-contributor-insights-output.js";
export {
  describeDefaultParametersRequestSchema,
  type DescribeDefaultParametersRequest,
} from "./models/describe-default-parameters-request.js";
export {
  describeDefaultParametersResponseSchema,
  type DescribeDefaultParametersResponse,
} from "./models/describe-default-parameters-response.js";
export {
  describeEndpointsResponseSchema,
  type DescribeEndpointsResponse,
} from "./models/describe-endpoints-response.js";
export { describeEventsRequestSchema, type DescribeEventsRequest } from "./models/describe-events-request.js";
export {
  describeEventsResponseSchema,
  type DescribeEventsResponse,
} from "./models/describe-events-response.js";
export { describeExportInputSchema, type DescribeExportInput } from "./models/describe-export-input.js";
export { describeExportOutputSchema, type DescribeExportOutput } from "./models/describe-export-output.js";
export {
  describeGlobalTableInputSchema,
  type DescribeGlobalTableInput,
} from "./models/describe-global-table-input.js";
export {
  describeGlobalTableOutputSchema,
  type DescribeGlobalTableOutput,
} from "./models/describe-global-table-output.js";
export {
  describeGlobalTableSettingsInputSchema,
  type DescribeGlobalTableSettingsInput,
} from "./models/describe-global-table-settings-input.js";
export {
  describeGlobalTableSettingsOutputSchema,
  type DescribeGlobalTableSettingsOutput,
} from "./models/describe-global-table-settings-output.js";
export { describeImportInputSchema, type DescribeImportInput } from "./models/describe-import-input.js";
export { describeImportOutputSchema, type DescribeImportOutput } from "./models/describe-import-output.js";
export {
  describeKinesisStreamingDestinationInputSchema,
  type DescribeKinesisStreamingDestinationInput,
} from "./models/describe-kinesis-streaming-destination-input.js";
export {
  describeKinesisStreamingDestinationOutputSchema,
  type DescribeKinesisStreamingDestinationOutput,
} from "./models/describe-kinesis-streaming-destination-output.js";
export { describeLimitsOutputSchema, type DescribeLimitsOutput } from "./models/describe-limits-output.js";
export {
  describeParameterGroupsRequestSchema,
  type DescribeParameterGroupsRequest,
} from "./models/describe-parameter-groups-request.js";
export {
  describeParameterGroupsResponseSchema,
  type DescribeParameterGroupsResponse,
} from "./models/describe-parameter-groups-response.js";
export {
  describeParametersRequestSchema,
  type DescribeParametersRequest,
} from "./models/describe-parameters-request.js";
export {
  describeParametersResponseSchema,
  type DescribeParametersResponse,
} from "./models/describe-parameters-response.js";
export { describeStreamInputSchema, type DescribeStreamInput } from "./models/describe-stream-input.js";
export { describeStreamOutputSchema, type DescribeStreamOutput } from "./models/describe-stream-output.js";
export {
  describeSubnetGroupsRequestSchema,
  type DescribeSubnetGroupsRequest,
} from "./models/describe-subnet-groups-request.js";
export {
  describeSubnetGroupsResponseSchema,
  type DescribeSubnetGroupsResponse,
} from "./models/describe-subnet-groups-response.js";
export { describeTableInputSchema, type DescribeTableInput } from "./models/describe-table-input.js";
export { describeTableOutputSchema, type DescribeTableOutput } from "./models/describe-table-output.js";
export {
  describeTableReplicaAutoScalingInputSchema,
  type DescribeTableReplicaAutoScalingInput,
} from "./models/describe-table-replica-auto-scaling-input.js";
export {
  describeTableReplicaAutoScalingOutputSchema,
  type DescribeTableReplicaAutoScalingOutput,
} from "./models/describe-table-replica-auto-scaling-output.js";
export {
  describeTimeToLiveInputSchema,
  type DescribeTimeToLiveInput,
} from "./models/describe-time-to-live-input.js";
export {
  describeTimeToLiveOutputSchema,
  type DescribeTimeToLiveOutput,
} from "./models/describe-time-to-live-output.js";
export { DestinationStatus, destinationStatusSchema } from "./models/destination-status.js";
export {
  DestinationStatusKinesisStreamingDestinationOutput,
  destinationStatusKinesisStreamingDestinationOutputSchema,
} from "./models/destination-status-kinesis-streaming-destination-output.js";
export {
  DestinationStatusUpdateKinesisStreamingDestinationOutput,
  destinationStatusUpdateKinesisStreamingDestinationOutputSchema,
} from "./models/destination-status-update-kinesis-streaming-destination-output.js";
export {
  disassociateReplicationGroupMemberActionSchema,
  type DisassociateReplicationGroupMemberAction,
} from "./models/disassociate-replication-group-member-action.js";
export { DistanceFunction, distanceFunctionSchema } from "./models/distance-function.js";
export {
  DistanceFunctionCreateVectorIndexAction,
  distanceFunctionCreateVectorIndexActionSchema,
} from "./models/distance-function-create-vector-index-action.js";
export {
  DistanceFunctionVectorIndex,
  distanceFunctionVectorIndexSchema,
} from "./models/distance-function-vector-index.js";
export {
  DistanceFunctionVectorIndexDescription,
  distanceFunctionVectorIndexDescriptionSchema,
} from "./models/distance-function-vector-index-description.js";
export {
  enableKinesisStreamingConfigurationSchema,
  type EnableKinesisStreamingConfiguration,
} from "./models/enable-kinesis-streaming-configuration.js";
export { endpointSchema, type Endpoint } from "./models/endpoint.js";
export { eventSchema, type Event } from "./models/event.js";
export { EventName, eventNameSchema } from "./models/event-name.js";
export { executeStatementInputSchema, type ExecuteStatementInput } from "./models/execute-statement-input.js";
export {
  executeStatementOutputSchema,
  type ExecuteStatementOutput,
} from "./models/execute-statement-output.js";
export {
  executeTransactionInputSchema,
  type ExecuteTransactionInput,
} from "./models/execute-transaction-input.js";
export {
  executeTransactionOutputSchema,
  type ExecuteTransactionOutput,
} from "./models/execute-transaction-output.js";
export {
  expectedAttributeValueSchema,
  type ExpectedAttributeValue,
} from "./models/expected-attribute-value.js";
export {
  expiredIteratorExceptionSchema,
  type ExpiredIteratorException,
} from "./models/expired-iterator-exception.js";
export {
  expiredIteratorExceptionErrorSchema,
  type ExpiredIteratorExceptionError,
} from "./models/expired-iterator-exception-error.js";
export {
  exportConflictExceptionSchema,
  type ExportConflictException,
} from "./models/export-conflict-exception.js";
export {
  exportConflictExceptionErrorSchema,
  type ExportConflictExceptionError,
} from "./models/export-conflict-exception-error.js";
export { exportDescriptionSchema, type ExportDescription } from "./models/export-description.js";
export { ExportFormat, exportFormatSchema } from "./models/export-format.js";
export {
  ExportFormatExportTableToPointInTimeInput,
  exportFormatExportTableToPointInTimeInputSchema,
} from "./models/export-format-export-table-to-point-in-time-input.js";
export {
  exportNotFoundExceptionSchema,
  type ExportNotFoundException,
} from "./models/export-not-found-exception.js";
export {
  exportNotFoundExceptionErrorSchema,
  type ExportNotFoundExceptionError,
} from "./models/export-not-found-exception-error.js";
export { ExportStatus, exportStatusSchema } from "./models/export-status.js";
export { exportSummarySchema, type ExportSummary } from "./models/export-summary.js";
export {
  exportTableToPointInTimeInputSchema,
  type ExportTableToPointInTimeInput,
} from "./models/export-table-to-point-in-time-input.js";
export {
  exportTableToPointInTimeOutputSchema,
  type ExportTableToPointInTimeOutput,
} from "./models/export-table-to-point-in-time-output.js";
export { ExportType, exportTypeSchema } from "./models/export-type.js";
export {
  ExportTypeExportTableToPointInTimeInput,
  exportTypeExportTableToPointInTimeInputSchema,
} from "./models/export-type-export-table-to-point-in-time-input.js";
export { ExportViewType, exportViewTypeSchema } from "./models/export-view-type.js";
export { failureExceptionSchema, type FailureException } from "./models/failure-exception.js";
export { filterSpecificationSchema, type FilterSpecification } from "./models/filter-specification.js";
export { getSchema, type Get } from "./models/get.js";
export { getItemInputSchema, type GetItemInput } from "./models/get-item-input.js";
export { getItemOutputSchema, type GetItemOutput } from "./models/get-item-output.js";
export { getRecordsInputSchema, type GetRecordsInput } from "./models/get-records-input.js";
export { getRecordsOutputSchema, type GetRecordsOutput } from "./models/get-records-output.js";
export {
  getResourcePolicyInputSchema,
  type GetResourcePolicyInput,
} from "./models/get-resource-policy-input.js";
export {
  getResourcePolicyOutputSchema,
  type GetResourcePolicyOutput,
} from "./models/get-resource-policy-output.js";
export {
  getShardIteratorInputSchema,
  type GetShardIteratorInput,
} from "./models/get-shard-iterator-input.js";
export {
  getShardIteratorOutputSchema,
  type GetShardIteratorOutput,
} from "./models/get-shard-iterator-output.js";
export { globalSecondaryIndexSchema, type GlobalSecondaryIndex } from "./models/global-secondary-index.js";
export {
  globalSecondaryIndexAutoScalingUpdateSchema,
  type GlobalSecondaryIndexAutoScalingUpdate,
} from "./models/global-secondary-index-auto-scaling-update.js";
export {
  globalSecondaryIndexDescriptionSchema,
  type GlobalSecondaryIndexDescription,
} from "./models/global-secondary-index-description.js";
export {
  globalSecondaryIndexInfoSchema,
  type GlobalSecondaryIndexInfo,
} from "./models/global-secondary-index-info.js";
export {
  globalSecondaryIndexUpdateSchema,
  type GlobalSecondaryIndexUpdate,
} from "./models/global-secondary-index-update.js";
export {
  globalSecondaryIndexWarmThroughputDescriptionSchema,
  type GlobalSecondaryIndexWarmThroughputDescription,
} from "./models/global-secondary-index-warm-throughput-description.js";
export { globalTableSchema, type GlobalTable } from "./models/global-table.js";
export {
  globalTableAlreadyExistsExceptionSchema,
  type GlobalTableAlreadyExistsException,
} from "./models/global-table-already-exists-exception.js";
export {
  globalTableAlreadyExistsExceptionErrorSchema,
  type GlobalTableAlreadyExistsExceptionError,
} from "./models/global-table-already-exists-exception-error.js";
export { GlobalTableBillingMode, globalTableBillingModeSchema } from "./models/global-table-billing-mode.js";
export {
  globalTableDescriptionSchema,
  type GlobalTableDescription,
} from "./models/global-table-description.js";
export {
  globalTableGlobalSecondaryIndexSettingsUpdateSchema,
  type GlobalTableGlobalSecondaryIndexSettingsUpdate,
} from "./models/global-table-global-secondary-index-settings-update.js";
export {
  globalTableNotFoundExceptionSchema,
  type GlobalTableNotFoundException,
} from "./models/global-table-not-found-exception.js";
export {
  globalTableNotFoundExceptionErrorSchema,
  type GlobalTableNotFoundExceptionError,
} from "./models/global-table-not-found-exception-error.js";
export {
  GlobalTableSettingsReplicationMode,
  globalTableSettingsReplicationModeSchema,
} from "./models/global-table-settings-replication-mode.js";
export {
  GlobalTableSettingsReplicationModeAmazonDynamoDbTablesApi,
  globalTableSettingsReplicationModeAmazonDynamoDbTablesApiSchema,
} from "./models/global-table-settings-replication-mode-amazon-dynamo-db-tables-api.js";
export {
  GlobalTableSettingsReplicationModeReplicaDescription,
  globalTableSettingsReplicationModeReplicaDescriptionSchema,
} from "./models/global-table-settings-replication-mode-replica-description.js";
export {
  GlobalTableSettingsReplicationModeTableDescription,
  globalTableSettingsReplicationModeTableDescriptionSchema,
} from "./models/global-table-settings-replication-mode-table-description.js";
export {
  GlobalTableSettingsReplicationModeUpdateTableInput,
  globalTableSettingsReplicationModeUpdateTableInputSchema,
} from "./models/global-table-settings-replication-mode-update-table-input.js";
export { GlobalTableStatus, globalTableStatusSchema } from "./models/global-table-status.js";
export {
  globalTableWitnessDescriptionSchema,
  type GlobalTableWitnessDescription,
} from "./models/global-table-witness-description.js";
export {
  globalTableWitnessGroupUpdateSchema,
  type GlobalTableWitnessGroupUpdate,
} from "./models/global-table-witness-group-update.js";
export {
  idempotentParameterMismatchExceptionSchema,
  type IdempotentParameterMismatchException,
} from "./models/idempotent-parameter-mismatch-exception.js";
export {
  idempotentParameterMismatchExceptionErrorSchema,
  type IdempotentParameterMismatchExceptionError,
} from "./models/idempotent-parameter-mismatch-exception-error.js";
export { identitySchema, type Identity } from "./models/identity.js";
export {
  importConflictExceptionSchema,
  type ImportConflictException,
} from "./models/import-conflict-exception.js";
export {
  importConflictExceptionErrorSchema,
  type ImportConflictExceptionError,
} from "./models/import-conflict-exception-error.js";
export {
  importNotFoundExceptionSchema,
  type ImportNotFoundException,
} from "./models/import-not-found-exception.js";
export {
  importNotFoundExceptionErrorSchema,
  type ImportNotFoundExceptionError,
} from "./models/import-not-found-exception-error.js";
export { ImportStatus, importStatusSchema } from "./models/import-status.js";
export {
  ImportStatusImportSummary,
  importStatusImportSummarySchema,
} from "./models/import-status-import-summary.js";
export { importSummarySchema, type ImportSummary } from "./models/import-summary.js";
export {
  importTableDescriptionSchema,
  type ImportTableDescription,
} from "./models/import-table-description.js";
export {
  importTableDescriptionAmazonDynamoDbTablesApiSchema,
  type ImportTableDescriptionAmazonDynamoDbTablesApi,
} from "./models/import-table-description-amazon-dynamo-db-tables-api.js";
export { importTableInputSchema, type ImportTableInput } from "./models/import-table-input.js";
export { importTableOutputSchema, type ImportTableOutput } from "./models/import-table-output.js";
export {
  increaseReplicationFactorRequestSchema,
  type IncreaseReplicationFactorRequest,
} from "./models/increase-replication-factor-request.js";
export {
  increaseReplicationFactorResponseSchema,
  type IncreaseReplicationFactorResponse,
} from "./models/increase-replication-factor-response.js";
export {
  incrementalExportSpecificationSchema,
  type IncrementalExportSpecification,
} from "./models/incremental-export-specification.js";
export { IndexStatus, indexStatusSchema } from "./models/index-status.js";
export {
  IndexStatusAmazonDynamoDbGlobalTablesApi,
  indexStatusAmazonDynamoDbGlobalTablesApiSchema,
} from "./models/index-status-amazon-dynamo-db-global-tables-api.js";
export {
  IndexStatusReplicaGlobalSecondaryIndexAutoScalingDescription,
  indexStatusReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema,
} from "./models/index-status-replica-global-secondary-index-auto-scaling-description.js";
export {
  IndexStatusVectorIndexDescription,
  indexStatusVectorIndexDescriptionSchema,
} from "./models/index-status-vector-index-description.js";
export { InputCompressionType, inputCompressionTypeSchema } from "./models/input-compression-type.js";
export {
  InputCompressionTypeAmazonDynamoDbExportsImportsApi,
  inputCompressionTypeAmazonDynamoDbExportsImportsApiSchema,
} from "./models/input-compression-type-amazon-dynamo-db-exports-imports-api.js";
export {
  InputCompressionTypeImportTableInput,
  inputCompressionTypeImportTableInputSchema,
} from "./models/input-compression-type-import-table-input.js";
export { InputFormat, inputFormatSchema } from "./models/input-format.js";
export { inputFormatOptionsSchema, type InputFormatOptions } from "./models/input-format-options.js";
export {
  InputFormatAmazonDynamoDbExportsImportsApi,
  inputFormatAmazonDynamoDbExportsImportsApiSchema,
} from "./models/input-format-amazon-dynamo-db-exports-imports-api.js";
export {
  InputFormatImportSummary,
  inputFormatImportSummarySchema,
} from "./models/input-format-import-summary.js";
export {
  InputFormatImportTableInput,
  inputFormatImportTableInputSchema,
} from "./models/input-format-import-table-input.js";
export { inputS3ConfigurationSchema, type InputS3Configuration } from "./models/input-s3-configuration.js";
export {
  insufficientClusterCapacityFaultSchema,
  type InsufficientClusterCapacityFault,
} from "./models/insufficient-cluster-capacity-fault.js";
export {
  insufficientClusterCapacityFaultErrorSchema,
  type InsufficientClusterCapacityFaultError,
} from "./models/insufficient-cluster-capacity-fault-error.js";
export { internalServerErrorSchema, type InternalServerError } from "./models/internal-server-error.js";
export {
  internalServerErrorErrorSchema,
  type InternalServerErrorError,
} from "./models/internal-server-error-error.js";
export { invalidArnFaultSchema, type InvalidArnFault } from "./models/invalid-arn-fault.js";
export { invalidArnFaultErrorSchema, type InvalidArnFaultError } from "./models/invalid-arn-fault-error.js";
export {
  invalidClusterStateFaultSchema,
  type InvalidClusterStateFault,
} from "./models/invalid-cluster-state-fault.js";
export {
  invalidClusterStateFaultErrorSchema,
  type InvalidClusterStateFaultError,
} from "./models/invalid-cluster-state-fault-error.js";
export {
  invalidEndpointExceptionSchema,
  type InvalidEndpointException,
} from "./models/invalid-endpoint-exception.js";
export {
  invalidEndpointExceptionErrorSchema,
  type InvalidEndpointExceptionError,
} from "./models/invalid-endpoint-exception-error.js";
export {
  invalidParameterCombinationExceptionSchema,
  type InvalidParameterCombinationException,
} from "./models/invalid-parameter-combination-exception.js";
export {
  invalidParameterCombinationExceptionErrorSchema,
  type InvalidParameterCombinationExceptionError,
} from "./models/invalid-parameter-combination-exception-error.js";
export {
  invalidRestoreTimeExceptionSchema,
  type InvalidRestoreTimeException,
} from "./models/invalid-restore-time-exception.js";
export {
  invalidRestoreTimeExceptionErrorSchema,
  type InvalidRestoreTimeExceptionError,
} from "./models/invalid-restore-time-exception-error.js";
export { invalidSubnetSchema, type InvalidSubnet } from "./models/invalid-subnet.js";
export { invalidSubnetErrorSchema, type InvalidSubnetError } from "./models/invalid-subnet-error.js";
export { IsModifiable, isModifiableSchema } from "./models/is-modifiable.js";
export { itemCollectionMetricsSchema, type ItemCollectionMetrics } from "./models/item-collection-metrics.js";
export {
  itemCollectionSizeLimitExceededExceptionSchema,
  type ItemCollectionSizeLimitExceededException,
} from "./models/item-collection-size-limit-exceeded-exception.js";
export {
  itemCollectionSizeLimitExceededExceptionErrorSchema,
  type ItemCollectionSizeLimitExceededExceptionError,
} from "./models/item-collection-size-limit-exceeded-exception-error.js";
export { itemResponseSchema, type ItemResponse } from "./models/item-response.js";
export { keySchemaElementSchema, type KeySchemaElement } from "./models/key-schema-element.js";
export { KeyType, keyTypeSchema } from "./models/key-type.js";
export { keysAndAttributesSchema, type KeysAndAttributes } from "./models/keys-and-attributes.js";
export {
  kinesisDataStreamDestinationSchema,
  type KinesisDataStreamDestination,
} from "./models/kinesis-data-stream-destination.js";
export {
  kinesisStreamingDestinationInputSchema,
  type KinesisStreamingDestinationInput,
} from "./models/kinesis-streaming-destination-input.js";
export {
  kinesisStreamingDestinationOutputSchema,
  type KinesisStreamingDestinationOutput,
} from "./models/kinesis-streaming-destination-output.js";
export {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "./models/limit-exceeded-exception.js";
export {
  limitExceededExceptionErrorSchema,
  type LimitExceededExceptionError,
} from "./models/limit-exceeded-exception-error.js";
export { listBackupsInputSchema, type ListBackupsInput } from "./models/list-backups-input.js";
export { listBackupsOutputSchema, type ListBackupsOutput } from "./models/list-backups-output.js";
export {
  listBulkOperationsInputSchema,
  type ListBulkOperationsInput,
} from "./models/list-bulk-operations-input.js";
export {
  listBulkOperationsOutputSchema,
  type ListBulkOperationsOutput,
} from "./models/list-bulk-operations-output.js";
export {
  listContributorInsightsInputSchema,
  type ListContributorInsightsInput,
} from "./models/list-contributor-insights-input.js";
export {
  listContributorInsightsOutputSchema,
  type ListContributorInsightsOutput,
} from "./models/list-contributor-insights-output.js";
export { listExportsInputSchema, type ListExportsInput } from "./models/list-exports-input.js";
export { listExportsOutputSchema, type ListExportsOutput } from "./models/list-exports-output.js";
export {
  listGlobalTablesInputSchema,
  type ListGlobalTablesInput,
} from "./models/list-global-tables-input.js";
export {
  listGlobalTablesOutputSchema,
  type ListGlobalTablesOutput,
} from "./models/list-global-tables-output.js";
export { listImportsInputSchema, type ListImportsInput } from "./models/list-imports-input.js";
export { listImportsOutputSchema, type ListImportsOutput } from "./models/list-imports-output.js";
export { listStreamsInputSchema, type ListStreamsInput } from "./models/list-streams-input.js";
export { listStreamsOutputSchema, type ListStreamsOutput } from "./models/list-streams-output.js";
export { listTablesInputSchema, type ListTablesInput } from "./models/list-tables-input.js";
export { listTablesOutputSchema, type ListTablesOutput } from "./models/list-tables-output.js";
export {
  listTagsOfResourceInputSchema,
  type ListTagsOfResourceInput,
} from "./models/list-tags-of-resource-input.js";
export {
  listTagsOfResourceOutputSchema,
  type ListTagsOfResourceOutput,
} from "./models/list-tags-of-resource-output.js";
export { listTagsRequestSchema, type ListTagsRequest } from "./models/list-tags-request.js";
export { listTagsResponseSchema, type ListTagsResponse } from "./models/list-tags-response.js";
export { localSecondaryIndexSchema, type LocalSecondaryIndex } from "./models/local-secondary-index.js";
export {
  localSecondaryIndexDescriptionSchema,
  type LocalSecondaryIndexDescription,
} from "./models/local-secondary-index-description.js";
export {
  localSecondaryIndexInfoSchema,
  type LocalSecondaryIndexInfo,
} from "./models/local-secondary-index-info.js";
export { MultiRegionConsistency, multiRegionConsistencySchema } from "./models/multi-region-consistency.js";
export {
  MultiRegionConsistencyUpdateTableInput,
  multiRegionConsistencyUpdateTableInputSchema,
} from "./models/multi-region-consistency-update-table-input.js";
export { NetworkType, networkTypeSchema } from "./models/network-type.js";
export {
  NetworkTypeCreateClusterRequest,
  networkTypeCreateClusterRequestSchema,
} from "./models/network-type-create-cluster-request.js";
export { nodeSchema, type Node } from "./models/node.js";
export {
  nodeTypeSpecificValueSchema,
  type NodeTypeSpecificValue,
} from "./models/node-type-specific-value.js";
export {
  notificationConfigurationSchema,
  type NotificationConfiguration,
} from "./models/notification-configuration.js";
export { onDemandThroughputSchema, type OnDemandThroughput } from "./models/on-demand-throughput.js";
export {
  onDemandThroughputOverrideSchema,
  type OnDemandThroughputOverride,
} from "./models/on-demand-throughput-override.js";
export { outputS3ConfigurationSchema, type OutputS3Configuration } from "./models/output-s3-configuration.js";
export { OutputType, outputTypeSchema } from "./models/output-type.js";
export { parameterSchema, type Parameter } from "./models/parameter.js";
export { parameterGroupSchema, type ParameterGroup } from "./models/parameter-group.js";
export {
  parameterGroupNotFoundFaultSchema,
  type ParameterGroupNotFoundFault,
} from "./models/parameter-group-not-found-fault.js";
export {
  parameterGroupNotFoundFaultErrorSchema,
  type ParameterGroupNotFoundFaultError,
} from "./models/parameter-group-not-found-fault-error.js";
export { parameterGroupStatusSchema, type ParameterGroupStatus } from "./models/parameter-group-status.js";
export { parameterNameValueSchema, type ParameterNameValue } from "./models/parameter-name-value.js";
export { ParameterType, parameterTypeSchema } from "./models/parameter-type.js";
export {
  parameterizedStatementSchema,
  type ParameterizedStatement,
} from "./models/parameterized-statement.js";
export { PerformanceTier, performanceTierSchema } from "./models/performance-tier.js";
export {
  PerformanceTierStartBulkPutItemsInput,
  performanceTierStartBulkPutItemsInputSchema,
} from "./models/performance-tier-start-bulk-put-items-input.js";
export {
  pointInTimeRecoveryDescriptionSchema,
  type PointInTimeRecoveryDescription,
} from "./models/point-in-time-recovery-description.js";
export {
  pointInTimeRecoverySpecificationSchema,
  type PointInTimeRecoverySpecification,
} from "./models/point-in-time-recovery-specification.js";
export {
  PointInTimeRecoveryStatus,
  pointInTimeRecoveryStatusSchema,
} from "./models/point-in-time-recovery-status.js";
export {
  policyNotFoundExceptionSchema,
  type PolicyNotFoundException,
} from "./models/policy-not-found-exception.js";
export {
  policyNotFoundExceptionErrorSchema,
  type PolicyNotFoundExceptionError,
} from "./models/policy-not-found-exception-error.js";
export { projectionSchema, type Projection } from "./models/projection.js";
export { ProjectionType, projectionTypeSchema } from "./models/projection-type.js";
export { provisionedThroughputSchema, type ProvisionedThroughput } from "./models/provisioned-throughput.js";
export {
  provisionedThroughputDescriptionSchema,
  type ProvisionedThroughputDescription,
} from "./models/provisioned-throughput-description.js";
export {
  provisionedThroughputExceededExceptionSchema,
  type ProvisionedThroughputExceededException,
} from "./models/provisioned-throughput-exceeded-exception.js";
export {
  provisionedThroughputExceededExceptionErrorSchema,
  type ProvisionedThroughputExceededExceptionError,
} from "./models/provisioned-throughput-exceeded-exception-error.js";
export {
  provisionedThroughputOverrideSchema,
  type ProvisionedThroughputOverride,
} from "./models/provisioned-throughput-override.js";
export { putSchema, type Put } from "./models/put.js";
export { putItemInputSchema, type PutItemInput } from "./models/put-item-input.js";
export { putItemOutputSchema, type PutItemOutput } from "./models/put-item-output.js";
export { putRequestSchema, type PutRequest } from "./models/put-request.js";
export {
  putResourcePolicyInputSchema,
  type PutResourcePolicyInput,
} from "./models/put-resource-policy-input.js";
export {
  putResourcePolicyOutputSchema,
  type PutResourcePolicyOutput,
} from "./models/put-resource-policy-output.js";
export { queryInputSchema, type QueryInput } from "./models/query-input.js";
export { queryOutputSchema, type QueryOutput } from "./models/query-output.js";
export { rebootNodeRequestSchema, type RebootNodeRequest } from "./models/reboot-node-request.js";
export { rebootNodeResponseSchema, type RebootNodeResponse } from "./models/reboot-node-response.js";
export { recordModelSchema, type RecordModel } from "./models/record-model.js";
export { replicaSchema, type Replica } from "./models/replica.js";
export {
  replicaAutoScalingDescriptionSchema,
  type ReplicaAutoScalingDescription,
} from "./models/replica-auto-scaling-description.js";
export {
  replicaAutoScalingUpdateSchema,
  type ReplicaAutoScalingUpdate,
} from "./models/replica-auto-scaling-update.js";
export { replicaDescriptionSchema, type ReplicaDescription } from "./models/replica-description.js";
export {
  replicaDescriptionAmazonDynamoDbTablesApiSchema,
  type ReplicaDescriptionAmazonDynamoDbTablesApi,
} from "./models/replica-description-amazon-dynamo-db-tables-api.js";
export {
  replicaGlobalSecondaryIndexSchema,
  type ReplicaGlobalSecondaryIndex,
} from "./models/replica-global-secondary-index.js";
export {
  replicaGlobalSecondaryIndexAutoScalingDescriptionSchema,
  type ReplicaGlobalSecondaryIndexAutoScalingDescription,
} from "./models/replica-global-secondary-index-auto-scaling-description.js";
export {
  replicaGlobalSecondaryIndexAutoScalingUpdateSchema,
  type ReplicaGlobalSecondaryIndexAutoScalingUpdate,
} from "./models/replica-global-secondary-index-auto-scaling-update.js";
export {
  replicaGlobalSecondaryIndexDescriptionSchema,
  type ReplicaGlobalSecondaryIndexDescription,
} from "./models/replica-global-secondary-index-description.js";
export {
  replicaGlobalSecondaryIndexSettingsDescriptionSchema,
  type ReplicaGlobalSecondaryIndexSettingsDescription,
} from "./models/replica-global-secondary-index-settings-description.js";
export {
  replicaGlobalSecondaryIndexSettingsUpdateSchema,
  type ReplicaGlobalSecondaryIndexSettingsUpdate,
} from "./models/replica-global-secondary-index-settings-update.js";
export {
  replicaSettingsDescriptionSchema,
  type ReplicaSettingsDescription,
} from "./models/replica-settings-description.js";
export { replicaSettingsUpdateSchema, type ReplicaSettingsUpdate } from "./models/replica-settings-update.js";
export { ReplicaStatus, replicaStatusSchema } from "./models/replica-status.js";
export {
  ReplicaStatusReplicaAutoScalingDescription,
  replicaStatusReplicaAutoScalingDescriptionSchema,
} from "./models/replica-status-replica-auto-scaling-description.js";
export {
  ReplicaStatusReplicaSettingsDescription,
  replicaStatusReplicaSettingsDescriptionSchema,
} from "./models/replica-status-replica-settings-description.js";
export { ReplicaTableClass, replicaTableClassSchema } from "./models/replica-table-class.js";
export { replicaUpdateSchema, type ReplicaUpdate } from "./models/replica-update.js";
export {
  replicationGroupUpdateSchema,
  type ReplicationGroupUpdate,
} from "./models/replication-group-update.js";
export { requestLimitExceededSchema, type RequestLimitExceeded } from "./models/request-limit-exceeded.js";
export {
  requestLimitExceededErrorSchema,
  type RequestLimitExceededError,
} from "./models/request-limit-exceeded-error.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { restoreSummarySchema, type RestoreSummary } from "./models/restore-summary.js";
export {
  restoreTableFromBackupInputSchema,
  type RestoreTableFromBackupInput,
} from "./models/restore-table-from-backup-input.js";
export {
  restoreTableFromBackupOutputSchema,
  type RestoreTableFromBackupOutput,
} from "./models/restore-table-from-backup-output.js";
export {
  restoreTableToPointInTimeInputSchema,
  type RestoreTableToPointInTimeInput,
} from "./models/restore-table-to-point-in-time-input.js";
export {
  restoreTableToPointInTimeOutputSchema,
  type RestoreTableToPointInTimeOutput,
} from "./models/restore-table-to-point-in-time-output.js";
export { ReturnConsumedCapacity, returnConsumedCapacitySchema } from "./models/return-consumed-capacity.js";
export {
  ReturnConsumedCapacityExecuteTransactionInput,
  returnConsumedCapacityExecuteTransactionInputSchema,
} from "./models/return-consumed-capacity-execute-transaction-input.js";
export {
  ReturnConsumedCapacityTransactGetItemsInput,
  returnConsumedCapacityTransactGetItemsInputSchema,
} from "./models/return-consumed-capacity-transact-get-items-input.js";
export {
  ReturnConsumedCapacityTransactWriteItemsInput,
  returnConsumedCapacityTransactWriteItemsInputSchema,
} from "./models/return-consumed-capacity-transact-write-items-input.js";
export {
  ReturnItemCollectionMetrics,
  returnItemCollectionMetricsSchema,
} from "./models/return-item-collection-metrics.js";
export {
  ReturnItemCollectionMetricsAmazonDynamoDbBulkOperationApi,
  returnItemCollectionMetricsAmazonDynamoDbBulkOperationApiSchema,
} from "./models/return-item-collection-metrics-amazon-dynamo-db-bulk-operation-api.js";
export { ReturnValues, returnValuesSchema } from "./models/return-values.js";
export {
  ReturnValuesOnConditionCheckFailure,
  returnValuesOnConditionCheckFailureSchema,
} from "./models/return-values-on-condition-check-failure.js";
export {
  ReturnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApi,
  returnValuesOnConditionCheckFailureAmazonDynamoDbBulkOperationApiSchema,
} from "./models/return-values-on-condition-check-failure-amazon-dynamo-db-bulk-operation-api.js";
export {
  ReturnValuesOnConditionCheckFailureAmazonDynamoDbItemsApi,
  returnValuesOnConditionCheckFailureAmazonDynamoDbItemsApiSchema,
} from "./models/return-values-on-condition-check-failure-amazon-dynamo-db-items-api.js";
export {
  ReturnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApi,
  returnValuesOnConditionCheckFailureAmazonDynamoDbQueriesApiSchema,
} from "./models/return-values-on-condition-check-failure-amazon-dynamo-db-queries-api.js";
export {
  ReturnValuesOnConditionCheckFailureDelete,
  returnValuesOnConditionCheckFailureDeleteSchema,
} from "./models/return-values-on-condition-check-failure-delete.js";
export {
  ReturnValuesOnConditionCheckFailureParameterizedStatement,
  returnValuesOnConditionCheckFailureParameterizedStatementSchema,
} from "./models/return-values-on-condition-check-failure-parameterized-statement.js";
export {
  ReturnValuesOnConditionCheckFailurePut,
  returnValuesOnConditionCheckFailurePutSchema,
} from "./models/return-values-on-condition-check-failure-put.js";
export {
  ReturnValuesOnConditionCheckFailurePutItemInput,
  returnValuesOnConditionCheckFailurePutItemInputSchema,
} from "./models/return-values-on-condition-check-failure-put-item-input.js";
export {
  ReturnValuesOnConditionCheckFailureUpdate,
  returnValuesOnConditionCheckFailureUpdateSchema,
} from "./models/return-values-on-condition-check-failure-update.js";
export {
  ReturnValuesOnConditionCheckFailureUpdateItemInput,
  returnValuesOnConditionCheckFailureUpdateItemInputSchema,
} from "./models/return-values-on-condition-check-failure-update-item-input.js";
export {
  ReturnValuesPutItemInput,
  returnValuesPutItemInputSchema,
} from "./models/return-values-put-item-input.js";
export {
  ReturnValuesUpdateItemInput,
  returnValuesUpdateItemInputSchema,
} from "./models/return-values-update-item-input.js";
export { s3BucketSourceSchema, type S3BucketSource } from "./models/s3-bucket-source.js";
export { S3SseAlgorithm, s3SseAlgorithmSchema } from "./models/s3-sse-algorithm.js";
export {
  S3SseAlgorithmAmazonDynamoDbExportsImportsApi,
  s3SseAlgorithmAmazonDynamoDbExportsImportsApiSchema,
} from "./models/s3-sse-algorithm-amazon-dynamo-db-exports-imports-api.js";
export {
  S3SseAlgorithmExportTableToPointInTimeInput,
  s3SseAlgorithmExportTableToPointInTimeInputSchema,
} from "./models/s3-sse-algorithm-export-table-to-point-in-time-input.js";
export { sseDescriptionSchema, type SseDescription } from "./models/sse-description.js";
export {
  sseDescriptionAmazonDynamoDbTablesApiSchema,
  type SseDescriptionAmazonDynamoDbTablesApi,
} from "./models/sse-description-amazon-dynamo-db-tables-api.js";
export { sseSpecificationSchema, type SseSpecification } from "./models/sse-specification.js";
export { SseType, sseTypeSchema } from "./models/sse-type.js";
export { scanInputSchema, type ScanInput } from "./models/scan-input.js";
export { scanOutputSchema, type ScanOutput } from "./models/scan-output.js";
export { searchResultItemSchema, type SearchResultItem } from "./models/search-result-item.js";
export { searchSchemaElementSchema, type SearchSchemaElement } from "./models/search-schema-element.js";
export {
  SearchSchemaElementType,
  searchSchemaElementTypeSchema,
} from "./models/search-schema-element-type.js";
export { searchVectorsInputSchema, type SearchVectorsInput } from "./models/search-vectors-input.js";
export { searchVectorsOutputSchema, type SearchVectorsOutput } from "./models/search-vectors-output.js";
export {
  securityGroupMembershipSchema,
  type SecurityGroupMembership,
} from "./models/security-group-membership.js";
export { Select, selectSchema } from "./models/select.js";
export { sequenceNumberRangeSchema, type SequenceNumberRange } from "./models/sequence-number-range.js";
export {
  serviceLinkedRoleNotFoundFaultSchema,
  type ServiceLinkedRoleNotFoundFault,
} from "./models/service-linked-role-not-found-fault.js";
export {
  serviceLinkedRoleNotFoundFaultErrorSchema,
  type ServiceLinkedRoleNotFoundFaultError,
} from "./models/service-linked-role-not-found-fault-error.js";
export { shardSchema, type Shard } from "./models/shard.js";
export { shardFilterSchema, type ShardFilter } from "./models/shard-filter.js";
export { ShardIteratorType, shardIteratorTypeSchema } from "./models/shard-iterator-type.js";
export { sourceTableDetailsSchema, type SourceTableDetails } from "./models/source-table-details.js";
export {
  sourceTableFeatureDetailsSchema,
  type SourceTableFeatureDetails,
} from "./models/source-table-feature-details.js";
export { SourceType, sourceTypeSchema } from "./models/source-type.js";
export { SourceTypeEvent, sourceTypeEventSchema } from "./models/source-type-event.js";
export {
  startBulkPutItemsInputSchema,
  type StartBulkPutItemsInput,
} from "./models/start-bulk-put-items-input.js";
export {
  startBulkPutItemsOutputSchema,
  type StartBulkPutItemsOutput,
} from "./models/start-bulk-put-items-output.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusAmazonDynamoDbBulkOperationApi,
  statusAmazonDynamoDbBulkOperationApiSchema,
} from "./models/status-amazon-dynamo-db-bulk-operation-api.js";
export {
  StatusGlobalSecondaryIndexWarmThroughputDescription,
  statusGlobalSecondaryIndexWarmThroughputDescriptionSchema,
} from "./models/status-global-secondary-index-warm-throughput-description.js";
export { StatusSseDescription, statusSseDescriptionSchema } from "./models/status-sse-description.js";
export {
  StatusTableWarmThroughputDescription,
  statusTableWarmThroughputDescriptionSchema,
} from "./models/status-table-warm-throughput-description.js";
export { streamSchema, type Stream } from "./models/stream.js";
export { streamDescriptionSchema, type StreamDescription } from "./models/stream-description.js";
export { streamRecordSchema, type StreamRecord } from "./models/stream-record.js";
export { streamSpecificationSchema, type StreamSpecification } from "./models/stream-specification.js";
export { StreamStatus, streamStatusSchema } from "./models/stream-status.js";
export { StreamViewType, streamViewTypeSchema } from "./models/stream-view-type.js";
export {
  StreamViewTypeAmazonDynamoDbOperationsApi,
  streamViewTypeAmazonDynamoDbOperationsApiSchema,
} from "./models/stream-view-type-amazon-dynamo-db-operations-api.js";
export {
  StreamViewTypeStreamRecord,
  streamViewTypeStreamRecordSchema,
} from "./models/stream-view-type-stream-record.js";
export { subnetSchema, type Subnet } from "./models/subnet.js";
export { subnetGroupSchema, type SubnetGroup } from "./models/subnet-group.js";
export {
  subnetGroupNotFoundFaultSchema,
  type SubnetGroupNotFoundFault,
} from "./models/subnet-group-not-found-fault.js";
export {
  subnetGroupNotFoundFaultErrorSchema,
  type SubnetGroupNotFoundFaultError,
} from "./models/subnet-group-not-found-fault-error.js";
export { SupportedNetworkType, supportedNetworkTypeSchema } from "./models/supported-network-type.js";
export {
  tableAutoScalingDescriptionSchema,
  type TableAutoScalingDescription,
} from "./models/table-auto-scaling-description.js";
export { TableClass, tableClassSchema } from "./models/table-class.js";
export { TableClassOverride, tableClassOverrideSchema } from "./models/table-class-override.js";
export { tableClassSummarySchema, type TableClassSummary } from "./models/table-class-summary.js";
export {
  tableClassSummaryAmazonDynamoDbTablesApiSchema,
  type TableClassSummaryAmazonDynamoDbTablesApi,
} from "./models/table-class-summary-amazon-dynamo-db-tables-api.js";
export {
  TableClassAmazonDynamoDbTablesApi,
  tableClassAmazonDynamoDbTablesApiSchema,
} from "./models/table-class-amazon-dynamo-db-tables-api.js";
export {
  TableClassTableClassSummary,
  tableClassTableClassSummarySchema,
} from "./models/table-class-table-class-summary.js";
export {
  TableClassUpdateTableInput,
  tableClassUpdateTableInputSchema,
} from "./models/table-class-update-table-input.js";
export {
  tableCreationParametersSchema,
  type TableCreationParameters,
} from "./models/table-creation-parameters.js";
export {
  tableCreationParametersAmazonDynamoDbTablesApiSchema,
  type TableCreationParametersAmazonDynamoDbTablesApi,
} from "./models/table-creation-parameters-amazon-dynamo-db-tables-api.js";
export { tableDescriptionSchema, type TableDescription } from "./models/table-description.js";
export {
  tableNotFoundExceptionSchema,
  type TableNotFoundException,
} from "./models/table-not-found-exception.js";
export {
  tableNotFoundExceptionErrorSchema,
  type TableNotFoundExceptionError,
} from "./models/table-not-found-exception-error.js";
export { TableStatus, tableStatusSchema } from "./models/table-status.js";
export {
  TableStatusTableAutoScalingDescription,
  tableStatusTableAutoScalingDescriptionSchema,
} from "./models/table-status-table-auto-scaling-description.js";
export {
  tableWarmThroughputDescriptionSchema,
  type TableWarmThroughputDescription,
} from "./models/table-warm-throughput-description.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceInputSchema, type TagResourceInput } from "./models/tag-resource-input.js";
export { throttlingReasonSchema, type ThrottlingReason } from "./models/throttling-reason.js";
export {
  timeToLiveDescriptionSchema,
  type TimeToLiveDescription,
} from "./models/time-to-live-description.js";
export {
  timeToLiveSpecificationSchema,
  type TimeToLiveSpecification,
} from "./models/time-to-live-specification.js";
export { TimeToLiveStatus, timeToLiveStatusSchema } from "./models/time-to-live-status.js";
export { transactGetItemSchema, type TransactGetItem } from "./models/transact-get-item.js";
export {
  transactGetItemsInputSchema,
  type TransactGetItemsInput,
} from "./models/transact-get-items-input.js";
export {
  transactGetItemsOutputSchema,
  type TransactGetItemsOutput,
} from "./models/transact-get-items-output.js";
export { transactWriteItemSchema, type TransactWriteItem } from "./models/transact-write-item.js";
export {
  transactWriteItemsInputSchema,
  type TransactWriteItemsInput,
} from "./models/transact-write-items-input.js";
export {
  transactWriteItemsInputAmazonDynamoDbTransactionsApiSchema,
  type TransactWriteItemsInputAmazonDynamoDbTransactionsApi,
} from "./models/transact-write-items-input-amazon-dynamo-db-transactions-api.js";
export {
  transactWriteItemsOutputSchema,
  type TransactWriteItemsOutput,
} from "./models/transact-write-items-output.js";
export { Type, typeSchema } from "./models/type.js";
export { untagResourceInputSchema, type UntagResourceInput } from "./models/untag-resource-input.js";
export { updateSchema, type Update } from "./models/update.js";
export { updateClusterRequestSchema, type UpdateClusterRequest } from "./models/update-cluster-request.js";
export { updateClusterResponseSchema, type UpdateClusterResponse } from "./models/update-cluster-response.js";
export {
  updateContinuousBackupsInputSchema,
  type UpdateContinuousBackupsInput,
} from "./models/update-continuous-backups-input.js";
export {
  updateContinuousBackupsOutputSchema,
  type UpdateContinuousBackupsOutput,
} from "./models/update-continuous-backups-output.js";
export {
  updateContributorInsightsInputSchema,
  type UpdateContributorInsightsInput,
} from "./models/update-contributor-insights-input.js";
export {
  updateContributorInsightsOutputSchema,
  type UpdateContributorInsightsOutput,
} from "./models/update-contributor-insights-output.js";
export {
  updateGlobalSecondaryIndexActionSchema,
  type UpdateGlobalSecondaryIndexAction,
} from "./models/update-global-secondary-index-action.js";
export {
  updateGlobalTableInputSchema,
  type UpdateGlobalTableInput,
} from "./models/update-global-table-input.js";
export {
  updateGlobalTableOutputSchema,
  type UpdateGlobalTableOutput,
} from "./models/update-global-table-output.js";
export {
  updateGlobalTableSettingsInputSchema,
  type UpdateGlobalTableSettingsInput,
} from "./models/update-global-table-settings-input.js";
export {
  updateGlobalTableSettingsOutputSchema,
  type UpdateGlobalTableSettingsOutput,
} from "./models/update-global-table-settings-output.js";
export { updateItemInputSchema, type UpdateItemInput } from "./models/update-item-input.js";
export { updateItemOutputSchema, type UpdateItemOutput } from "./models/update-item-output.js";
export {
  updateKinesisStreamingConfigurationSchema,
  type UpdateKinesisStreamingConfiguration,
} from "./models/update-kinesis-streaming-configuration.js";
export {
  updateKinesisStreamingDestinationInputSchema,
  type UpdateKinesisStreamingDestinationInput,
} from "./models/update-kinesis-streaming-destination-input.js";
export {
  updateKinesisStreamingDestinationOutputSchema,
  type UpdateKinesisStreamingDestinationOutput,
} from "./models/update-kinesis-streaming-destination-output.js";
export {
  updateParameterGroupRequestSchema,
  type UpdateParameterGroupRequest,
} from "./models/update-parameter-group-request.js";
export {
  updateParameterGroupResponseSchema,
  type UpdateParameterGroupResponse,
} from "./models/update-parameter-group-response.js";
export {
  updateReplicationGroupMemberActionSchema,
  type UpdateReplicationGroupMemberAction,
} from "./models/update-replication-group-member-action.js";
export {
  updateSubnetGroupRequestSchema,
  type UpdateSubnetGroupRequest,
} from "./models/update-subnet-group-request.js";
export {
  updateSubnetGroupResponseSchema,
  type UpdateSubnetGroupResponse,
} from "./models/update-subnet-group-response.js";
export { updateTableInputSchema, type UpdateTableInput } from "./models/update-table-input.js";
export { updateTableOutputSchema, type UpdateTableOutput } from "./models/update-table-output.js";
export {
  updateTableReplicaAutoScalingInputSchema,
  type UpdateTableReplicaAutoScalingInput,
} from "./models/update-table-replica-auto-scaling-input.js";
export {
  updateTableReplicaAutoScalingOutputSchema,
  type UpdateTableReplicaAutoScalingOutput,
} from "./models/update-table-replica-auto-scaling-output.js";
export {
  updateTimeToLiveInputSchema,
  type UpdateTimeToLiveInput,
} from "./models/update-time-to-live-input.js";
export {
  updateTimeToLiveOutputSchema,
  type UpdateTimeToLiveOutput,
} from "./models/update-time-to-live-output.js";
export {
  vectorAttributeDefinitionSchema,
  type VectorAttributeDefinition,
} from "./models/vector-attribute-definition.js";
export { vectorCapacitySchema, type VectorCapacity } from "./models/vector-capacity.js";
export { vectorIndexSchema, type VectorIndex } from "./models/vector-index.js";
export {
  vectorIndexDescriptionSchema,
  type VectorIndexDescription,
} from "./models/vector-index-description.js";
export {
  vectorIndexDescriptionAmazonDynamoDbTablesApiSchema,
  type VectorIndexDescriptionAmazonDynamoDbTablesApi,
} from "./models/vector-index-description-amazon-dynamo-db-tables-api.js";
export { vectorIndexInfoSchema, type VectorIndexInfo } from "./models/vector-index-info.js";
export { vectorIndexUpdateSchema, type VectorIndexUpdate } from "./models/vector-index-update.js";
export { warmThroughputSchema, type WarmThroughput } from "./models/warm-throughput.js";
export { WitnessStatus, witnessStatusSchema } from "./models/witness-status.js";
export { writeRequestSchema, type WriteRequest } from "./models/write-request.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAmazonDynamoDbBatchApi,
  xAmzTargetAmazonDynamoDbBatchApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-batch-api.js";
export {
  XAmzTargetAmazonDynamoDbBulkOperationApi,
  xAmzTargetAmazonDynamoDbBulkOperationApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-bulk-operation-api.js";
export {
  XAmzTargetAmazonDynamoDbClusterApi,
  xAmzTargetAmazonDynamoDbClusterApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-cluster-api.js";
export {
  XAmzTargetAmazonDynamoDbContributorInsightsApi,
  xAmzTargetAmazonDynamoDbContributorInsightsApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-contributor-insights-api.js";
export {
  XAmzTargetAmazonDynamoDbExportsImportsApi,
  xAmzTargetAmazonDynamoDbExportsImportsApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-exports-imports-api.js";
export {
  XAmzTargetAmazonDynamoDbGlobalTablesApi,
  xAmzTargetAmazonDynamoDbGlobalTablesApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-global-tables-api.js";
export {
  XAmzTargetAmazonDynamoDbParameterGroupApi,
  xAmzTargetAmazonDynamoDbParameterGroupApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-parameter-group-api.js";
export {
  XAmzTargetAmazonDynamoDbQueriesApi,
  xAmzTargetAmazonDynamoDbQueriesApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-queries-api.js";
export {
  XAmzTargetAmazonDynamoDbResourcePoliciesApi,
  xAmzTargetAmazonDynamoDbResourcePoliciesApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-resource-policies-api.js";
export {
  XAmzTargetAmazonDynamoDbStreamsKinesisApi,
  xAmzTargetAmazonDynamoDbStreamsKinesisApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-streams-kinesis-api.js";
export {
  XAmzTargetAmazonDynamoDbSubnetGroupApi,
  xAmzTargetAmazonDynamoDbSubnetGroupApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-subnet-group-api.js";
export {
  XAmzTargetAmazonDynamoDbTablesApi,
  xAmzTargetAmazonDynamoDbTablesApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-tables-api.js";
export {
  XAmzTargetAmazonDynamoDbTagsApi,
  xAmzTargetAmazonDynamoDbTagsApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-tags-api.js";
export {
  XAmzTargetAmazonDynamoDbTtlApi,
  xAmzTargetAmazonDynamoDbTtlApiSchema,
} from "./models/xamz-target-amazon-dynamo-db-ttl-api.js";
export { XAmzTargetBatchGetItem, xAmzTargetBatchGetItemSchema } from "./models/xamz-target-batch-get-item.js";
export {
  XAmzTargetBatchWriteItem,
  xAmzTargetBatchWriteItemSchema,
} from "./models/xamz-target-batch-write-item.js";
export {
  XAmzTargetDecreaseReplicationFactor,
  xAmzTargetDecreaseReplicationFactorSchema,
} from "./models/xamz-target-decrease-replication-factor.js";
export { XAmzTargetDeleteBackup, xAmzTargetDeleteBackupSchema } from "./models/xamz-target-delete-backup.js";
export {
  XAmzTargetDeleteCluster,
  xAmzTargetDeleteClusterSchema,
} from "./models/xamz-target-delete-cluster.js";
export { XAmzTargetDeleteItem, xAmzTargetDeleteItemSchema } from "./models/xamz-target-delete-item.js";
export {
  XAmzTargetDeleteParameterGroup,
  xAmzTargetDeleteParameterGroupSchema,
} from "./models/xamz-target-delete-parameter-group.js";
export {
  XAmzTargetDeleteSubnetGroup,
  xAmzTargetDeleteSubnetGroupSchema,
} from "./models/xamz-target-delete-subnet-group.js";
export { XAmzTargetDeleteTable, xAmzTargetDeleteTableSchema } from "./models/xamz-target-delete-table.js";
export {
  XAmzTargetDescribeBackup,
  xAmzTargetDescribeBackupSchema,
} from "./models/xamz-target-describe-backup.js";
export {
  XAmzTargetDescribeBulkOperation,
  xAmzTargetDescribeBulkOperationSchema,
} from "./models/xamz-target-describe-bulk-operation.js";
export {
  XAmzTargetDescribeClusters,
  xAmzTargetDescribeClustersSchema,
} from "./models/xamz-target-describe-clusters.js";
export {
  XAmzTargetDescribeContinuousBackups,
  xAmzTargetDescribeContinuousBackupsSchema,
} from "./models/xamz-target-describe-continuous-backups.js";
export {
  XAmzTargetDescribeDefaultParameters,
  xAmzTargetDescribeDefaultParametersSchema,
} from "./models/xamz-target-describe-default-parameters.js";
export {
  XAmzTargetDescribeEndpoints,
  xAmzTargetDescribeEndpointsSchema,
} from "./models/xamz-target-describe-endpoints.js";
export {
  XAmzTargetDescribeEvents,
  xAmzTargetDescribeEventsSchema,
} from "./models/xamz-target-describe-events.js";
export {
  XAmzTargetDescribeExport,
  xAmzTargetDescribeExportSchema,
} from "./models/xamz-target-describe-export.js";
export {
  XAmzTargetDescribeGlobalTable,
  xAmzTargetDescribeGlobalTableSchema,
} from "./models/xamz-target-describe-global-table.js";
export {
  XAmzTargetDescribeGlobalTableSettings,
  xAmzTargetDescribeGlobalTableSettingsSchema,
} from "./models/xamz-target-describe-global-table-settings.js";
export {
  XAmzTargetDescribeImport,
  xAmzTargetDescribeImportSchema,
} from "./models/xamz-target-describe-import.js";
export {
  XAmzTargetDescribeLimits,
  xAmzTargetDescribeLimitsSchema,
} from "./models/xamz-target-describe-limits.js";
export {
  XAmzTargetDescribeParameterGroups,
  xAmzTargetDescribeParameterGroupsSchema,
} from "./models/xamz-target-describe-parameter-groups.js";
export {
  XAmzTargetDescribeParameters,
  xAmzTargetDescribeParametersSchema,
} from "./models/xamz-target-describe-parameters.js";
export {
  XAmzTargetDescribeStream,
  xAmzTargetDescribeStreamSchema,
} from "./models/xamz-target-describe-stream.js";
export {
  XAmzTargetDescribeSubnetGroups,
  xAmzTargetDescribeSubnetGroupsSchema,
} from "./models/xamz-target-describe-subnet-groups.js";
export {
  XAmzTargetDescribeTable,
  xAmzTargetDescribeTableSchema,
} from "./models/xamz-target-describe-table.js";
export {
  XAmzTargetDescribeTableReplicaAutoScaling,
  xAmzTargetDescribeTableReplicaAutoScalingSchema,
} from "./models/xamz-target-describe-table-replica-auto-scaling.js";
export {
  XAmzTargetDisableKinesisStreamingDestination,
  xAmzTargetDisableKinesisStreamingDestinationSchema,
} from "./models/xamz-target-disable-kinesis-streaming-destination.js";
export {
  XAmzTargetEnableKinesisStreamingDestination,
  xAmzTargetEnableKinesisStreamingDestinationSchema,
} from "./models/xamz-target-enable-kinesis-streaming-destination.js";
export {
  XAmzTargetExecuteTransaction,
  xAmzTargetExecuteTransactionSchema,
} from "./models/xamz-target-execute-transaction.js";
export {
  XAmzTargetExportTableToPointInTime,
  xAmzTargetExportTableToPointInTimeSchema,
} from "./models/xamz-target-export-table-to-point-in-time.js";
export { XAmzTargetGetItem, xAmzTargetGetItemSchema } from "./models/xamz-target-get-item.js";
export { XAmzTargetGetRecords, xAmzTargetGetRecordsSchema } from "./models/xamz-target-get-records.js";
export {
  XAmzTargetGetResourcePolicy,
  xAmzTargetGetResourcePolicySchema,
} from "./models/xamz-target-get-resource-policy.js";
export {
  XAmzTargetGetShardIterator,
  xAmzTargetGetShardIteratorSchema,
} from "./models/xamz-target-get-shard-iterator.js";
export { XAmzTargetImportTable, xAmzTargetImportTableSchema } from "./models/xamz-target-import-table.js";
export {
  XAmzTargetIncreaseReplicationFactor,
  xAmzTargetIncreaseReplicationFactorSchema,
} from "./models/xamz-target-increase-replication-factor.js";
export { XAmzTargetListBackups, xAmzTargetListBackupsSchema } from "./models/xamz-target-list-backups.js";
export {
  XAmzTargetListBulkOperations,
  xAmzTargetListBulkOperationsSchema,
} from "./models/xamz-target-list-bulk-operations.js";
export {
  XAmzTargetListContributorInsights,
  xAmzTargetListContributorInsightsSchema,
} from "./models/xamz-target-list-contributor-insights.js";
export { XAmzTargetListExports, xAmzTargetListExportsSchema } from "./models/xamz-target-list-exports.js";
export {
  XAmzTargetListGlobalTables,
  xAmzTargetListGlobalTablesSchema,
} from "./models/xamz-target-list-global-tables.js";
export { XAmzTargetListImports, xAmzTargetListImportsSchema } from "./models/xamz-target-list-imports.js";
export { XAmzTargetListStreams, xAmzTargetListStreamsSchema } from "./models/xamz-target-list-streams.js";
export { XAmzTargetListTables, xAmzTargetListTablesSchema } from "./models/xamz-target-list-tables.js";
export {
  XAmzTargetListTagsOfResource,
  xAmzTargetListTagsOfResourceSchema,
} from "./models/xamz-target-list-tags-of-resource.js";
export { XAmzTargetPutItem, xAmzTargetPutItemSchema } from "./models/xamz-target-put-item.js";
export {
  XAmzTargetPutResourcePolicy,
  xAmzTargetPutResourcePolicySchema,
} from "./models/xamz-target-put-resource-policy.js";
export { XAmzTargetQuery, xAmzTargetQuerySchema } from "./models/xamz-target-query.js";
export { XAmzTargetRebootNode, xAmzTargetRebootNodeSchema } from "./models/xamz-target-reboot-node.js";
export {
  XAmzTargetRestoreTableFromBackup,
  xAmzTargetRestoreTableFromBackupSchema,
} from "./models/xamz-target-restore-table-from-backup.js";
export {
  XAmzTargetRestoreTableToPointInTime,
  xAmzTargetRestoreTableToPointInTimeSchema,
} from "./models/xamz-target-restore-table-to-point-in-time.js";
export { XAmzTargetScan, xAmzTargetScanSchema } from "./models/xamz-target-scan.js";
export {
  XAmzTargetSearchVectors,
  xAmzTargetSearchVectorsSchema,
} from "./models/xamz-target-search-vectors.js";
export {
  XAmzTargetStartBulkPutItems,
  xAmzTargetStartBulkPutItemsSchema,
} from "./models/xamz-target-start-bulk-put-items.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetTransactGetItems,
  xAmzTargetTransactGetItemsSchema,
} from "./models/xamz-target-transact-get-items.js";
export {
  XAmzTargetTransactWriteItems,
  xAmzTargetTransactWriteItemsSchema,
} from "./models/xamz-target-transact-write-items.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export {
  XAmzTargetUpdateCluster,
  xAmzTargetUpdateClusterSchema,
} from "./models/xamz-target-update-cluster.js";
export {
  XAmzTargetUpdateContinuousBackups,
  xAmzTargetUpdateContinuousBackupsSchema,
} from "./models/xamz-target-update-continuous-backups.js";
export {
  XAmzTargetUpdateContributorInsights,
  xAmzTargetUpdateContributorInsightsSchema,
} from "./models/xamz-target-update-contributor-insights.js";
export {
  XAmzTargetUpdateGlobalTable,
  xAmzTargetUpdateGlobalTableSchema,
} from "./models/xamz-target-update-global-table.js";
export {
  XAmzTargetUpdateGlobalTableSettings,
  xAmzTargetUpdateGlobalTableSettingsSchema,
} from "./models/xamz-target-update-global-table-settings.js";
export { XAmzTargetUpdateItem, xAmzTargetUpdateItemSchema } from "./models/xamz-target-update-item.js";
export {
  XAmzTargetUpdateKinesisStreamingDestination,
  xAmzTargetUpdateKinesisStreamingDestinationSchema,
} from "./models/xamz-target-update-kinesis-streaming-destination.js";
export {
  XAmzTargetUpdateParameterGroup,
  xAmzTargetUpdateParameterGroupSchema,
} from "./models/xamz-target-update-parameter-group.js";
export {
  XAmzTargetUpdateSubnetGroup,
  xAmzTargetUpdateSubnetGroupSchema,
} from "./models/xamz-target-update-subnet-group.js";
export { XAmzTargetUpdateTable, xAmzTargetUpdateTableSchema } from "./models/xamz-target-update-table.js";
export {
  XAmzTargetUpdateTableReplicaAutoScaling,
  xAmzTargetUpdateTableReplicaAutoScalingSchema,
} from "./models/xamz-target-update-table-replica-auto-scaling.js";
export {
  XAmzTargetUpdateTimeToLive,
  xAmzTargetUpdateTimeToLiveSchema,
} from "./models/xamz-target-update-time-to-live.js";

export {
  CoreError as AmazonDynamodbError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
