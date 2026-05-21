#!/usr/bin/env node
"use strict";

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

// src/cli.ts
async function main() {
  const apiUrl = process.env.SECHEADERS_API || process.argv.find((a) => a.startsWith("--api="))?.split("=")[1];
  const args = process.argv.slice(2).filter((a) => !a.startsWith("--api"));
  const [cmd, target, ...rest] = args;
  if (!cmd || !target) {
    console.log(`
SecHeaders CLI \u2014 Web Security Toolkit

Usage:
  secheaders scan    <url>              \u0421\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438
  secheaders dns     <domain> [types]   DNS-\u0437\u0430\u043F\u0440\u043E\u0441
  secheaders ssl     <url>              SSL / HTTPS \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430
  secheaders tls     <url>              TLS / HTTP2 / HTTP3
  secheaders cors    <url>              CORS \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430
  secheaders csp     <url>              CSP-\u0430\u043D\u0430\u043B\u0438\u0437
  secheaders whois   <domain>           WHOIS
  secheaders email   <domain>           SPF/DKIM/DMARC
  secheaders ping    <url>              \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C
  secheaders hash    <string> [algo]    SHA-1/256/384/512
  secheaders jwt     <token>            \u0414\u0435\u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u0442\u044C JWT
  secheaders preview <url>              Open Graph
  secheaders batch   <url1,url2,...>    \u041C\u0430\u0441\u0441\u043E\u0432\u043E\u0435 \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435
  secheaders help                       \u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u043F\u0440\u0430\u0432\u043A\u0443
  `);
    process.exit(1);
  }
  const api = new SecHeaders(apiUrl);
  try {
    switch (cmd) {
      case "scan": {
        const r = await api.scan(target);
        console.log(`
  ${r.grade}  ${r.url}`);
        console.log(`  Score: ${r.overallScore}/${r.maxScore}  Status: ${r.status}`);
        r.headers.forEach((h) => console.log(`  ${h.displayName.padEnd(20)} ${h.score}/${h.maxScore}  ${h.details}`));
        break;
      }
      case "dns": {
        const r = await api.dns(target, rest[0]);
        for (const [type, records] of Object.entries(r.records)) {
          console.log(`
  ${type}:`);
          records.forEach((rec) => console.log(`    ${rec.value}`));
        }
        break;
      }
      case "ssl": {
        const r = await api.ssl(target);
        console.log(`  HTTPS: ${r.https ? "\u2713" : "\u2717"}  HSTS: ${r.hsts ? "\u2713" : "\u2717"}`);
        if (r.redirect) console.log(`  Redirect \u2192 ${r.redirect}`);
        break;
      }
      case "tls": {
        const r = await api.tls(target);
        console.log(`  HTTP/2: ${r.http2 ? "\u2713" : "\u2717"}  HTTP/3: ${r.http3 ? "\u2713" : "\u2717"}`);
        break;
      }
      case "cors": {
        const r = await api.cors(target);
        console.log(`  Origin: ${r.origin || "none"}`);
        console.log(`  Methods: ${r.methods || "none"}`);
        console.log(`  Credentials: ${r.credentials}`);
        break;
      }
      case "csp": {
        const r = await api.csp(target);
        if (r.raw) {
          console.log(`  ${r.raw}`);
        } else {
          console.log("  No CSP header");
        }
        break;
      }
      case "whois": {
        const r = await api.whois(target);
        r.events.forEach((e) => console.log(`  ${e.action}: ${e.date}`));
        r.nameservers.forEach((ns) => console.log(`  NS: ${ns}`));
        break;
      }
      case "email": {
        const r = await api.email(target);
        console.log(`  SPF:   ${r.spf.exists ? "\u2713" : "\u2717"} ${r.spf.record || ""}`);
        console.log(`  DKIM:  ${r.dkim.exists ? "\u2713" : "\u2717"}`);
        console.log(`  DMARC: ${r.dmarc.exists ? "\u2713" : "\u2717"} policy: ${r.dmarc.policy || "none"}`);
        break;
      }
      case "ping": {
        const r = await api.ping(target);
        console.log(`  ${r.reachable ? "\u2713" : "\u2717"} ${r.status} ${r.ms}ms`);
        break;
      }
      case "hash": {
        const algo = rest[0] || "sha256";
        const r = await api.hash(target, algo);
        console.log(`  ${r.algorithm}: ${r.hash}`);
        break;
      }
      case "jwt": {
        const r = await api.jwt(target);
        console.log(`  Algorithm: ${r.algorithm}`);
        console.log(`  Header:    ${JSON.stringify(r.header)}`);
        console.log(`  Payload:   ${JSON.stringify(r.payload)}`);
        break;
      }
      case "preview": {
        const r = await api.preview(target);
        console.log(`  Title:       ${r.title}`);
        console.log(`  Description: ${r.description}`);
        console.log(`  Image:       ${r.image}`);
        break;
      }
      case "batch": {
        const urls = target.split(",");
        const r = await api.batch(urls);
        r.results.forEach((res) => console.log(`  ${res.grade}  ${res.url}  ${res.status}`));
        break;
      }
      default:
        console.log(`Unknown command: ${cmd}`);
    }
  } catch (err) {
    console.error(`Error: ${err instanceof Error ? err.message : err}`);
    process.exit(1);
  }
}
main();
