<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 13 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### decreaseReplicationFactor2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `decreaseReplicationFactor2(request: Operations.DecreaseReplicationFactor2Request, options?: RequestOptions): ApiPromise<undefined, Operations.DecreaseReplicationFactor2Error>`
- **Wire**: `POST /#DecreaseReplicationFactor`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.DecreaseReplicationFactor2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DecreaseReplicationFactor2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDecreaseReplicationFactor` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDecreaseReplicationFactor` | `xAmzTargetDecreaseReplicationFactorSchema` | `src/models/xamz-target-decrease-replication-factor.ts` |

### describeDefaultParameters

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDefaultParameters(request: Operations.DescribeDefaultParametersRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeDefaultParametersError>`
- **Wire**: `POST /#DescribeDefaultParameters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.DescribeDefaultParametersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDefaultParametersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDefaultParameters` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDefaultParameters` | `xAmzTargetDescribeDefaultParametersSchema` | `src/models/xamz-target-describe-default-parameters.ts` |

### describeEvents

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeEvents(request: Operations.DescribeEventsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeEventsError>`
- **Wire**: `POST /#DescribeEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.DescribeEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeEventsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEvents` | `xAmzTargetDescribeEventsSchema` | `src/models/xamz-target-describe-events.ts` |

### describeParameters

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeParameters(request: Operations.DescribeParametersRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeParametersError>`
- **Wire**: `POST /#DescribeParameters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.DescribeParametersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeParametersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeParameters` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeParameters` | `xAmzTargetDescribeParametersSchema` | `src/models/xamz-target-describe-parameters.ts` |

### describeStream

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeStream(request: Operations.DescribeStreamRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeStreamError>`
- **Wire**: `POST /#DescribeStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.DescribeStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeStreamRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeStream` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeStream` | `xAmzTargetDescribeStreamSchema` | `src/models/xamz-target-describe-stream.ts` |

### getRecords

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRecords(request: Operations.GetRecordsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetRecordsError>`
- **Wire**: `POST /#GetRecords`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.GetRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRecordsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRecords` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRecords` | `xAmzTargetGetRecordsSchema` | `src/models/xamz-target-get-records.ts` |

### getShardIterator

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getShardIterator(request: Operations.GetShardIteratorRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetShardIteratorError>`
- **Wire**: `POST /#GetShardIterator`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.GetShardIteratorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetShardIteratorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetShardIterator` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetShardIterator` | `xAmzTargetGetShardIteratorSchema` | `src/models/xamz-target-get-shard-iterator.ts` |

### increaseReplicationFactor2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `increaseReplicationFactor2(request: Operations.IncreaseReplicationFactor2Request, options?: RequestOptions): ApiPromise<undefined, Operations.IncreaseReplicationFactor2Error>`
- **Wire**: `POST /#IncreaseReplicationFactor`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.IncreaseReplicationFactor2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.IncreaseReplicationFactor2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetIncreaseReplicationFactor` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetIncreaseReplicationFactor` | `xAmzTargetIncreaseReplicationFactorSchema` | `src/models/xamz-target-increase-replication-factor.ts` |

### listStreams

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listStreams(request: Operations.ListStreamsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListStreamsError>`
- **Wire**: `POST /#ListStreams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.ListStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListStreamsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListStreams` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListStreams` | `xAmzTargetListStreamsSchema` | `src/models/xamz-target-list-streams.ts` |

### rebootNode2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `rebootNode2(request: Operations.RebootNode2Request, options?: RequestOptions): ApiPromise<undefined, Operations.RebootNode2Error>`
- **Wire**: `POST /#RebootNode`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.RebootNode2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RebootNode2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRebootNode` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRebootNode` | `xAmzTargetRebootNodeSchema` | `src/models/xamz-target-reboot-node.ts` |

### searchVectors

- **Signature**: `searchVectors(request: Operations.SearchVectorsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SearchVectorsError>`
- **Wire**: `POST /#SearchVectors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.SearchVectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchVectorsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSearchVectors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSearchVectors` | `xAmzTargetSearchVectorsSchema` | `src/models/xamz-target-search-vectors.ts` |

### startBulkPutItems

- **Signature**: `startBulkPutItems(request: Operations.StartBulkPutItemsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.StartBulkPutItemsError>`
- **Wire**: `POST /#StartBulkPutItems`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.StartBulkPutItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error421"` [421] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartBulkPutItemsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartBulkPutItems` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartBulkPutItems` | `xAmzTargetStartBulkPutItemsSchema` | `src/models/xamz-target-start-bulk-put-items.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

