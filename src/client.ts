import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Backups } from "./resources/backups.js";
import { Batch } from "./resources/batch.js";
import { BulkOperation } from "./resources/bulk-operation.js";
import { ClusterApi } from "./resources/cluster-api.js";
import { ContributorInsights } from "./resources/contributor-insights.js";
import { ExportsImports } from "./resources/exports-imports.js";
import { GlobalTables } from "./resources/global-tables.js";
import { Items } from "./resources/items.js";
import { Operations } from "./resources/operations.js";
import { ParameterGroupApi } from "./resources/parameter-group-api.js";
import { Queries } from "./resources/queries.js";
import { ResourcePolicies } from "./resources/resource-policies.js";
import { StreamsKinesis } from "./resources/streams-kinesis.js";
import { SubnetGroupApi } from "./resources/subnet-group-api.js";
import { Tables } from "./resources/tables.js";
import { Tags } from "./resources/tags.js";
import { Transactions } from "./resources/transactions.js";
import { Ttl } from "./resources/ttl.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon DynamoDB. 8 operation(s).
 */
export class AmazonDynamodbClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #backups?: Backups;
  #batch?: Batch;
  #bulkOperation?: BulkOperation;
  #clusterApi?: ClusterApi;
  #contributorInsights?: ContributorInsights;
  #exportsImports?: ExportsImports;
  #globalTables?: GlobalTables;
  #items?: Items;
  #operations?: Operations;
  #parameterGroupApi?: ParameterGroupApi;
  #queries?: Queries;
  #resourcePolicies?: ResourcePolicies;
  #streamsKinesis?: StreamsKinesis;
  #subnetGroupApi?: SubnetGroupApi;
  #tables?: Tables;
  #tags?: Tags;
  #transactions?: Transactions;
  #ttl?: Ttl;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_DYNAMODB_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonDynamodbClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get backups(): Backups {
    return (this.#backups ??= new Backups(this.#rawClient, this.#servers, this.#auth));
  }

  get batch(): Batch {
    return (this.#batch ??= new Batch(this.#rawClient, this.#servers, this.#auth));
  }

  get bulkOperation(): BulkOperation {
    return (this.#bulkOperation ??= new BulkOperation(this.#rawClient, this.#servers, this.#auth));
  }

  get clusterApi(): ClusterApi {
    return (this.#clusterApi ??= new ClusterApi(this.#rawClient, this.#servers, this.#auth));
  }

  get contributorInsights(): ContributorInsights {
    return (this.#contributorInsights ??= new ContributorInsights(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get exportsImports(): ExportsImports {
    return (this.#exportsImports ??= new ExportsImports(this.#rawClient, this.#servers, this.#auth));
  }

  get globalTables(): GlobalTables {
    return (this.#globalTables ??= new GlobalTables(this.#rawClient, this.#servers, this.#auth));
  }

  get items(): Items {
    return (this.#items ??= new Items(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get parameterGroupApi(): ParameterGroupApi {
    return (this.#parameterGroupApi ??= new ParameterGroupApi(this.#rawClient, this.#servers, this.#auth));
  }

  get queries(): Queries {
    return (this.#queries ??= new Queries(this.#rawClient, this.#servers, this.#auth));
  }

  get resourcePolicies(): ResourcePolicies {
    return (this.#resourcePolicies ??= new ResourcePolicies(this.#rawClient, this.#servers, this.#auth));
  }

  get streamsKinesis(): StreamsKinesis {
    return (this.#streamsKinesis ??= new StreamsKinesis(this.#rawClient, this.#servers, this.#auth));
  }

  get subnetGroupApi(): SubnetGroupApi {
    return (this.#subnetGroupApi ??= new SubnetGroupApi(this.#rawClient, this.#servers, this.#auth));
  }

  get tables(): Tables {
    return (this.#tables ??= new Tables(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get transactions(): Transactions {
    return (this.#transactions ??= new Transactions(this.#rawClient, this.#servers, this.#auth));
  }

  get ttl(): Ttl {
    return (this.#ttl ??= new Ttl(this.#rawClient, this.#servers, this.#auth));
  }
}
