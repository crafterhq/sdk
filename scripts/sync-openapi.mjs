// Downloads the public /v1 OpenAPI document into openapi/v1-<version>.json (the input of `npm run generate:types`).
// Usage: npm run sync:openapi [-- https://dev-api.crafterpayments.com]. No credentials are needed.
import { writeFile } from 'node:fs/promises';

const API_VERSION = '2026-12';
const base = (process.argv[2] || 'https://api.crafterpayments.com').replace(/\/+$/, '');
const url = `${base}/v1/openapi/${API_VERSION}.json`;

const response = await fetch(url, { headers: { Accept: 'application/json', 'Crafter-Version': API_VERSION } });
if (!response.ok) {
  console.error(`GET ${url} failed with ${response.status}`);
  process.exit(1);
}
const document = await response.json();
if (document?.openapi !== '3.1.0' || document?.info?.version !== API_VERSION) {
  console.error(`Unexpected document from ${url}`);
  process.exit(1);
}
await writeFile(`openapi/v1-${API_VERSION}.json`, `${JSON.stringify(document, null, 2)}\n`);
console.log(`openapi/v1-${API_VERSION}.json updated from ${url}`);
