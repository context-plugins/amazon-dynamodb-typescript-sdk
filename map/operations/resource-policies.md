<!-- Generated file — do not edit; regenerated with the SDK. -->

# ResourcePolicies — operations

Accessor: `client.resourcePolicies` · Source: `src/resources/resource-policies.ts` · 3 operations · Request and error types: namespace `ResourcePolicies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dynamodb`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteResourcePolicy

- **Signature**: `deleteResourcePolicy(request: ResourcePolicies.DeleteResourcePolicyRequest, options?: RequestOptions): ApiPromise<undefined, ResourcePolicies.DeleteResourcePolicyError>`
- **Wire**: `POST /#DeleteResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ResourcePolicies.DeleteResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicies.DeleteResourcePolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonDynamoDbResourcePoliciesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonDynamoDbResourcePoliciesApi` | `xAmzTargetAmazonDynamoDbResourcePoliciesApiSchema` | `src/models/xamz-target-amazon-dynamo-db-resource-policies-api.ts` |

### getResourcePolicy

- **Signature**: `getResourcePolicy(request: ResourcePolicies.GetResourcePolicyRequest, options?: RequestOptions): ApiPromise<undefined, ResourcePolicies.GetResourcePolicyError>`
- **Wire**: `POST /#GetResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ResourcePolicies.GetResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicies.GetResourcePolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetResourcePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetResourcePolicy` | `xAmzTargetGetResourcePolicySchema` | `src/models/xamz-target-get-resource-policy.ts` |

### putResourcePolicy

- **Signature**: `putResourcePolicy(request: ResourcePolicies.PutResourcePolicyRequest, options?: RequestOptions): ApiPromise<undefined, ResourcePolicies.PutResourcePolicyError>`
- **Wire**: `POST /#PutResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDynamodbError` with `kind: "api"`, an instance of `ResourcePolicies.PutResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error421"` [421] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicies.PutResourcePolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutResourcePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutResourcePolicy` | `xAmzTargetPutResourcePolicySchema` | `src/models/xamz-target-put-resource-policy.ts` |

