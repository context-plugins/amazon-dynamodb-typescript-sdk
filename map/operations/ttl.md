<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ttl — operations

Accessor: `client.ttl` · Source: `src/resources/ttl.ts` · 2 operations · Request and error types: namespace `Ttl`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeTimeToLive

- **Signature**: `describeTimeToLive(request: Ttl.DescribeTimeToLiveRequest, options?: RequestOptions): ApiPromise<undefined, Ttl.DescribeTimeToLiveError>`
- **Wire**: `POST /#DescribeTimeToLive`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Ttl.DescribeTimeToLiveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ttl.DescribeTimeToLiveRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbTtlApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbTtlApi` | `xAmzTargetAmazonDynamoDbTtlApiSchema` | `src/models/xamz-target-amazon-dynamo-db-ttl-api.ts` |

### updateTimeToLive

- **Signature**: `updateTimeToLive(request: Ttl.UpdateTimeToLiveRequest, options?: RequestOptions): ApiPromise<undefined, Ttl.UpdateTimeToLiveError>`
- **Wire**: `POST /#UpdateTimeToLive`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `Ttl.UpdateTimeToLiveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ttl.UpdateTimeToLiveRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTimeToLive` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTimeToLive` | `xAmzTargetUpdateTimeToLiveSchema` | `src/models/xamz-target-update-time-to-live.ts` |

