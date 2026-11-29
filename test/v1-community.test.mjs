// Public /v1 forum, tickets, votes and players (#624, #625). Tests the built package (dist): `npm test` builds first.
// Zero dependencies: node:test + fake fetch. All keys, ids and tokens are synthetic.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CrafterV1Client, isCrafterApiV1Error } from '../dist/index.mjs';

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
const TOKEN = 'aaa.bbb.ccc';
const client = () => new CrafterV1Client({ publishableKey: PK, customerToken: TOKEN });
const BASE = 'https://api.crafterpayments.com/v1';

test('forum reads use the publishable key, cursor params and encoded ids', async () => {
  const v1 = client();
  reply(200, { items: [], nextCursor: null, total: 0 });
  await v1.forum.categories.list({ limit: 10 });
  reply(200, { items: [], nextCursor: null });
  await v1.forum.topics.list('general news', { q: 'rules', sort: '-createdAt' });
  reply(200, { object: 'forum_topic', id: 't1' });
  await v1.forum.topics.retrieve('t/1');
  reply(200, { items: [], nextCursor: null });
  await v1.forum.posts.list('t1', { cursor: 'c1' });
  assert.deepEqual(
    calls.map((call) => call.url),
    [
      `${BASE}/forum/categories?limit=10`,
      `${BASE}/forum/categories/general%20news/topics?sort=-createdAt&q=rules`,
      `${BASE}/forum/topics/t%2F1`,
      `${BASE}/forum/topics/t1/posts?cursor=c1`,
    ],
  );
  for (const call of calls) assert.equal(call.init.headers.Authorization, `Bearer ${PK}`);
});

test('forum.topics.all walks every page', async () => {
  const v1 = client();
  reply(200, { items: [{ id: 't1' }], nextCursor: 'n1', total: 2 });
  reply(200, { items: [{ id: 't2' }], nextCursor: null });
  const ids = [];
  for await (const topic of v1.forum.topics.all('c1')) ids.push(topic.id);
  assert.deepEqual(ids, ['t1', 't2']);
  assert.match(calls[1].url, /cursor=n1/);
});

test('forum writes POST JSON with the customer token', async () => {
  const v1 = client();
  reply(201, { object: 'forum_topic', id: 't9', status: 'pending' });
  const topic = await v1.forum.topics.create({ categoryId: 'c1', title: 'Hello', content: 'First line' });
  assert.equal(topic.status, 'pending');
  reply(201, { object: 'forum_post', id: 'm1' });
  await v1.forum.posts.create('t9', { content: 'Reply', playerId: 'u2' });
  assert.equal(calls[0].url, `${BASE}/customer/forum/topics`);
  assert.equal(calls[0].init.method, 'POST');
  assert.equal(calls[0].init.headers.Authorization, `Bearer ${TOKEN}`);
  assert.equal(calls[0].init.headers['Content-Type'], 'application/json');
  assert.deepEqual(JSON.parse(calls[0].init.body), { categoryId: 'c1', title: 'Hello', content: 'First line' });
  assert.equal(calls[1].url, `${BASE}/customer/forum/topics/t9/posts`);
  assert.deepEqual(JSON.parse(calls[1].init.body), { content: 'Reply', playerId: 'u2' });
});

test('tickets: list with status, create, reply and close', async () => {
  const v1 = client();
  reply(200, { items: [], nextCursor: null });
  await v1.tickets.list({ status: 'open', limit: 5 });
  reply(200, { items: [], nextCursor: null });
  await v1.tickets.categories();
  reply(201, { object: 'ticket', id: 'k1' });
  await v1.tickets.create({ categoryId: 'tc1', title: 'Help', message: 'It broke' });
  reply(201, { object: 'ticket', id: 'k1' });
  await v1.tickets.reply('k1', 'More info');
  reply(200, { object: 'ticket', id: 'k1', status: 'closed' });
  const closed = await v1.tickets.close('k1', 'Solved');
  assert.equal(closed.status, 'closed');
  assert.deepEqual(
    calls.map((call) => `${call.init.method} ${call.url}`),
    [
      `GET ${BASE}/customer/tickets?limit=5&status=open`,
      `GET ${BASE}/customer/ticket_categories`,
      `POST ${BASE}/customer/tickets`,
      `POST ${BASE}/customer/tickets/k1/replies`,
      `POST ${BASE}/customer/tickets/k1/close`,
    ],
  );
  assert.deepEqual(JSON.parse(calls[3].init.body), { message: 'More info' });
  assert.deepEqual(JSON.parse(calls[4].init.body), { reason: 'Solved' });
});

