// Public /v1 API client tests (#257). Tests the built package (dist): `npm test` builds first.
// Zero dependencies: node:test + fake fetch. All keys, ids and tokens are synthetic.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  Crafter,
  CrafterV1Client,
  CrafterApiV1Error,
  isCrafterApiV1Error,
  isCrafterError,
  CRAFTER_API_VERSION,
  PUBLIC_API_BASE,
} from '../dist/index.mjs';

let calls = [];
let queue = [];

function reply(status, body, headers = {}) {
  queue.push({ status, body, headers });
}

beforeEach(() => {
  calls = [];
  queue = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    const next = queue.shift() ?? { status: 200, body: {}, headers: {} };
    return new Response(JSON.stringify(next.body), {
      status: next.status,
      headers: { 'content-type': 'application/json', ...next.headers },
    });
  };
});

const PK = 'cp_pk_test_abc123';

test('defaults: api.crafterpayments.com/v1, pinned version, no cookies', async () => {
  const crafter = new Crafter({ publishableKey: PK });
  assert.equal(PUBLIC_API_BASE, 'https://api.crafterpayments.com');
  assert.equal(crafter.v1.apiVersion, CRAFTER_API_VERSION);
  reply(200, { id: 'w1', object: 'store', currency: 'USD' });
  const store = await crafter.v1.catalog.store();
  assert.equal(store.currency, 'USD');
  const call = calls[0];
  assert.equal(call.url, 'https://api.crafterpayments.com/v1/catalog/store');
  assert.equal(call.init.credentials, 'omit');
  assert.equal(call.init.headers.Authorization, `Bearer ${PK}`);
  assert.equal(call.init.headers['Crafter-Version'], CRAFTER_API_VERSION);
});

test('the v1 client does not change the storefront or direct mode', () => {
  const crafter = new Crafter({ mode: 'direct', websiteId: 'site-1', publishableKey: PK });
  assert.equal(crafter.http.buildUrl('/products'), 'https://api.crafter.net.tr/website/site-1/products');
  assert.equal(crafter.v1.buildUrl('/catalog/products'), 'https://api.crafterpayments.com/v1/catalog/products');
});

test('apiBase and apiVersion can be overridden', () => {
  const client = new CrafterV1Client({ publishableKey: PK, apiBase: 'https://dev-api.example.test/', apiVersion: '2027-01' });
  assert.equal(client.buildUrl('/health'), 'https://dev-api.example.test/v1/health');
  assert.equal(client.apiVersion, '2027-01');
});

test('product list sends the cursor contract and category; all() walks every page', async () => {
  const client = new CrafterV1Client({ publishableKey: PK });
  reply(200, { items: [{ id: 'p1' }], nextCursor: null, total: 1 });
  const page = await client.catalog.products.list({ limit: 10, sort: '-price', category: 'c1' });
  assert.equal(page.total, 1);
  const url = new URL(calls[0].url);
  assert.equal(url.pathname, '/v1/catalog/products');
  assert.equal(url.searchParams.get('limit'), '10');
  assert.equal(url.searchParams.get('sort'), '-price');
  assert.equal(url.searchParams.get('category'), 'c1');
  assert.equal(url.searchParams.has('cursor'), false);

  calls = [];
  reply(200, { items: [{ id: 'p1' }, { id: 'p2' }], nextCursor: 'c_2', total: 3 });
  reply(200, { items: [{ id: 'p3' }], nextCursor: null });
  const ids = [];
  for await (const product of client.catalog.products.all({ limit: 2 })) ids.push(product.id);
  assert.deepEqual(ids, ['p1', 'p2', 'p3']);
  assert.equal(new URL(calls[1].url).searchParams.get('cursor'), 'c_2');
});

test('ids are encoded into the path', async () => {
  const client = new CrafterV1Client({ publishableKey: PK });
  reply(200, { id: 'a/b' });
  await client.catalog.products.retrieve('a/b');
  assert.equal(calls[0].url, 'https://api.crafterpayments.com/v1/catalog/products/a%2Fb');
});

test('customer endpoints use the customer token; a function is called per request', async () => {
  let n = 0;
  const client = new CrafterV1Client({ publishableKey: PK, customerToken: async () => `tok_${++n}` });
  reply(200, { object: 'customer' });
  reply(200, { items: [], nextCursor: null });
  await client.customer.retrieve();
  await client.customer.chest.list({ used: false });
  assert.equal(calls[0].url, 'https://api.crafterpayments.com/v1/customer');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer tok_1');
  assert.equal(calls[1].init.headers.Authorization, 'Bearer tok_2');
  assert.equal(new URL(calls[1].url).searchParams.get('used'), 'false');
});

test('missing credentials fail before any request', async () => {
  const client = new CrafterV1Client({});
  await assert.rejects(client.catalog.store(), (err) => isCrafterError(err) && err.type === 'publishable_key_missing');
  await assert.rejects(client.customer.retrieve(), (err) => isCrafterError(err) && err.type === 'customer_token_missing');
  assert.equal(calls.length, 0);
});

test('checkout status sends the client secret; licenses and health send no key', async () => {
  const client = new CrafterV1Client({ publishableKey: PK });
  reply(200, { id: 'cs_test_1', status: 'complete' });
  await client.checkout.sessions.retrieveStatus('cs_test_1', 'cs_secret_x');
  assert.equal(calls[0].url, 'https://api.crafterpayments.com/v1/checkout/sessions/cs_test_1/public');
  assert.equal(calls[0].init.headers['X-Client-Secret'], 'cs_secret_x');

  reply(200, { valid: true });
  await client.licenses.verify({ licenseKey: 'LIC-TEST', productId: 'p1', fingerprint: 'dev-1' });
  assert.equal(calls[1].init.method, 'POST');
  assert.equal(calls[1].init.headers.Authorization, undefined);
  assert.deepEqual(JSON.parse(calls[1].init.body), { licenseKey: 'LIC-TEST', productId: 'p1', fingerprint: 'dev-1' });

  reply(200, { status: 'ok', version: '2026-12' });
  await client.health();
  assert.equal(calls[2].url, 'https://api.crafterpayments.com/v1/health');
  assert.equal(calls[2].init.headers.Authorization, undefined);
});

test('the /v1 error body becomes CrafterApiV1Error with type, param, requestId and Retry-After', async () => {
  const client = new CrafterV1Client({ publishableKey: PK });
  reply(
    429,
    { error: { type: 'too_many_requests', message: 'Too many requests.', details: { limit: 30 }, requestId: 'req_1' } },
    { 'retry-after': '12' },
  );
  await assert.rejects(client.catalog.categories.list(), (err) => {
    assert.ok(isCrafterApiV1Error(err));
    assert.ok(err instanceof CrafterApiV1Error);
    assert.equal(err.statusCode, 429);
    assert.equal(err.type, 'too_many_requests');
    assert.equal(err.requestId, 'req_1');
    assert.equal(err.retryAfter, 12);
    assert.deepEqual(err.details, { limit: 30 });
    return true;
  });

  reply(400, { error: { type: 'validation_failed', message: 'Invalid request parameters.', param: 'limit' } }, { 'x-request-id': 'req_2' });
  await assert.rejects(client.catalog.products.list({ limit: 0 }), (err) => err.param === 'limit' && err.requestId === 'req_2');
});

test('a secret key is refused in the browser', () => {
  globalThis.window = {};
  globalThis.document = {};
  try {
    assert.throws(() => new CrafterV1Client({ publishableKey: 'cp_sk_test_x' }), (err) => err.type === 'api_key_exposed');
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});
