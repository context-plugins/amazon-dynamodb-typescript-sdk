<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContributorInsights — operations

Accessor: `client.contributorInsights` · Source: `src/resources/contributor-insights.ts` · 3 operations · Request and error types: namespace `ContributorInsights`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeContributorInsights

- **Signature**: `describeContributorInsights(request: ContributorInsights.DescribeContributorInsightsRequest, options?: RequestOptions): ApiPromise<undefined, ContributorInsights.DescribeContributorInsightsError>`
- **Wire**: `POST /#DescribeContributorInsights`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ContributorInsights.DescribeContributorInsightsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContributorInsights.DescribeContributorInsightsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbContributorInsightsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbContributorInsightsApi` | `xAmzTargetAmazonDynamoDbContributorInsightsApiSchema` | `src/models/xamz-target-amazon-dynamo-db-contributor-insights-api.ts` |

### listContributorInsights

- **Signature**: `listContributorInsights(request: ContributorInsights.ListContributorInsightsRequest, options?: RequestOptions): ApiPromise<undefined, ContributorInsights.ListContributorInsightsError>`
- **Wire**: `POST /#ListContributorInsights`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ContributorInsights.ListContributorInsightsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContributorInsights.ListContributorInsightsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContributorInsights` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContributorInsights` | `xAmzTargetListContributorInsightsSchema` | `src/models/xamz-target-list-contributor-insights.ts` |

### updateContributorInsights

- **Signature**: `updateContributorInsights(request: ContributorInsights.UpdateContributorInsightsRequest, options?: RequestOptions): ApiPromise<undefined, ContributorInsights.UpdateContributorInsightsError>`
- **Wire**: `POST /#UpdateContributorInsights`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ContributorInsights.UpdateContributorInsightsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContributorInsights.UpdateContributorInsightsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateContributorInsights` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateContributorInsights` | `xAmzTargetUpdateContributorInsightsSchema` | `src/models/xamz-target-update-contributor-insights.ts` |

