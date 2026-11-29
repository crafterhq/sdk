/**
 * Types of the versioned public API (`https://api.crafterpayments.com/v1`, #257, #625).
 *
 * Response and request objects are generated from the public OpenAPI document of API version `2026-12`
 * (`CRAFTER_API_VERSION`, `GET /v1/openapi/2026-12.json`) into `v1.generated.ts`; this file only gives them stable
 * `V1…` names and adds the client settings and list parameters. A field is only ever added within a version; a removed
 * or renamed field ships as a new dated version and a new SDK major (see wiki/18-public-api-v1.md).
 */
import type { components, operations, paths } from './v1.generated';

/** Raw generated OpenAPI types (`paths`, `components`, `operations`) of the /v1 API */
export type { components as V1Components, paths as V1Paths, operations as V1Operations };

type Schemas = components['schemas'];

/** Settings of the public API client (`crafter.v1`) */
export interface CrafterV1Config {
  /**
   * Publishable key of the store (`cp_pk_test_…` / `cp_pk_live_…`, from the panel's Headless & API settings). Safe in the
   * browser. Secret keys (`cp_sk_…`) are refused in the browser; use them only on your server.
   */
  publishableKey?: string;
  /**
   * Customer token for `/v1/customer/*`, minted by your server with the secret key (`POST /v1/customer_sessions`, valid
   * 15 minutes). A function is called before every customer request, so you can refresh the token there.
   */
  customerToken?: string | null | (() => string | null | undefined | Promise<string | null | undefined>);
  /** API origin; default `https://api.crafterpayments.com` */
  apiBase?: string;
  /** Pinned API version sent as `Crafter-Version`; default `CRAFTER_API_VERSION` */
  apiVersion?: string;
  /** Custom fetch (tests, older runtimes); default the global `fetch` */
  fetch?: typeof fetch;
}

/** List query of the shared cursor contract */
export interface V1ListParams {
  /** 1–100, default 25 */
  limit?: number;
  /** `nextCursor` of the previous page */
  cursor?: string;
  /** Field name, `-field` for descending; allowed fields are listed per endpoint */
  sort?: string;
}

/** Page of the shared cursor contract: `total` is only on the first page */
export interface V1ListPage<T> {
  items: T[];
  nextCursor: string | null;
  total?: number;
}

/** `{ error }` body of every failed /v1 request */
export type V1ErrorBody = Schemas['Error'];

/** Lexical rich text document (forum and ticket bodies) */
export type V1LexicalDocument = Schemas['LexicalDocument'];

// ---------------------------------------------------------------------------- catalog

export type V1Store = Schemas['Store'];
export type V1Product = Schemas['Product'];
export type V1Category = Schemas['Category'];

export interface V1ProductListParams extends V1ListParams {
  /** Only products of this category id */
  category?: string;
}

// ---------------------------------------------------------------------------- customer

/** Write permissions of a customer token (`scopes` of `POST /v1/customer_sessions`) */
export type V1CustomerTokenScope = Schemas['CustomerSession']['scopes'][number];
/** `POST /v1/customer_sessions` body (your server, secret key) */
export type V1CustomerSessionCreateInput = Schemas['CustomerSessionCreate'];
export type V1CustomerSession = Schemas['CustomerSession'];
export type V1Customer = Schemas['Customer'];
/** A player (store account) covered by the customer token */
export type V1Player = V1Customer['players'][number];
export type V1Order = Schemas['CustomerOrder'];
export type V1OrderItem = V1Order['items'][number];
export type V1InventoryItem = Schemas['InventoryItem'];
export type V1ChestItem = Schemas['ChestItem'];

export interface V1ChestListParams extends V1ListParams {
  used?: boolean;
}

// ---------------------------------------------------------------------------- checkout and licenses

/** Status-only view of a checkout session (publishable key + client secret) */
export type V1CheckoutSessionStatus = Schemas['CheckoutSessionStatus'];
export type V1LicenseVerifyInput = Schemas['LicenseVerifyRequest'];
export type V1LicenseVerifyResult = Schemas['LicenseVerifyResult'];
export type V1LicenseDeactivateInput = Schemas['LicenseDeactivateRequest'];
export type V1LicenseDeactivateResult = Schemas['LicenseDeactivateResult'];
export type V1Health = Schemas['Health'];

// ---------------------------------------------------------------------------- forum (#624)

export type V1ForumCategory = Schemas['ForumCategory'];
export type V1ForumTopic = Schemas['ForumTopic'];
export type V1ForumPost = Schemas['ForumPost'];
export type V1ForumAuthor = Schemas['Author'];

export interface V1ForumTopicListParams extends V1ListParams {
  /** Title contains */
  q?: string;
}

/** Plain text (one paragraph per line) or a Lexical document */
export type V1RichTextInput = string | V1LexicalDocument;

export interface V1ForumTopicCreateInput {
  /** Category id or slug */
  categoryId: string;
  title: string;
  content: V1RichTextInput;
  /** Only when the customer token covers several players */
  playerId?: string;
}

export interface V1ForumPostCreateInput {
  content: V1RichTextInput;
  playerId?: string;
}

// ---------------------------------------------------------------------------- tickets (#624)

export type V1TicketCategory = Schemas['TicketCategory'];
export type V1Ticket = Schemas['Ticket'];
export type V1TicketMessage = Schemas['TicketMessage'];
export type V1TicketStatus = V1Ticket['status'];

export interface V1TicketListParams extends V1ListParams {
  status?: V1TicketStatus;
}

export interface V1TicketCreateInput {
  categoryId: string;
  title: string;
  message: V1RichTextInput;
  playerId?: string;
}

// ---------------------------------------------------------------------------- votes (#624)

export type V1VoteSite = Schemas['VoteSite'];
export type V1VoteStatus = Schemas['VoteStatus'];
export type V1VoteClaim = Schemas['VoteClaim'];

/** Operation ids of the document, e.g. `'listForumTopics'` */
export type V1OperationId = keyof operations;
/** Documented paths, e.g. `'/v1/forum/topics/{id}'` */
export type V1Path = keyof paths;
