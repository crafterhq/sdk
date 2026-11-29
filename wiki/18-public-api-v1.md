# 18. Public API v1 (`crafter.v1`)

Headless storefronts (your own site, a React/Vue app, a game launcher) use the **versioned public API** at
`https://api.crafterpayments.com/v1`. It is separate from the internal store API that `mode: 'direct'` calls: it is
versioned, documented, authenticated with store API keys instead of cookies, and only grows backwards compatibly within
a version.

> Available for stores whose seller is Crafter LLC. Create the keys and the allowed origins in the panel:
> headless and API settings.

## Keys and tokens

| Credential | Where | Used for |
| :--- | :--- | :--- |
| Publishable key `cp_pk_test_…` / `cp_pk_live_…` | Browser or server | Catalog, checkout status |
| Secret key `cp_sk_…` | **Your server only** | Creating checkout sessions and customer tokens |
| Customer token | Browser, minted by your server | The signed-in customer's own orders, inventory, chest, tickets, votes and forum posts (15 minutes) |

A browser request is accepted only from the store's allowed origins of the key's mode (test mode also allows
`localhost`). The SDK sends no cookies (`credentials: 'omit'`). Passing a secret key as `publishableKey` in a browser
throws `api_key_exposed`.

## Setup

```ts
import { Crafter } from '@crafter-cms/sdk';

const crafter = new Crafter({
  publishableKey: 'cp_pk_test_…',
  // Optional: for crafter.v1.customer. Called before every customer request.
  customerToken: async () => (await fetch('/my-server/crafter-customer-token')).text(),
});
```

`CrafterV1Client` can also be used on its own: `new CrafterV1Client({ publishableKey })`.

## Catalog (publishable key)

```ts
const store = await crafter.v1.catalog.store(); // name, url, currency, languages

const page = await crafter.v1.catalog.products.list({ limit: 24, sort: '-createdAt', category: 'cat_1' });
page.items;      // V1Product[]
page.nextCursor; // pass as { cursor } for the next page; null on the last page
page.total;      // only on the first page

for await (const product of crafter.v1.catalog.products.all()) {
  // every sellable product, page by page
}

const product = await crafter.v1.catalog.products.retrieve('prod_1');
const categories = await crafter.v1.catalog.categories.list();
```

Only sellable products are returned (visible, deliverable, not on hold). Product sort fields: `createdAt`, `updatedAt`,
`name`, `price` (prefix `-` for descending). Category sort fields: `createdAt`, `updatedAt`, `name`.

## Checkout

Create the checkout session on your server with the secret key (`POST /v1/checkout/sessions`), send the buyer to the
returned `url` (or use `@crafterpayments/js` for the modal / embedded form), then read the status in the browser:

```ts
const status = await crafter.v1.checkout.sessions.retrieveStatus(sessionId, clientSecret);
status.status;          // 'open' | 'complete' | 'expired'
status.delivery.status; // delivery progress
```

Use the `checkout.completed` / `order.paid` webhooks for fulfilment; the return URL is for display only.

## Customer data (customer token)

```ts
const me = await crafter.v1.customer.retrieve();
const orders = await crafter.v1.customer.orders.list({ limit: 10 });
const order = await crafter.v1.customer.orders.retrieve(orders.items[0].id);
const inventory = await crafter.v1.customer.inventory.list();
const chest = await crafter.v1.customer.chest.list({ used: false });
```

## Player sign-in and token scopes

Sign the player in on **your server** (your own login, a launcher session, a game handshake) and mint the customer token
there with the secret key. A verified Minecraft account (linked with Microsoft) can be used directly:

```bash
curl https://api.crafterpayments.com/v1/customer_sessions \
  -H "Authorization: Bearer $CRAFTER_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "customer": { "minecraftUuid": "069a79f4-44e9-4726-a5be-fca90e38aaf5" },
        "scopes": ["forum:write", "tickets:write", "votes:claim"] }'
```

`customer` takes exactly one of `id` (store customer id), `externalId` (your customer id; every player of it) or
`minecraftUuid`. Without `scopes` the token is read only; a write without its scope fails with
`customer_session_scope_missing` (403). Return the `token` from your `customerToken` function.

```ts
const players = await crafter.v1.players.list(); // [{ id, username, minecraft: { uuid, username, edition } | null, … }]
const player = await crafter.v1.players.current(); // the only player, or null
```

An `externalId` token can cover several players; writes then need `playerId` (`customer_player_required`).

## Forum

