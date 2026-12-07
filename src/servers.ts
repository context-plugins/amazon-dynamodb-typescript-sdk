import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
  tertiary: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://dynamodb.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  secondary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://dax.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  tertiary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://streams.dynamodb.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    secondary: resolveBaseUrl(secondaryServer(options)),
    tertiary: resolveBaseUrl(tertiaryServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
    tertiary: (subPath) => ({ baseUrl: base.tertiary, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl),
    variables: { region: serverSchemas.secondary.region.decode(options.serverOptions?.secondary?.region) },
  };
}

function tertiaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.tertiary.baseUrl.decode(options.serverOptions?.tertiary?.baseUrl),
    variables: { region: serverSchemas.tertiary.region.decode(options.serverOptions?.tertiary?.region) },
  };
}
