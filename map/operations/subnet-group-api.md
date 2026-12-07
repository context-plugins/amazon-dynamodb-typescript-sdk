<!-- Generated file — do not edit; regenerated with the SDK. -->

# SubnetGroupApi — operations

Accessor: `client.subnetGroupApi` · Source: `src/resources/subnet-group-api.ts` · 4 operations · Request and error types: namespace `SubnetGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSubnetGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSubnetGroup(request: SubnetGroupApi.CreateSubnetGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, SubnetGroupApi.CreateSubnetGroupError>`
- **Wire**: `POST /#CreateSubnetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `SubnetGroupApi.CreateSubnetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubnetGroupApi.CreateSubnetGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbSubnetGroupApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbSubnetGroupApi` | `xAmzTargetAmazonDynamoDbSubnetGroupApiSchema` | `src/models/xamz-target-amazon-dynamo-db-subnet-group-api.ts` |

### deleteSubnetGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSubnetGroup(request: SubnetGroupApi.DeleteSubnetGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, SubnetGroupApi.DeleteSubnetGroupError>`
- **Wire**: `POST /#DeleteSubnetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `SubnetGroupApi.DeleteSubnetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubnetGroupApi.DeleteSubnetGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteSubnetGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteSubnetGroup` | `xAmzTargetDeleteSubnetGroupSchema` | `src/models/xamz-target-delete-subnet-group.ts` |

### describeSubnetGroups

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeSubnetGroups(request: SubnetGroupApi.DescribeSubnetGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, SubnetGroupApi.DescribeSubnetGroupsError>`
- **Wire**: `POST /#DescribeSubnetGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `SubnetGroupApi.DescribeSubnetGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubnetGroupApi.DescribeSubnetGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeSubnetGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeSubnetGroups` | `xAmzTargetDescribeSubnetGroupsSchema` | `src/models/xamz-target-describe-subnet-groups.ts` |

### updateSubnetGroup

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateSubnetGroup(request: SubnetGroupApi.UpdateSubnetGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, SubnetGroupApi.UpdateSubnetGroupError>`
- **Wire**: `POST /#UpdateSubnetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `SubnetGroupApi.UpdateSubnetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubnetGroupApi.UpdateSubnetGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateSubnetGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateSubnetGroup` | `xAmzTargetUpdateSubnetGroupSchema` | `src/models/xamz-target-update-subnet-group.ts` |

