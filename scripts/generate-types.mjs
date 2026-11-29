// Generates src/types/v1.generated.ts from the /v1 OpenAPI snapshot (openapi/v1-<version>.json) with openapi-typescript.
// Usage: npm run generate:types [-- path-or-url]. Refresh the snapshot first with `npm run sync:openapi`.
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import openapiTS, { astToString } from 'openapi-typescript';

const API_VERSION = '2026-12';
const source = process.argv[2] || `openapi/v1-${API_VERSION}.json`;
const url = /^https?:\/\//.test(source) ? new URL(source) : pathToFileURL(resolve(source));

const banner = `/**
 * Generated from the Crafter /v1 OpenAPI document (openapi/v1-${API_VERSION}.json). Do not edit by hand:
 * run \`npm run generate:types\` (openapi-typescript) after updating the snapshot with \`npm run sync:openapi\`.
 */

`;

const ast = await openapiTS(url, { alphabetize: false, exportType: false });
await writeFile('src/types/v1.generated.ts', banner + astToString(ast));
console.log(`src/types/v1.generated.ts written from ${url.href}`);
