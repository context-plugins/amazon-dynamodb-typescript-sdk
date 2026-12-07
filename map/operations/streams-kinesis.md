<!-- Generated file — do not edit; regenerated with the SDK. -->

# StreamsKinesis — operations

Accessor: `client.streamsKinesis` · Source: `src/resources/streams-kinesis.ts` · 4 operations · Request and error types: namespace `StreamsKinesis`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeKinesisStreamingDestination

- **Signature**: `describeKinesisStreamingDestination(request: StreamsKinesis.DescribeKinesisStreamingDestinationRequest, options?: RequestOptions): ApiPromise<undefined, StreamsKinesis.DescribeKinesisStreamingDestinationError>`
- **Wire**: `POST /#DescribeKinesisStreamingDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `StreamsKinesis.DescribeKinesisStreamingDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StreamsKinesis.DescribeKinesisStreamingDestinationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbStreamsKinesisApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbStreamsKinesisApi` | `xAmzTargetAmazonDynamoDbStreamsKinesisApiSchema` | `src/models/xamz-target-amazon-dynamo-db-streams-kinesis-api.ts` |

### disableKinesisStreamingDestination

- **Signature**: `disableKinesisStreamingDestination(request: StreamsKinesis.DisableKinesisStreamingDestinationRequest, options?: RequestOptions): ApiPromise<undefined, StreamsKinesis.DisableKinesisStreamingDestinationError>`
- **Wire**: `POST /#DisableKinesisStreamingDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `StreamsKinesis.DisableKinesisStreamingDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StreamsKinesis.DisableKinesisStreamingDestinationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableKinesisStreamingDestination` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableKinesisStreamingDestination` | `xAmzTargetDisableKinesisStreamingDestinationSchema` | `src/models/xamz-target-disable-kinesis-streaming-destination.ts` |

### enableKinesisStreamingDestination

- **Signature**: `enableKinesisStreamingDestination(request: StreamsKinesis.EnableKinesisStreamingDestinationRequest, options?: RequestOptions): ApiPromise<undefined, StreamsKinesis.EnableKinesisStreamingDestinationError>`
- **Wire**: `POST /#EnableKinesisStreamingDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `StreamsKinesis.EnableKinesisStreamingDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StreamsKinesis.EnableKinesisStreamingDestinationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableKinesisStreamingDestination` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableKinesisStreamingDestination` | `xAmzTargetEnableKinesisStreamingDestinationSchema` | `src/models/xamz-target-enable-kinesis-streaming-destination.ts` |

### updateKinesisStreamingDestination

- **Signature**: `updateKinesisStreamingDestination(request: StreamsKinesis.UpdateKinesisStreamingDestinationRequest, options?: RequestOptions): ApiPromise<undefined, StreamsKinesis.UpdateKinesisStreamingDestinationError>`
- **Wire**: `POST /#UpdateKinesisStreamingDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `StreamsKinesis.UpdateKinesisStreamingDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StreamsKinesis.UpdateKinesisStreamingDestinationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateKinesisStreamingDestination` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateKinesisStreamingDestination` | `xAmzTargetUpdateKinesisStreamingDestinationSchema` | `src/models/xamz-target-update-kinesis-streaming-destination.ts` |