```ts
const categories = await crafter.v1.forum.categories.list();          // publishable key
const topics = await crafter.v1.forum.topics.list('general', { q: 'rules' });
const topic = await crafter.v1.forum.topics.retrieve('server-rules'); // id or slug
const posts = await crafter.v1.forum.posts.list(topic.id);

// customer token with forum:write
const created = await crafter.v1.forum.topics.create({ categoryId: 'general', title: 'Hello', content: 'First post' });
created.status; // 'pending' when the store moderates new topics
await crafter.v1.forum.posts.create(topic.id, { content: 'Thanks!' });
```

`content` is plain text (one paragraph per line) or a Lexical document (`toLexical()`). Only published topics and
posts are listed. A locked topic refuses posts with `forum_topic_locked` (409). Writes are limited to 10 per player per
minute.

## Tickets (customer token)

```ts
const categories = await crafter.v1.tickets.categories();
const ticket = await crafter.v1.tickets.create({ categoryId: categories.items[0].id, title: 'Rank missing', message: 'I paid but…' });
const mine = await crafter.v1.tickets.list({ status: 'open' });
const full = await crafter.v1.tickets.retrieve(ticket.id); // messages: from 'customer' | 'staff' | 'system'
await crafter.v1.tickets.reply(ticket.id, 'Order number is …');
await crafter.v1.tickets.close(ticket.id, 'Solved');
```

Writes need `tickets:write`. Only the customer's own tickets are visible. Statuses: `open`, `answered`, `in_progress`,
`closed`.

## Votes

```ts
const sites = await crafter.v1.votes.sites();       // publishable key
const status = await crafter.v1.votes.status();     // { canVote, nextVoteAt, sites }
await crafter.v1.votes.claim(sites.items[0].id);    // customer token with votes:claim
```

The vote site checks the IP of the claim, so call `claim` from the player's browser or game client after the player
voted on the site. During the cooldown it fails with `vote_cooldown` (429, `retryAfter` set).

## Licenses (no key)

```ts
const result = await crafter.v1.licenses.verify({ licenseKey, productId, fingerprint });
if (!result.valid) console.log(result.reason);
await crafter.v1.licenses.deactivate({ licenseKey, productId, fingerprint });
```

## Errors

Every failed call throws `CrafterApiV1Error` (a `CrafterError`):

```ts
import { isCrafterApiV1Error } from '@crafter-cms/sdk';

try {
  await crafter.v1.catalog.products.list();
} catch (err) {
  if (isCrafterApiV1Error(err)) {
    err.statusCode; // HTTP status
    err.type;       // e.g. 'api_key_invalid', 'api_origin_not_allowed', 'too_many_requests'
    err.param;      // invalid field, when named
    err.details;    // extra data
    err.requestId;  // quote it to support
    err.retryAfter; // seconds, on 429
  }
}
```

Missing credentials fail locally, before a request: `publishable_key_missing`, `customer_token_missing`.

## OpenAPI document and generated types

The API is described by an OpenAPI 3.1 document: `GET https://api.crafterpayments.com/v1/openapi.json` (latest) and
`/v1/openapi/2026-12.json` (pinned). The SDK keeps a snapshot in `openapi/v1-2026-12.json` and generates
`src/types/v1.generated.ts` from it:

```bash
npm run sync:openapi      # refresh the snapshot (optional argument: API origin, e.g. https://dev-api.crafterpayments.com)
npm run generate:types    # openapi-typescript → src/types/v1.generated.ts
```

The public `V1…` types are aliases of the generated schemas; the raw types are exported as `V1Paths`, `V1Components`
and `V1Operations` for your own typed fetch wrappers.

## Versioning

- The API version is a date (`2026-12`). The SDK pins it with the `Crafter-Version` header
  (`CRAFTER_API_VERSION`); override with `apiVersion` only to test a newer version.
- Within a version the API only changes backwards compatibly: new endpoints, new optional parameters, new response
  fields, new error types and new enum values. Write clients that ignore unknown fields and handle unknown values.
- A breaking change (removed or renamed field, changed meaning, stricter validation) ships as a new dated version.
  Older versions stay supported for at least 12 months after the new one is released.
- SDK releases follow semver: a minor release adds support for additive API changes; switching the pinned default
  `CRAFTER_API_VERSION` to a new dated version is a major SDK release.

## Deprecation policy

- Deprecations are announced in the CHANGELOG, in this wiki and with `@deprecated` in the type definitions, at least
  6 months before removal. Removals only happen in a major SDK release.
- `mode: 'direct'` (internal store API with cookies) is deprecated for new headless integrations as of 1.6.0. It keeps
  working for the whole 1.x line. Forum, tickets, votes and player sign-in moved to `/v1` in 1.6.0 (`crafter.v1.forum`,
  `tickets`, `votes`, `players`); features the public API does not cover yet still use `direct` until their `/v1`
  endpoints exist, and the CHANGELOG lists each move.
- `mode: 'storefront'` (Liquid themes, same-origin proxy) is not affected.
