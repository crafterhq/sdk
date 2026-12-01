// Storefront tickets (#675): attachments on create / reply, upload helper and the reopen route.
// Tests the built package (dist): `npm test` builds first. Zero dependencies: node:test + fake fetch; synthetic ids.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { Crafter } from '../dist/index.mjs';

let calls = [];

beforeEach(() => {
  calls = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    return new Response(JSON.stringify({ id: 'x' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };
});

const crafter = () => new Crafter({ mode: 'storefront' });
const body = (call) => JSON.parse(call.init.body);

test('reply sends Lexical text and attachment ids only', async () => {
  await crafter().tickets.reply('t-1', {
    message: 'Here is the receipt',
    attachments: ['a-1', { id: 'a-2', name: 'r.png', url: 'https://signed.example/x' }],
  });
  const [call] = calls;
  assert.equal(call.url, '/api/storefront/v2/tickets/t-1/reply');
  assert.equal(call.init.method, 'POST');
  const sent = body(call);
  assert.deepEqual(Object.keys(sent).sort(), ['attachments', 'message']);
  assert.deepEqual(sent.attachments, [{ id: 'a-1' }, { id: 'a-2' }]);
  assert.equal(sent.message.root.type, 'root');
});

test('reply without attachments sends no attachments key (string form still works)', async () => {
  await crafter().tickets.reply('t-1', 'Thanks');
  assert.deepEqual(Object.keys(body(calls[0])), ['message']);
});

test('create keeps only the accepted keys', async () => {
  await crafter().tickets.create({
    title: 'Rank missing',
    categoryId: 'cat-1',
    message: 'I paid but did not get my rank',
    attachments: [{ id: 'a-1' }],
    // Unknown keys a theme might pass are dropped (the API answers 400 should_not_exist)
    websiteId: 'site-1',
    category: 'cat-1',
  });
  const sent = body(calls[0]);
  assert.equal(calls[0].url, '/api/storefront/v2/tickets');
  assert.deepEqual(Object.keys(sent).sort(), ['attachments', 'categoryId', 'message', 'title']);
  assert.deepEqual(sent.attachments, [{ id: 'a-1' }]);
});

test('uploadAttachment posts multipart with field "file" and no JSON content type', async () => {
  const file = new Blob(['%PDF-1.4'], { type: 'application/pdf' });
  await crafter().tickets.uploadAttachment(file, 'receipt.pdf');
  const [call] = calls;
  assert.equal(call.url, '/api/storefront/v2/tickets/attachments');
  assert.equal(call.init.method, 'POST');
  assert.ok(call.init.body instanceof FormData);
  const sent = call.init.body.get('file');
  assert.equal(sent.name, 'receipt.pdf');
  assert.equal(call.init.headers['Content-Type'], undefined);
});

test('reopen uses the creator route; close sends the reason only when given', async () => {
  const c = crafter();
  await c.tickets.reopen('t-1');
  assert.equal(calls[0].url, '/api/storefront/v2/tickets/t-1/reopen');
  await c.tickets.close('t-1');
  assert.deepEqual(body(calls[1]), {});
  await c.tickets.close('t-1', 'Solved');
  assert.deepEqual(body(calls[2]), { reason: 'Solved' });
});

test('getAttachment fetches a fresh signed URL with encoded ids', async () => {
  await crafter().tickets.getAttachment('t/1', 'a 1');
  assert.equal(calls[0].url, '/api/storefront/v2/tickets/t%2F1/attachments/a%201');
});
