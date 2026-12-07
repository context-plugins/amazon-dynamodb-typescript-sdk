<!-- Generated file — do not edit; regenerated with the SDK. -->

# ClusterApi — operations

Accessor: `client.clusterApi` · Source: `src/resources/cluster-api.ts` · 4 operations · Request and error types: namespace `ClusterApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCluster

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createCluster(request: ClusterApi.CreateClusterRequestParams, options?: RequestOptions): ApiPromise<undefined, ClusterApi.CreateClusterError>`
- **Wire**: `POST /#CreateCluster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ClusterApi.CreateClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterApi.CreateClusterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbClusterApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbClusterApi` | `xAmzTargetAmazonDynamoDbClusterApiSchema` | `src/models/xamz-target-amazon-dynamo-db-cluster-api.ts` |

### deleteCluster

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCluster(request: ClusterApi.DeleteClusterRequestParams, options?: RequestOptions): ApiPromise<undefined, ClusterApi.DeleteClusterError>`
- **Wire**: `POST /#DeleteCluster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ClusterApi.DeleteClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterApi.DeleteClusterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCluster` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCluster` | `xAmzTargetDeleteClusterSchema` | `src/models/xamz-target-delete-cluster.ts` |

### describeClusters

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeClusters(request: ClusterApi.DescribeClustersRequestParams, options?: RequestOptions): ApiPromise<undefined, ClusterApi.DescribeClustersError>`
- **Wire**: `POST /#DescribeClusters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ClusterApi.DescribeClustersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterApi.DescribeClustersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeClusters` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeClusters` | `xAmzTargetDescribeClustersSchema` | `src/models/xamz-target-describe-clusters.ts` |

### updateCluster

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCluster(request: ClusterApi.UpdateClusterRequestParams, options?: RequestOptions): ApiPromise<undefined, ClusterApi.UpdateClusterError>`
- **Wire**: `POST /#UpdateCluster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ClusterApi.UpdateClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ClusterApi.UpdateClusterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateCluster` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateCluster` | `xAmzTargetUpdateClusterSchema` | `src/models/xamz-target-update-cluster.ts` |

