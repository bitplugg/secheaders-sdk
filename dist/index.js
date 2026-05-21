"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  SecHeaders: () => SecHeaders
});
module.exports = __toCommonJS(index_exports);

// src/client.ts
function buildUrl(base, path, params) {
  const url = new URL(path, base);
  if (params) Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  return url.toString();
}
async function request(baseUrl, path, params) {
  const url = buildUrl(baseUrl, path, params);
  const res = await fetch(url, { headers: { "User-Agent": "SecHeadersSDK/1.0" } });
  const json = await res.json();
  if (!json.success) throw new Error(json.error || "Request failed");
  return json.data;
}

// src/index.ts
var SecHeaders = class {
  constructor(baseUrl = "http://localhost:3000") {
    this.baseUrl = (process.env.SECHEADERS_API || baseUrl).replace(/\/+$/, "");
    this.baseUrl = baseUrl.replace(/\/+$/, "");
  }
  /** Scan HTTP security headers for a URL */
  scan(url) {
    return request(this.baseUrl, "/api/scan", { url });
  }
  /** Batch scan multiple URLs (max 10, comma-separated) */
  batch(urls) {
    return request(this.baseUrl, "/api/batch", { urls: urls.join(",") });
  }
  /** Compare two URLs */
  compare(a, b) {
    return request(this.baseUrl, "/api/compare", { a, b });
  }
  /** DNS lookup for a domain */
  dns(domain, types) {
    return request(this.baseUrl, "/api/dns", { domain, ...types ? { types } : {} });
  }
  /** SSL / HTTPS check */
  ssl(url) {
    return request(this.baseUrl, "/api/ssl", { url });
  }
  /** TLS / HTTP2 / HTTP3 check */
  tls(url) {
    return request(this.baseUrl, "/api/tls", { url });
  }
  /** CORS tester */
  cors(url) {
    return request(this.baseUrl, "/api/cors", { url });
  }
  /** Cookie security analysis */
  cookies(url) {
    return request(this.baseUrl, "/api/cookies", { url });
  }
  /** Mixed content check */
  mixed(url) {
    return request(this.baseUrl, "/api/mixed", { url });
  }
  /** Redirect chain */
  redirects(url) {
    return request(this.baseUrl, "/api/redirects", { url });
  }
  /** GZIP / Brotli compression check */
  gzip(url) {
    return request(this.baseUrl, "/api/gzip", { url });
  }
  /** CSP analyzer */
  csp(url) {
    return request(this.baseUrl, "/api/csp-dump", { url });
  }
  /** CSP evaluator */
  cspEval(url) {
    return request(this.baseUrl, "/api/csp-eval", { url });
  }
  /** PWA validation */
  pwa(url) {
    return request(this.baseUrl, "/api/pwa", { url });
  }
  /** Subdomain discovery */
  subdomains(domain) {
    return request(this.baseUrl, "/api/subdomains", { domain });
  }
  /** Email security (SPF / DKIM / DMARC) */
  email(domain) {
    return request(this.baseUrl, "/api/email-security", { domain });
  }
  /** Server info */
  server(url) {
    return request(this.baseUrl, "/api/server", { url });
  }
  /** Page info */
  pageInfo(url) {
    return request(this.baseUrl, "/api/page-info", { url });
  }
  /** CDN detector */
  cdn(url) {
    return request(this.baseUrl, "/api/cdn", { url });
  }
  /** Schema.org / JSON-LD parser */
  schema(url) {
    return request(this.baseUrl, "/api/schema", { url });
  }
  /** WHOIS lookup */
  whois(domain) {
    return request(this.baseUrl, "/api/whois", { domain });
  }
  /** Link preview / Open Graph */
  preview(url) {
    return request(this.baseUrl, "/api/preview", { url });
  }
  /** SRI checker */
  sri(url) {
    return request(this.baseUrl, "/api/sri", { url });
  }
  /** SRI integrity hash generator */
  sriGen(url, algorithm) {
    return request(this.baseUrl, "/api/sri-gen", { url, ...algorithm ? { algorithm } : {} });
  }
  /** HTTP methods check */
  methods(url) {
    return request(this.baseUrl, "/api/methods", { url });
  }
  /** Color contrast checker */
  contrast(foreground, background, fontSize) {
    return request(this.baseUrl, "/api/contrast", {
      foreground,
      background,
      ...fontSize ? { fontSize: String(fontSize) } : {}
    });
  }
  /** Base64 / URL encode */
  encode(input, type) {
    return request(this.baseUrl, "/api/encode", { input, action: "encode", ...type ? { type } : {} });
  }
  /** Base64 / URL decode */
  decode(input, type) {
    return request(this.baseUrl, "/api/encode", { input, action: "decode", ...type ? { type } : {} });
  }
  /** Hash generator */
  hash(input, algorithm) {
    return request(this.baseUrl, "/api/hash", { input, ...algorithm ? { algorithm } : {} });
  }
  /** JWT decoder */
  jwt(token) {
    return request(this.baseUrl, "/api/jwt", { token });
  }
  /** JSON/XML pretty printer */
  pretty(input, type) {
    return request(this.baseUrl, "/api/pretty", { input, ...type ? { type } : {} });
  }
  /** Ping / reachability check */
  ping(url) {
    return request(this.baseUrl, "/api/ping", { url });
  }
  /** Monitor multiple URLs */
  monitor(urls) {
    return request(this.baseUrl, "/api/monitor", { urls: urls.join(",") });
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SecHeaders
});
