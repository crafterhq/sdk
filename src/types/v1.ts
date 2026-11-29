/**
 * Types of the versioned public API (`https://api.crafterpayments.com/v1`, #257).
 *
 * They mirror the response objects of API version `2026-12` (`CRAFTER_API_VERSION`). A field is only ever added within a
 * version; a removed or renamed field ships as a new dated version and a new SDK major (see wiki/18-public-api-v1.md).
 */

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
export interface V1ErrorBody {
  error: {
    type: string;
    message: string;
    param?: string;
    details?: Record<string, any>;
    requestId?: string;
  };
}

export interface V1Store {
  id: string;
  object: 'store';
  livemode: boolean;
  name: string;
  url: string | null;
  description: string | null;
  currency: string;
  languages: { default: string; enabled: string[] };
  createdAt: string | null;
}

export interface V1Product {
  id: string;
  object: 'product';
  livemode: boolean;
  name: string;
  slug: string | null;
  /** Plain text */
  description: string;
  type: 'in_game' | 'digital' | 'downloadable' | 'webhook' | string;
  categoryId: string | null;
  images: string[];
  /** List price in `currency` (major unit) */
  price: number;
  /** Price after the product discount */
  unitAmount: number;
  currency: string;
  discount: { type: 'percentage' | 'fixed'; value: number } | null;
  /** null: unlimited */
  stock: number | null;
  visible: boolean;
  tags: string[];
  createdAt: string | null;
  updatedAt: string | null;
}

export interface V1Category {
  id: string;
  object: 'category';
  livemode: boolean;
  name: string;
  slug: string | null;
  description: string | null;
  image: string | null;
  visible: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface V1ProductListParams extends V1ListParams {
  /** Only products of this category id */
  category?: string;
}

export interface V1Customer {
  object: 'customer';
  id: string | null;
  externalId: string | null;
  livemode: boolean;
  players: Array<{ id: string; username: string | null; guest: boolean; createdAt: string | null }>;
}

export interface V1OrderItem {
  productId: string | null;
  name: string;
  quantity: number;
  unitAmount: number | null;
  lineTotal: number | null;
}

export interface V1Order {
  object: 'order';
  id: string;
  number: string;
  createdAt: string | null;
  paidAt: string | null;
  status: string;
  paymentStatus: string;
  deliveryStatus: string;
  deliveredAt: string | null;
  currency: string;
  subtotal: number;
  discount: number;
  coupon: string | null;
  tax: number;
  total: number;
  customerPaid: number;
  refundedAmount: number;
  fullyRefunded: boolean;
  itemsCount: number;
  items: V1OrderItem[];
  livemode: boolean;
}

export interface V1InventoryItem {
  object: 'inventory_item';
  id: string;
  productId: string;
  name: string;
  quantity: number;
  ordersCount: number;
  firstPurchasedAt: string | null;
  lastPurchasedAt: string | null;
}

export interface V1ChestItem {
  object: 'chest_item';
  id: string;
  productId: string | null;
  name: string;
  image: string | null;
  used: boolean;
  orderId: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface V1ChestListParams extends V1ListParams {
  used?: boolean;
}

/** Status-only view of a checkout session (publishable key + client secret) */
export interface V1CheckoutSessionStatus {
  id: string;
  object: 'checkout.session';
  status: 'open' | 'complete' | 'expired' | string;
  paymentStatus: string;
  amountTotal: number | null;
  currency: string | null;
  orderId: string | null;
  delivery: { status: string | null };
  expiresAt: string;
}

export interface V1LicenseVerifyInput {
  licenseKey: string;
  productId: string;
  /** Device / installation id; activates the key when given */
  fingerprint?: string;
  [key: string]: unknown;
}

export interface V1LicenseVerifyResult {
  valid: boolean;
  status?: string;
  reason?: string;
  productId?: string;
  expiresAt?: string | null;
  activations?: { used: number; max: number | null };
  customer?: { id: string };
}

export interface V1LicenseDeactivateInput {
  licenseKey: string;
  productId: string;
  fingerprint: string;
}

export interface V1LicenseDeactivateResult {
  success: boolean;
  activations?: { used: number; max: number | null };
}

export interface V1Health {
  status: 'ok';
  version: string;
}
