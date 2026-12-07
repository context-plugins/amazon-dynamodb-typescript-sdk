<!-- Generated file — do not edit; regenerated with the SDK. -->

# ParameterGroupApi — operations

Accessor: `client.parameterGroupApi` · Source: `src/resources/parameter-group-api.ts` · 4 operations · Request and error types: namespace `ParameterGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createParameterGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createParameterGroup(request: ParameterGroupApi.CreateParameterGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ParameterGroupApi.CreateParameterGroupError>`
- **Wire**: `POST /#CreateParameterGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ParameterGroupApi.CreateParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ParameterGroupApi.CreateParameterGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbParameterGroupApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbParameterGroupApi` | `xAmzTargetAmazonDynamoDbParameterGroupApiSchema` | `src/models/xamz-target-amazon-dynamo-db-parameter-group-api.ts` |

### deleteParameterGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteParameterGroup(request: ParameterGroupApi.DeleteParameterGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ParameterGroupApi.DeleteParameterGroupError>`
- **Wire**: `POST /#DeleteParameterGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ParameterGroupApi.DeleteParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ParameterGroupApi.DeleteParameterGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteParameterGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteParameterGroup` | `xAmzTargetDeleteParameterGroupSchema` | `src/models/xamz-target-delete-parameter-group.ts` |

### describeParameterGroups

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeParameterGroups(request: ParameterGroupApi.DescribeParameterGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, ParameterGroupApi.DescribeParameterGroupsError>`
- **Wire**: `POST /#DescribeParameterGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ParameterGroupApi.DescribeParameterGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ParameterGroupApi.DescribeParameterGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeParameterGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeParameterGroups` | `xAmzTargetDescribeParameterGroupsSchema` | `src/models/xamz-target-describe-parameter-groups.ts` |

### updateParameterGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateParameterGroup(request: ParameterGroupApi.UpdateParameterGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ParameterGroupApi.UpdateParameterGroupError>`
- **Wire**: `POST /#UpdateParameterGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ParameterGroupApi.UpdateParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ParameterGroupApi.UpdateParameterGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateParameterGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateParameterGroup` | `xAmzTargetUpdateParameterGroupSchema` | `src/models/xamz-target-update-parameter-group.ts` |