test('votes: sites with the publishable key, status and claim with the customer token', async () => {
  const v1 = client();
  reply(200, { items: [{ object: 'vote_site', id: 'v1' }], nextCursor: null, total: 1 });
  await v1.votes.sites();
  reply(200, { object: 'vote_status', canVote: true });
  await v1.votes.status({ playerId: 'u1' });
  reply(200, { object: 'vote_claim', claimed: true });
  await v1.votes.claim('v1');
  assert.equal(calls[0].init.headers.Authorization, `Bearer ${PK}`);
  assert.equal(calls[1].url, `${BASE}/customer/votes?playerId=u1`);
  assert.equal(calls[1].init.headers.Authorization, `Bearer ${TOKEN}`);
  assert.equal(calls[2].url, `${BASE}/customer/votes/v1/claim`);
  assert.deepEqual(JSON.parse(calls[2].init.body), {});
});

test('vote cooldown surfaces type and Retry-After', async () => {
  const v1 = client();
  reply(
    429,
    { error: { type: 'vote_cooldown', message: 'Wait', details: { retryAfter: 120 }, requestId: 'req_1' } },
    { 'retry-after': '120' },
  );
  await assert.rejects(v1.votes.claim('v1'), (err) => {
    assert.ok(isCrafterApiV1Error(err));
    assert.equal(err.type, 'vote_cooldown');
    assert.equal(err.retryAfter, 120);
    return true;
  });
});

test('players come from the customer; current() is the only player or null', async () => {
  const v1 = client();
  const player = { id: 'u1', username: 'Steve', guest: false, minecraft: { uuid: 'x', username: 'Steve', edition: 'java' }, createdAt: null };
  reply(200, { object: 'customer', players: [player] });
  assert.deepEqual(await v1.players.current(), player);
  reply(200, { object: 'customer', players: [player, { ...player, id: 'u2' }] });
  assert.equal(await v1.players.current(), null);
  assert.equal(calls[0].url, `${BASE}/customer`);
});

test('customer writes without a token fail before any request', async () => {
  const v1 = new CrafterV1Client({ publishableKey: PK });
  await assert.rejects(v1.tickets.list(), (err) => err.type === 'customer_token_missing');
  assert.equal(calls.length, 0);
});

test('the bundled OpenAPI snapshot documents every path the client calls', () => {
  const doc = JSON.parse(readFileSync(new URL('../openapi/v1-2026-12.json', import.meta.url), 'utf8'));
  assert.equal(doc.openapi, '3.1.0');
  for (const [method, path] of [
    ['get', '/v1/forum/categories'],
    ['get', '/v1/forum/categories/{id}'],
    ['get', '/v1/forum/categories/{id}/topics'],
    ['get', '/v1/forum/topics/{id}'],
    ['get', '/v1/forum/topics/{id}/posts'],
    ['post', '/v1/customer/forum/topics'],
    ['post', '/v1/customer/forum/topics/{id}/posts'],
    ['get', '/v1/customer/ticket_categories'],
    ['get', '/v1/customer/tickets'],
    ['post', '/v1/customer/tickets'],
    ['get', '/v1/customer/tickets/{id}'],
    ['post', '/v1/customer/tickets/{id}/replies'],
    ['post', '/v1/customer/tickets/{id}/close'],
    ['get', '/v1/votes/sites'],
    ['get', '/v1/customer/votes'],
    ['post', '/v1/customer/votes/{siteId}/claim'],
    ['get', '/v1/customer'],
    ['get', '/v1/catalog/products'],
    ['get', '/v1/checkout/sessions/{id}/public'],
    ['post', '/v1/licenses/verify'],
    ['get', '/v1/health'],
  ]) {
    assert.ok(doc.paths[path]?.[method], `${method.toUpperCase()} ${path} is documented`);
  }
});
