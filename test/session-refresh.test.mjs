// Customer session refresh in 'direct' mode and the store id on payment checks (#669). Tests the built package
// (dist): `npm test` builds first. Synthetic tokens only.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { Crafter, CrafterError } from '../dist/index.mjs';

let calls = [];
let queue = [];

function reply(status, body = {}) {
  queue.push({ status, body });
}

beforeEach(() => {
  calls = [];
  queue = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    const next = queue.shift() ?? { status: 200, body: {} };
    return new Response(JSON.stringify(next.body), {
      status: next.status,
      headers: { 'content-type': 'application/json' },
    });
  };
});

// Unsigned JWT-shaped tokens: the SDK only reads the payload to decide on a refresh
const jwtLike = (payload) => `x.${Buffer.from(JSON.stringify(payload)).toString('base64url')}.sig`;
const LIVE = jwtLike({ id: 'u1', typ: 'website', websiteId: 'site-1', exp: Math.floor(Date.now() / 1000) + 3600 });

const direct = (extra = {}) =>
  new Crafter({ mode: 'direct', websiteId: 'site-1', apiBase: 'https://api.test', token: LIVE, refreshToken: 'refresh-1', ...extra });

test('direct mode refreshes once on 401 and retries with the new token', async () => {
  reply(401, { success: false });
  reply(200, { success: true, accessToken: 'new-access', refreshToken: 'refresh-1' });
  reply(200, { id: 'u1' });
  const crafter = direct();
  const profile = await crafter.http.get('/v2/users/me');
  assert.deepEqual(profile, { id: 'u1' });
  assert.equal(calls[1].url, 'https://api.test/website/v2/site-1/auth/refresh-token');
  assert.deepEqual(JSON.parse(calls[1].init.body), { refreshToken: 'refresh-1' });
  assert.equal(calls[2].init.headers.Authorization, 'Bearer new-access');
  assert.equal(crafter.http.getToken(), 'new-access');
});

test('a refused refresh clears the session and reports it', async () => {
  reply(401, { success: false });
  reply(401, { success: false });
  let expired = 0;
  const crafter = direct({ onSessionExpired: () => expired++ });
  await assert.rejects(crafter.http.get('/v2/users/me'), (error) => error instanceof CrafterError && error.statusCode === 401);
  assert.equal(calls.length, 2);
  assert.equal(crafter.http.getToken(), null);
  assert.equal(expired, 1);
});

test('no refresh without a refresh token or in storefront mode', async () => {
  reply(401, { success: false });
  await assert.rejects(direct({ refreshToken: undefined }).http.get('/v2/users/me'));
  assert.equal(calls.length, 1);

  calls = [];
  reply(401, { success: false });
  await assert.rejects(new Crafter({ mode: 'storefront', token: LIVE, refreshToken: 'refresh-1' }).http.get('/v2/users/me'));
  assert.equal(calls.length, 1);
});

test('an untyped (pre-#669) or expired token is refreshed before the call', async () => {
  for (const token of [jwtLike({ id: 'u1', exp: Math.floor(Date.now() / 1000) + 3600 }), jwtLike({ id: 'u1', typ: 'website', exp: 1 })]) {
    calls = [];
    reply(200, { success: true, accessToken: 'new-access' });
    reply(200, { id: 'u1' });
    const crafter = direct({ token });
    await crafter.http.get('/v2/users/me');
    assert.equal(calls[0].url, 'https://api.test/website/v2/site-1/auth/refresh-token');
    assert.equal(calls[1].init.headers.Authorization, 'Bearer new-access');
  }
});

test('payment check names the store', async () => {
  reply(200, { status: 'completed' });
  await direct().payments.check('pay-1');
  assert.equal(calls[0].url, 'https://api.test/website/payment/check');
  assert.deepEqual(JSON.parse(calls[0].init.body), { paymentId: 'pay-1', websiteId: 'site-1' });
});
