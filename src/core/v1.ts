import { CrafterError } from './errors';
import type {
  CrafterV1Config,
  V1Category,
  V1CheckoutSessionStatus,
  V1ChestItem,
  V1ChestListParams,
  V1Customer,
  V1Health,
  V1InventoryItem,
  V1LicenseDeactivateInput,
  V1LicenseDeactivateResult,
  V1LicenseVerifyInput,
  V1LicenseVerifyResult,
  V1ListPage,
  V1ListParams,
  V1Order,
  V1Product,
  V1ProductListParams,
  V1Store,
} from '../types/v1';

/** API version this SDK release is written against (date based, sent as `Crafter-Version`) */
export const CRAFTER_API_VERSION = '2026-12';
/** Origin of the versioned public API */
export const PUBLIC_API_BASE = 'https://api.crafterpayments.com';

type Auth = 'publishable' | 'customer' | 'none';
type Query = Record<string, string | number | boolean | undefined | null>;

/** Error of the public API: the `{ error: { type, message, param, details, requestId } }` body */
export class CrafterApiV1Error extends CrafterError {
  /** Name of the invalid request field, when the API names one */
  public readonly param?: string;
  /** Request id of the failed call (`X-Request-Id`); quote it when you contact support */
  public readonly requestId?: string;
  /** Seconds to wait on 429 (`Retry-After`) */
  public readonly retryAfter?: number;

  constructor(payload: {
    message: string;
    statusCode: number;
    type?: string;
    param?: string;
    details?: Record<string, any>;
    requestId?: string;
    retryAfter?: number;
  }) {
    super(payload);
    this.name = 'CrafterApiV1Error';
    this.param = payload.param;
    this.requestId = payload.requestId;
    this.retryAfter = payload.retryAfter;
  }

  static fromResponse(status: number, body: unknown, headers?: { get(name: string): string | null }): CrafterApiV1Error {
    const error = body && typeof body === 'object' ? (body as any).error : undefined;
    const retry = Number(headers?.get('retry-after'));
    return new CrafterApiV1Error({
      statusCode: status,
      message:
        typeof error?.message === 'string' && error.message
          ? error.message
          : typeof body === 'string' && body
            ? body
            : `Request failed with status ${status}`,
      type: typeof error?.type === 'string' ? error.type : undefined,
      param: typeof error?.param === 'string' ? error.param : undefined,
      details: error?.details && typeof error.details === 'object' ? error.details : undefined,
      requestId:
        (typeof error?.requestId === 'string' && error.requestId) || headers?.get('x-request-id') || undefined,
      retryAfter: Number.isFinite(retry) && retry > 0 ? retry : undefined,
    });
  }
}

export function isCrafterApiV1Error(err: unknown): err is CrafterApiV1Error {
  return err instanceof CrafterApiV1Error;
}

const isBrowser = () => typeof window !== 'undefined' && typeof document !== 'undefined';

function listQuery(params: V1ListParams | undefined, extra: Query = {}): Query {
  return {
    limit: params?.limit,
    cursor: params?.cursor,
    sort: params?.sort,
    ...extra,
  };
}

/**
 * Client of the versioned public API (#257): `https://api.crafterpayments.com/v1`. No cookies are sent
 * (`credentials: 'omit'`); every call authenticates with the publishable key or the customer token in `Authorization`
 * and pins the API version with `Crafter-Version`. Available for stores whose seller is Crafter LLC.
 */
export class CrafterV1Client {
  public readonly apiBase: string;
  public readonly apiVersion: string;
  private readonly config: CrafterV1Config;

  public readonly catalog: {
    store: () => Promise<V1Store>;
    products: {
      list: (params?: V1ProductListParams) => Promise<V1ListPage<V1Product>>;
      retrieve: (id: string) => Promise<V1Product>;
      /** Iterates every page: `for await (const product of crafter.v1.catalog.products.all())` */
      all: (params?: V1ProductListParams) => AsyncGenerator<V1Product>;
    };
    categories: {
      list: (params?: V1ListParams) => Promise<V1ListPage<V1Category>>;
      all: (params?: V1ListParams) => AsyncGenerator<V1Category>;
    };
  };

  public readonly customer: {
    retrieve: () => Promise<V1Customer>;
    orders: {
      list: (params?: V1ListParams) => Promise<V1ListPage<V1Order>>;
      retrieve: (id: string) => Promise<V1Order>;
    };
    inventory: { list: (params?: V1ListParams) => Promise<V1ListPage<V1InventoryItem>> };
    chest: { list: (params?: V1ChestListParams) => Promise<V1ListPage<V1ChestItem>> };
  };

  public readonly checkout: {
    sessions: {
      /** Status of a session your server created (publishable key + the session's `clientSecret`) */
      retrieveStatus: (id: string, clientSecret: string) => Promise<V1CheckoutSessionStatus>;
    };
  };

  public readonly licenses: {
    verify: (input: V1LicenseVerifyInput) => Promise<V1LicenseVerifyResult>;
    deactivate: (input: V1LicenseDeactivateInput) => Promise<V1LicenseDeactivateResult>;
  };

  constructor(config: CrafterV1Config = {}) {
    if (config.publishableKey && /^cp_sk_/.test(config.publishableKey) && isBrowser()) {
      throw new CrafterError({
        statusCode: 0,
        type: 'api_key_exposed',
        message: 'A secret key (cp_sk_…) must never be used in the browser. Use the publishable key (cp_pk_…).',
      });
    }
    this.config = config;
    this.apiBase = (config.apiBase || PUBLIC_API_BASE).replace(/\/+$/, '');
    this.apiVersion = config.apiVersion || CRAFTER_API_VERSION;

    const enc = encodeURIComponent;
    this.catalog = {
      store: () => this.get('/catalog/store', 'publishable'),
      products: {
        list: (params) => this.get('/catalog/products', 'publishable', listQuery(params, { category: params?.category })),
        retrieve: (id) => this.get(`/catalog/products/${enc(id)}`, 'publishable'),
        all: (params) => this.paginate((p) => this.catalog.products.list(p), params),
      },
      categories: {
        list: (params) => this.get('/catalog/categories', 'publishable', listQuery(params)),
        all: (params) => this.paginate((p) => this.catalog.categories.list(p), params),
      },
    };
    this.customer = {
      retrieve: () => this.get('/customer', 'customer'),
      orders: {
        list: (params) => this.get('/customer/orders', 'customer', listQuery(params)),
        retrieve: (id) => this.get(`/customer/orders/${enc(id)}`, 'customer'),
      },
      inventory: { list: (params) => this.get('/customer/inventory', 'customer', listQuery(params)) },
      chest: {
        list: (params) =>
          this.get(
            '/customer/chest',
            'customer',
            listQuery(params, { used: params?.used === undefined ? undefined : String(params.used) }),
          ),
      },
    };
    this.checkout = {
      sessions: {
        retrieveStatus: (id, clientSecret) =>
          this.request('GET', `/checkout/sessions/${enc(id)}/public`, 'publishable', {
            headers: { 'X-Client-Secret': clientSecret },
          }),
      },
    };
    this.licenses = {
      verify: (input) => this.request('POST', '/licenses/verify', 'none', { body: input }),
      deactivate: (input) => this.request('POST', '/licenses/deactivate', 'none', { body: input }),
    };
  }

  /** `GET /v1/health` (no key) */
  public health(): Promise<V1Health> {
    return this.get('/health', 'none');
  }

  /** Full URL of a /v1 path, e.g. `/catalog/products` → `https://api.crafterpayments.com/v1/catalog/products` */
  public buildUrl(path: string, query?: Query): string {
    const clean = path.startsWith('/') ? path : `/${path}`;
    let url = `${this.apiBase}/v1${clean}`;
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(query || {})) {
      if (value !== undefined && value !== null && value !== '') search.append(key, String(value));
    }
    const text = search.toString();
    if (text) url += `?${text}`;
    return url;
  }

  private get<T>(path: string, auth: Auth, query?: Query): Promise<T> {
    return this.request<T>('GET', path, auth, { query });
  }

  private async *paginate<T, P extends V1ListParams>(
    fetchPage: (params: P) => Promise<V1ListPage<T>>,
    params?: P,
  ): AsyncGenerator<T> {
    let cursor: string | undefined = params?.cursor;
    for (;;) {
      const page = await fetchPage({ ...(params || {}), cursor } as P);
      for (const item of page.items) yield item;
      if (!page.nextCursor) return;
      cursor = page.nextCursor;
    }
  }

  private async credential(auth: Auth): Promise<string | null> {
    if (auth === 'none') return null;
    if (auth === 'publishable') {
      const key = this.config.publishableKey;
      if (!key) {
        throw new CrafterError({
          statusCode: 0,
          type: 'publishable_key_missing',
          message: 'Pass publishableKey to use the public catalog and checkout status.',
        });
      }
      return key;
    }
    const source = this.config.customerToken;
    const token = typeof source === 'function' ? await source() : source;
    if (!token) {
      throw new CrafterError({
        statusCode: 0,
        type: 'customer_token_missing',
        message: 'Pass customerToken (minted by your server with POST /v1/customer_sessions) to read customer data.',
      });
    }
    return token;
  }

  private async request<T>(
    method: 'GET' | 'POST',
    path: string,
    auth: Auth,
    options: { query?: Query; body?: unknown; headers?: Record<string, string> } = {},
  ): Promise<T> {
    const credential = await this.credential(auth);
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'Crafter-Version': this.apiVersion,
      ...(options.headers || {}),
    };
    if (credential) headers.Authorization = `Bearer ${credential}`;
    if (options.body !== undefined) headers['Content-Type'] = 'application/json';

    const doFetch = this.config.fetch || (typeof fetch === 'function' ? fetch : undefined);
    if (!doFetch) {
      throw new CrafterError({ statusCode: 0, message: 'fetch is not available; pass config.fetch' });
    }

    let response: Response;
    try {
      response = await doFetch(this.buildUrl(path, options.query), {
        method,
        headers,
        credentials: 'omit',
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      });
    } catch (error: any) {
      throw new CrafterError({ statusCode: 0, message: error?.message || 'Network request failed', details: error });
    }

    const type = response.headers.get('content-type') || '';
    const data = type.includes('application/json') ? await response.json() : await response.text();
    if (!response.ok) throw CrafterApiV1Error.fromResponse(response.status, data, response.headers);
    return data as T;
  }
}
