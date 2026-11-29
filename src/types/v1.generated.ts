/**
 * Generated from the Crafter /v1 OpenAPI document (openapi/v1-2026-12.json). Do not edit by hand:
 * run `npm run generate:types` (openapi-typescript) after updating the snapshot with `npm run sync:openapi`.
 */

export interface paths {
    "/v1/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Health check */
        get: operations["getHealth"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/openapi.json": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** This OpenAPI document (latest version) */
        get: operations["getOpenApi"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/openapi/{file}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** OpenAPI document of one Crafter-Version (file: `<version>.json`, e.g. 2026-12.json) */
        get: operations["getOpenApiVersion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/catalog/store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The store of the key */
        get: operations["getCatalogStore"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/catalog/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Sellable products
         * @description Sort fields: createdAt, updatedAt, name, price (default -createdAt).
         */
        get: operations["listCatalogProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/catalog/products/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One sellable product */
        get: operations["getCatalogProduct"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/catalog/categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Visible categories
         * @description Sort fields: createdAt, updatedAt, name.
         */
        get: operations["listCatalogCategories"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/forum/categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Forum categories, flattened in display order
         * @description Sort fields: position (default), name, createdAt.
         */
        get: operations["listForumCategories"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/forum/categories/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One forum category (id or slug) */
        get: operations["getForumCategory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/forum/categories/{id}/topics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Published topics of a category
         * @description Sort fields: createdAt (default -createdAt), updatedAt, title, replyCount, viewCount, likeCount.
         */
        get: operations["listForumTopics"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/forum/topics/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One published topic (id or slug) */
        get: operations["getForumTopic"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/forum/topics/{id}/posts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Posts of a published topic
         * @description Sort fields: createdAt (default, oldest first), likeCount.
         */
        get: operations["listForumPosts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/forum/topics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a topic as the customer
         * @description status is pending when the store moderates new topics. 10 writes per player per minute.
         */
        post: operations["createForumTopic"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/forum/topics/{id}/posts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Post to a topic as the customer
         * @description 409 forum_topic_locked when the topic is locked.
         */
        post: operations["createForumPost"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/votes/sites": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Active vote sites of the store */
        get: operations["listVoteSites"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/votes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Vote status of the player */
        get: operations["getVoteStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/votes/{siteId}/claim": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Claim a vote on a site for the player
         * @description The vote site checks the caller IP: call it from the player's browser or game client. 429 vote_cooldown with Retry-After while the cooldown runs.
         */
        post: operations["claimVote"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer_sessions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Mint a customer token (secret key)
         * @description For one store customer (id), your customer (externalId, every player of it) or a verified Minecraft player (minecraftUuid, player sign-in). Valid 15 minutes; writes need scopes.
         */
        post: operations["createCustomerSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer_sessions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Revoke a customer token now */
        delete: operations["revokeCustomerSession"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The customer the token belongs to */
        get: operations["getCustomer"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The customer's orders, newest first */
        get: operations["listCustomerOrders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/orders/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One order of the customer */
        get: operations["getCustomerOrder"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/inventory": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Products the customer owns */
        get: operations["listCustomerInventory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/chest": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The customer's chest items */
        get: operations["listCustomerChest"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/ticket_categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Ticket categories a customer can open a ticket in */
        get: operations["listTicketCategories"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/tickets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * The customer's tickets, newest first
         * @description Sort fields: createdAt, updatedAt.
         */
        get: operations["listTickets"];
        put?: never;
        /** Open a ticket as the customer */
        post: operations["createTicket"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/tickets/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One ticket of the customer with its messages */
        get: operations["getTicket"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/tickets/{id}/replies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reply to an open ticket */
        post: operations["replyTicket"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customer/tickets/{id}/close": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Close a ticket of the customer */
        post: operations["closeTicket"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/checkout/sessions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create a checkout session */
        post: operations["createCheckoutSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/checkout/sessions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Retrieve a checkout session */
        get: operations["getCheckoutSession"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/checkout/sessions/{id}/public": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Status of a session (publishable key + client secret) */
        get: operations["getCheckoutSessionStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/checkout/sessions/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Cancel an open checkout session */
        post: operations["cancelCheckoutSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/licenses/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Verify a license key (optionally activate) */
        post: operations["verifyLicense"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/licenses/deactivate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Remove an activation (fingerprint) */
        post: operations["deactivateLicense"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/store": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The store of the installation */
        get: operations["appGetStore"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List products */
        get: operations["appListProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/products/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Retrieve a product */
        get: operations["appGetProduct"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List categories */
        get: operations["appListCategories"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List orders */
        get: operations["appListOrders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/orders/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Retrieve an order by id or order number */
        get: operations["appGetOrder"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/customers/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Retrieve a customer */
        get: operations["appGetCustomer"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/webhook_endpoints": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The app's webhook endpoints on this store */
        get: operations["appListWebhookEndpoints"];
        put?: never;
        /** Create a webhook endpoint (the signing secret is returned once) */
        post: operations["appCreateWebhookEndpoint"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/webhook_endpoints/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete a webhook endpoint */
        delete: operations["appDeleteWebhookEndpoint"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/players": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List players */
        get: operations["appListPlayers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/players/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Retrieve a player */
        get: operations["appGetPlayer"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Update the app's data on a player */
        patch: operations["appUpdatePlayer"];
        trace?: never;
    };
    "/v1/players/{id}/links": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Link an external account to a player */
        post: operations["appLinkPlayer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/players/{id}/links/{provider}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Unlink a player's external account */
        delete: operations["appUnlinkPlayer"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/roles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The player ranks of the store */
        get: operations["appListRoles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/players/{id}/role": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Set the rank of a player */
        put: operations["appSetPlayerRole"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/servers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The game servers of the store */
        get: operations["appListServers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/servers/{serverId}/commands": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Queue a console command on a server */
        post: operations["appSendCommand"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/commands/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** A command the app sent, with its status */
        get: operations["appGetCommand"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/players/{id}/balance": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** A player's store balance */
        get: operations["appGetBalance"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/players/{id}/balance/credit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Add balance to a player */
        post: operations["appCreditBalance"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/players/{id}/balance/debit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Take balance from a player */
        post: operations["appDebitBalance"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/orders/{id}/delivery/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Retry the delivery of an order */
        post: operations["appRetryDelivery"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/orders/{id}/notes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Add a note to an order */
        post: operations["appAddOrderNote"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/connectors": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The app's CrafterConnect connectors on this store */
        get: operations["appListConnectors"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/servers/{serverId}/connector_actions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Run a connector action on a server */
        post: operations["appRunConnectorAction"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/connector_actions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** A connector action with its status */
        get: operations["appGetConnectorAction"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/app_data": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the app's data records */
        get: operations["appListData"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/app_data/{namespace}/{key}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Retrieve one record (secret: { set: true } only) */
        get: operations["appGetData"];
        /** Create or replace a record */
        put: operations["appPutData"];
        post?: never;
        /** Delete a record */
        delete: operations["appDeleteData"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** @description Body of every failed request. Known types: api_key_invalid, api_key_wrong_type, api_key_exposed, api_key_limit_reached, customer_session_invalid, customer_session_not_found, customer_session_origin_not_allowed, api_origin_not_allowed, customer_session_scope_missing, customer_player_required, category_not_found, forum_topic_not_found, forum_topic_locked, forum_message_not_found, forum_reply_not_found, forum_creation_disabled, already_liked, not_liked, bulk_action_invalid, invalid_request_body, insufficient_permission, insufficient_permissions, ticket_not_found, ticket_category_not_found, ticket_category_already_exists, ticket_category_has_tickets, ticket_already_closed, ticket_already_open, ticket_message_template_not_found, ticket_message_template_already_exists, ticket_message_template_not_active, vote_cooldown, vote_provider_not_found, vote_provider_inactive, invalid_vote_response, vote_failed, checkout_session_not_found, checkout_session_not_open, checkout_payment_in_progress, checkout_already_paid, checkout_line_items_invalid, checkout_player_invalid, checkout_return_url_not_allowed, checkout_metadata_invalid, checkout_origin_not_allowed, checkout_email_required, email_invalid, email_disposable, email_domain_unreachable, store_domain_missing, checkout_test_payments_unavailable, creator_code_not_found, gift_cards_disabled, player_identity_required, headless_origin_invalid, headless_origins_version_conflict, license_verify_rate_limited, license_not_found, license_activation_not_found, app_token_invalid, app_token_scope_missing, product_not_found, order_not_found, app_webhook_scope_missing, app_webhook_installation_inactive, app_webhook_events_invalid, app_webhook_limit_reached, app_webhook_livemode_required, app_command_not_allowed, app_command_not_found, app_command_server_unsupported, app_connector_not_found, app_connector_disabled, app_connector_not_on_server, app_connector_action_invalid, app_connector_action_not_found, app_installation_not_found, app_player_link_conflict, app_player_not_editable, app_role_not_assignable, role_not_found, server_not_found, insufficient_balance, order_delivery_not_retryable, store_webhook_not_found, store_webhook_url_invalid, store_webhook_events_invalid, store_webhook_limit_reached, store_webhook_format_not_legacy, webhook_delivery_not_found, webhook_delivery_in_progress, webhook_payload_expired, app_data_not_found, app_data_value_invalid, app_data_value_too_large, app_data_quota_exceeded, app_data_reveal_forbidden, idempotency_key_required, idempotency_key_reused, idempotency_in_progress, plan_feature_unavailable, plan_limit_reached, crafter_version_unsupported, list_limit_invalid, list_cursor_invalid, list_sort_invalid, validation_failed, website_not_found, user_not_found, not_found, bad_request, unauthorized, forbidden, method_not_allowed, conflict, payload_too_large, unsupported_media_type, unprocessable_entity, too_many_requests, service_unavailable, internal_server_error. */
        Error: {
            error: {
                /** @description Machine readable error type (stable within an API version) */
                type: string;
                /** @description English, human readable */
                message: string;
                /** @description Invalid request field, when one is known */
                param?: string;
                details?: {
                    [key: string]: unknown;
                };
                /** @description Same as the X-Request-Id header */
                requestId?: string;
            };
        };
        /** @description Lexical JSON document (`{ root: { type: "root", children: [...] } }`), sanitized by the server */
        LexicalDocument: {
            root: {
                /** @constant */
                type: "root";
                children: Record<string, never>[];
            };
        } & {
            [key: string]: unknown;
        };
        Health: {
            /** @constant */
            status: "ok";
            version: string;
        };
        Store: {
            id: string;
            /** @constant */
            object: "store";
            livemode: boolean;
            name: string;
            url: string | null;
            description: string | null;
            currency: string;
            languages: {
                default: string;
                enabled: string[];
            };
            /** Format: date-time */
            createdAt: string | null;
        };
        Product: {
            id: string;
            /** @constant */
            object: "product";
            livemode: boolean;
            name: string;
            slug: string | null;
            /** @description Plain text */
            description: string;
            type: string;
            categoryId: string | null;
            images: string[];
            /** @description List price in `currency` (major unit) */
            price: number;
            /** @description Price after the product discount */
            unitAmount: number;
            currency: string;
            discount: {
                /** @enum {unknown} */
                type: "percentage" | "fixed";
                value: number;
            } | null;
            /** @description null: unlimited */
            stock: number | null;
            visible: boolean;
            tags: string[];
            /** Format: date-time */
            createdAt: string | null;
            /** Format: date-time */
            updatedAt: string | null;
        };
        Category: {
            id: string;
            /** @constant */
            object: "category";
            livemode: boolean;
            name: string;
            slug: string | null;
            description: string | null;
            image: string | null;
            visible: boolean;
            /** Format: date-time */
            createdAt: string | null;
            /** Format: date-time */
            updatedAt: string | null;
        };
        CustomerSessionCreate: {
            /** @description Exactly one of id, externalId, minecraftUuid */
            customer: {
                /** @description Store customer id */
                id?: string;
                /** @description Your own customer id (covers every player of it) */
                externalId?: string;
                /** @description Player sign-in (#624): UUID of a Microsoft-verified Minecraft account */
                minecraftUuid?: string;
            };
            /** @description Write permissions of the token; without scopes it is read only */
            scopes?: ("forum:write" | "tickets:write" | "votes:claim")[];
        };
        CustomerSession: {
            /** @constant */
            object: "customer_session";
            id: string;
            /** @description Customer token (JWT) for /v1/customer/*; valid 15 minutes */
            token: string;
            /** Format: date-time */
            expiresAt: string;
            expiresIn: number;
            livemode: boolean;
            customer: {
                id: string | null;
                externalId: string | null;
            };
            scopes: ("forum:write" | "tickets:write" | "votes:claim")[];
        };
        CustomerSessionRevoked: {
            /** @constant */
            object: "customer_session";
            id: string;
            /** @constant */
            revoked: true;
            /** Format: date-time */
            revokedAt: string;
        };
        Customer: {
            /** @constant */
            object: "customer";
            id: string | null;
            externalId: string | null;
            livemode: boolean;
            players: {
                id: string;
                username: string | null;
                guest: boolean;
                minecraft: {
                    uuid: string;
                    username: string | null;
                    edition: string | null;
                } | null;
                /** Format: date-time */
                createdAt: string | null;
            }[];
            scopes: ("forum:write" | "tickets:write" | "votes:claim")[];
        };
        CustomerOrder: {
            /** @constant */
            object: "order";
            id: string;
            number: string;
            /** Format: date-time */
            createdAt: string | null;
            /** Format: date-time */
            paidAt: string | null;
            status: string;
            paymentStatus: string;
            deliveryStatus: string | null;
            /** Format: date-time */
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
            items: {
                productId: string | null;
                name: string;
                quantity: number;
                unitAmount: number | null;
                lineTotal: number | null;
            }[];
            livemode: boolean;
        };
        InventoryItem: {
            /** @constant */
            object: "inventory_item";
            id: string;
            productId: string;
            name: string;
            quantity: number;
            ordersCount: number;
            /** Format: date-time */
            firstPurchasedAt: string | null;
            /** Format: date-time */
            lastPurchasedAt: string | null;
        };
        ChestItem: {
            /** @constant */
            object: "chest_item";
            id: string;
            productId: string | null;
            name: string;
            image: string | null;
            used: boolean;
            orderId: string | null;
            /** Format: date-time */
            createdAt: string | null;
            /** Format: date-time */
            updatedAt: string | null;
        };
        CheckoutSessionCreate: {
            lineItems: {
                productId: string;
                quantity: number;
            }[];
            customer?: {
                email?: string | null;
                externalId?: string | null;
                player?: {
                    type: string;
                    username?: string;
                    id?: string;
                    uuid?: string;
                } | null;
            };
            locale?: string;
            /** @description Suggestion; the display currency is set by the server */
            currency?: string;
            /** @enum {unknown} */
            uiMode?: "hosted" | "embedded";
            successUrl?: string;
            cancelUrl?: string;
            allowCoupons?: boolean;
            couponCode?: string | null;
            expiresInSeconds?: number;
            clientReferenceId?: string | null;
            metadata?: {
                [key: string]: string;
            };
        };
        CheckoutSession: {
            id: string;
            /** @constant */
            object: "checkout.session";
            livemode: boolean;
            /** @enum {unknown} */
            status: "open" | "processing" | "complete" | "expired" | "canceled";
            paymentStatus: string;
            /** @enum {unknown} */
            uiMode: "hosted" | "embedded";
            url: string;
            /** @description Pass to the browser for the status read */
            clientSecret?: string;
            /** Format: date-time */
            expiresAt: string;
            /** Format: date-time */
            createdAt: string;
            storeCurrency: string;
            amountSubtotal: number;
            /** @description Null until payment starts (tax depends on the billing country) */
            amountTotal: number | null;
            currency: string | null;
            lineItems: {
                [key: string]: unknown;
            }[];
            customer: {
                [key: string]: unknown;
            } | null;
            clientReferenceId: string | null;
            metadata: {
                [key: string]: string;
            };
            orderId: string | null;
            paymentId: string | null;
            /** Format: date-time */
            completedAt: string | null;
        };
        CheckoutSessionStatus: {
            id: string;
            /** @constant */
            object: "checkout.session";
            status: string;
            paymentStatus: string;
            amountTotal: number | null;
            currency: string | null;
            orderId: string | null;
            delivery: {
                status: string | null;
            };
            /** Format: date-time */
            expiresAt: string;
        };
        LicenseVerifyRequest: {
            licenseKey: string;
            productId: string;
            /** @description Device or installation id */
            fingerprint?: string;
            label?: string;
            activate?: boolean;
        };
        LicenseVerifyResult: {
            valid: boolean;
            status?: string;
            reason?: string;
            productId?: string;
            /** Format: date-time */
            expiresAt?: string | null;
            activations?: {
                used: number;
                max: number | null;
            };
            customer?: {
                id: string;
            };
        };
        LicenseDeactivateRequest: {
            licenseKey: string;
            productId: string;
            fingerprint: string;
        };
        LicenseDeactivateResult: {
            success: boolean;
            activations?: {
                used: number;
                max: number | null;
            };
        };
        Author: {
            id: string | null;
            name: string | null;
        };
        ForumCategory: {
            /** @constant */
            object: "forum_category";
            id: string;
            slug: string | null;
            name: string;
            description: string | null;
            icon: string | null;
            parentId: string | null;
            /** @description Display order (parents before their sub categories) */
            position: number;
            topicsCount: number;
            /** Format: date-time */
            createdAt: string | null;
            /** Format: date-time */
            updatedAt: string | null;
        };
        ForumTopic: {
            /** @constant */
            object: "forum_topic";
            id: string;
            slug: string | null;
            categoryId: string;
            title: string;
            content: components["schemas"]["LexicalDocument"] | null;
            author: components["schemas"]["Author"];
            /** @enum {unknown} */
            status: "published" | "pending" | "rejected";
            pinned: boolean;
            locked: boolean;
            postsCount: number;
            viewCount: number;
            likeCount: number;
            /** Format: date-time */
            createdAt: string | null;
            /** Format: date-time */
            updatedAt: string | null;
        };
        ForumPost: {
            /** @constant */
            object: "forum_post";
            id: string;
            topicId: string;
            author: components["schemas"]["Author"];
            content: components["schemas"]["LexicalDocument"] | null;
            likeCount: number;
            replies: {
                id: string;
                author: components["schemas"]["Author"];
                content: components["schemas"]["LexicalDocument"] | null;
                /** Format: date-time */
                createdAt: string | null;
                /** Format: date-time */
                updatedAt: string | null;
            }[];
            /** Format: date-time */
            createdAt: string | null;
            /** Format: date-time */
            updatedAt: string | null;
        };
        ForumTopicCreate: {
            /** @description Category id or slug */
            categoryId: string;
            title: string;
            /** @description Plain text (one paragraph per line) or a Lexical document */
            content: string | components["schemas"]["LexicalDocument"];
            /** @description Only when the token covers several players */
            playerId?: string;
        };
        ForumPostCreate: {
            /** @description Plain text (one paragraph per line) or a Lexical document */
            content: string | components["schemas"]["LexicalDocument"];
            /** @description Only when the token covers several players */
            playerId?: string;
        };
        TicketCategory: {
            /** @constant */
            object: "ticket_category";
            id: string;
            name: string;
            description: string | null;
            color: string | null;
        };
        TicketMessage: {
            /** @enum {unknown} */
            from: "customer" | "staff" | "system";
            authorName: string | null;
            content: components["schemas"]["LexicalDocument"] | null;
            /** Format: date-time */
            createdAt: string | null;
        };
        Ticket: {
            /** @constant */
            object: "ticket";
            id: string;
            title: string;
            /** @enum {unknown} */
            status: "open" | "answered" | "in_progress" | "closed";
            category: {
                id: string;
                name: string;
            } | null;
            closeReason: string | null;
            messagesCount: number;
            /** Format: date-time */
            lastMessageAt: string | null;
            /** @description Set on retrieve and writes; null in lists */
            messages: components["schemas"]["TicketMessage"][] | null;
            /** Format: date-time */
            createdAt: string | null;
            /** Format: date-time */
            updatedAt: string | null;
        };
        TicketCreate: {
            categoryId: string;
            title: string;
            /** @description First message: plain text or a Lexical document */
            message: string | components["schemas"]["LexicalDocument"];
            /** @description Only when the token covers several players */
            playerId?: string;
        };
        TicketReply: {
            /** @description Plain text or a Lexical document */
            message: string | components["schemas"]["LexicalDocument"];
        };
        TicketClose: {
            reason?: string;
        };
        VoteSite: {
            /** @constant */
            object: "vote_site";
            id: string;
            type: string;
            name: string;
        };
        VoteStatus: {
            /** @constant */
            object: "vote_status";
            playerId: string;
            canVote: boolean;
            /** Format: date-time */
            nextVoteAt: string | null;
            sites: components["schemas"]["VoteSite"][];
        };
        VoteClaimRequest: {
            /** @description Only when the token covers several players */
            playerId?: string;
        };
        VoteClaim: {
            /** @constant */
            object: "vote_claim";
            siteId: string;
            playerId: string;
            /** @constant */
            claimed: true;
            /** Format: date-time */
            nextVoteAt: string | null;
        };
        Order: {
            id: string;
            /** @constant */
            object: "order";
            livemode: boolean;
            number: string;
            /** @enum {unknown} */
            status: "pending" | "paid" | "failed" | "canceled" | "refunded";
            /** @enum {unknown} */
            type: "cart" | "balance";
            amount: number;
            currency: string;
            lineItems: {
                productId: string | null;
                name: string | null;
                quantity: number;
                unitAmount: number | null;
            }[];
            customer: {
                id: string | null;
                /** @description Only with read_customers */
                name: string | null;
                /** @description Only with read_customers */
                email: string | null;
            };
            delivery: {
                status: string | null;
                /** Format: date-time */
                deliveredAt: string | null;
                simulated: boolean;
            };
            checkoutSessionId: string | null;
            /** Format: date-time */
            createdAt: string | null;
            /** Format: date-time */
            updatedAt: string | null;
        };
        StoreCustomer: {
            id: string;
            /** @constant */
            object: "customer";
            livemode: boolean;
            username: string | null;
            email: string | null;
            emailVerified: boolean;
            locale: string | null;
            /** Format: date-time */
            createdAt: string | null;
        };
        WebhookEndpointCreate: {
            /** @description Public HTTPS URL */
            url: string;
            events: string[];
            livemode: boolean;
            description?: string;
        };
        WebhookEndpoint: {
            id: string;
            /** @constant */
            object: "webhook_endpoint";
            livemode: boolean;
            url: string;
            events: string[];
            description: string | null;
            enabled: boolean;
            disabledReason: string | null;
            apiVersion: string | null;
            /** Format: date-time */
            createdAt: string | null;
            /** Format: date-time */
            updatedAt: string | null;
            /** @description Signing secret; only in the create response */
            secret?: string;
        };
        Deleted: {
            id: string;
            object: string;
            /** @constant */
            deleted: true;
        };
        Player: {
            id: string;
            /** @constant */
            object: "player";
            livemode: boolean;
            username: string | null;
            roleId: string | null;
            banned: boolean;
            online: boolean;
            playTimeMinutes: number;
            linkedAccounts: {
                [key: string]: unknown;
            };
            appData: {
                [key: string]: unknown;
            };
            /** @description Only with read_customers */
            email?: string | null;
            /** @description Only with read_balance */
            balance?: number;
            /** Format: date-time */
            createdAt: string | null;
        };
        PlayerUpdate: {
            appData: {
                [key: string]: unknown;
            };
        };
        PlayerLinkCreate: {
            /** @enum {unknown} */
            provider: "discord";
            externalId: string;
            username?: string;
        };
        PlayerRoleSet: {
            roleId: string;
        };
        Role: {
            id: string;
            /** @constant */
            object: "role";
            name: string;
            kind: string;
            color: string | null;
            default: boolean;
        };
        Server: {
            id: string;
            /** @constant */
            object: "server";
            name: string;
            game: string;
            identityType: string;
            crafterConnect: boolean;
            connected: boolean;
            /** Format: date-time */
            lastSeenAt: string | null;
        };
        CommandCreate: {
            command: string;
            playerName?: string;
            requireOnline?: boolean;
        };
        Command: {
            id: string;
            /** @constant */
            object: "command";
            livemode: boolean;
            serverId: string;
            command: string;
            playerName: string | null;
            /** @enum {unknown} */
            status: "queued" | "sent" | "executed" | "queued_on_server" | "failed";
            failureReason: string | null;
            attempts: number;
            /** Format: date-time */
            createdAt: string | null;
            /** Format: date-time */
            sentAt: string | null;
            /** Format: date-time */
            completedAt: string | null;
        };
        Balance: {
            /** @constant */
            object: "balance";
            playerId: string;
            amount: number;
            currency: string;
        } & {
            [key: string]: unknown;
        };
        BalanceChange: {
            amount: number;
            reason: string;
        };
        BalanceTransaction: {
            id: string;
            /** @constant */
            object: "balance_transaction";
            livemode: boolean;
            playerId: string;
            /** @enum {unknown} */
            type: "credit" | "debit";
            amount: number;
            currency: string;
            balanceAfter: number;
            reason: string;
            /** Format: date-time */
            createdAt: string | null;
        };
        DeliveryRetry: {
            /** @constant */
            object: "delivery_retry";
            orderId: string;
            outcome: string;
            deliveryStatus: string | null;
            attempts: number;
        };
        OrderNoteCreate: {
            text: string;
        };
        OrderNote: {
            id: string;
            /** @constant */
            object: "order_note";
            orderId: string;
            text: string;
            createdAt: string | null;
        };
        Connector: {
            /** @constant */
            object: "connector";
            id: string;
        } & {
            [key: string]: unknown;
        };
        ConnectorActionCreate: {
            connectorId: string;
            action: string;
            args?: {
                [key: string]: unknown;
            };
            playerName?: string;
            requireOnline?: boolean;
        };
        ConnectorAction: {
            /** @constant */
            object: "connector_action";
            id: string;
            status: string;
        } & {
            [key: string]: unknown;
        };
        AppData: {
            /** @constant */
            object: "app_data";
            namespace: string;
            key: string;
            secret: boolean;
            /** @description Secret records: the value is never returned */
            set?: boolean;
            /** @description JSON value (not for secret records) */
            value?: unknown;
            /** Format: date-time */
            updatedAt: string;
        };
        AppDataPut: {
            /** @description Any JSON value (at most 64 KB serialized) */
            value: unknown;
            secret?: boolean;
        };
        AppDataList: {
            /** @constant */
            object: "list";
            data: components["schemas"]["AppData"][];
        } & {
            [key: string]: unknown;
        };
        AppDataDeleted: {
            object: string;
            deleted: boolean;
        } & {
            [key: string]: unknown;
        };
        ProductPage: {
            items: components["schemas"]["Product"][];
            /** @description Pass as `cursor` for the next page; null on the last page */
            nextCursor: string | null;
            /** @description Number of matching items; only on the first page */
            total?: number;
        };
        CategoryPage: {
            items: components["schemas"]["Category"][];
            /** @description Pass as `cursor` for the next page; null on the last page */
            nextCursor: string | null;
            /** @description Number of matching items; only on the first page */
            total?: number;
        };
        CustomerOrderPage: {
            items: components["schemas"]["CustomerOrder"][];
            /** @description Pass as `cursor` for the next page; null on the last page */
            nextCursor: string | null;
            /** @description Number of matching items; only on the first page */
            total?: number;
        };
        InventoryItemPage: {
            items: components["schemas"]["InventoryItem"][];
            /** @description Pass as `cursor` for the next page; null on the last page */
            nextCursor: string | null;
            /** @description Number of matching items; only on the first page */
            total?: number;
        };
        ChestItemPage: {
            items: components["schemas"]["ChestItem"][];
            /** @description Pass as `cursor` for the next page; null on the last page */
            nextCursor: string | null;
            /** @description Number of matching items; only on the first page */
            total?: number;
        };
        ForumCategoryPage: {
            items: components["schemas"]["ForumCategory"][];
            /** @description Pass as `cursor` for the next page; null on the last page */
            nextCursor: string | null;
            /** @description Number of matching items; only on the first page */
            total?: number;
        };
        ForumTopicPage: {
            items: components["schemas"]["ForumTopic"][];
            /** @description Pass as `cursor` for the next page; null on the last page */
            nextCursor: string | null;
            /** @description Number of matching items; only on the first page */
            total?: number;
        };
        ForumPostPage: {
            items: components["schemas"]["ForumPost"][];
            /** @description Pass as `cursor` for the next page; null on the last page */
            nextCursor: string | null;
            /** @description Number of matching items; only on the first page */
            total?: number;
        };
        TicketCategoryPage: {
            items: components["schemas"]["TicketCategory"][];
            /** @description Pass as `cursor` for the next page; null on the last page */
            nextCursor: string | null;
            /** @description Number of matching items; only on the first page */
            total?: number;
        };
        TicketPage: {
            items: components["schemas"]["Ticket"][];
            /** @description Pass as `cursor` for the next page; null on the last page */
            nextCursor: string | null;
            /** @description Number of matching items; only on the first page */
            total?: number;
        };
        VoteSitePage: {
            items: components["schemas"]["VoteSite"][];
            /** @description Pass as `cursor` for the next page; null on the last page */
            nextCursor: string | null;
            /** @description Number of matching items; only on the first page */
            total?: number;
        };
        ProductList: {
            /** @constant */
            object: "list";
            data: components["schemas"]["Product"][];
            hasMore: boolean;
            url: string;
        };
        CategoryList: {
            /** @constant */
            object: "list";
            data: components["schemas"]["Category"][];
            hasMore: boolean;
            url: string;
        };
        OrderList: {
            /** @constant */
            object: "list";
            data: components["schemas"]["Order"][];
            hasMore: boolean;
            url: string;
        };
        WebhookEndpointList: {
            /** @constant */
            object: "list";
            data: components["schemas"]["WebhookEndpoint"][];
            hasMore: boolean;
            url: string;
        };
        PlayerList: {
            /** @constant */
            object: "list";
            data: components["schemas"]["Player"][];
            hasMore: boolean;
            url: string;
        };
        RoleList: {
            /** @constant */
            object: "list";
            data: components["schemas"]["Role"][];
            hasMore: boolean;
            url: string;
        };
        ServerList: {
            /** @constant */
            object: "list";
            data: components["schemas"]["Server"][];
            hasMore: boolean;
            url: string;
        };
        ConnectorList: {
            /** @constant */
            object: "list";
            data: components["schemas"]["Connector"][];
            hasMore: boolean;
            url: string;
        };
    };
    responses: {
        /** @description Invalid request (validation_failed, list_*_invalid, …) */
        Error400: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Missing or invalid credential */
        Error401: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Wrong key type, origin not allowed, scope missing or plan feature unavailable */
        Error403: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Not found, or not available in this region (TR) */
        Error404: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Conflicts with the current state */
        Error409: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Rate limited; see Retry-After */
        Error429: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "Retry-After": components["headers"]["RetryAfter"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
    };
    parameters: {
        /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
        CrafterVersion: "2026-12";
        /** @description Page size, 1-100 (default 25; larger values are capped) */
        Limit: number;
        /** @description `nextCursor` of the previous page */
        Cursor: string;
        /** @description `field`, `-field`, `field:asc` or `field:desc`; allowed fields per endpoint */
        Sort: string;
        /** @description 1 to 100, default 10 */
        AppLimit: string;
        /** @description Id of the last object of the previous page */
        StartingAfter: string;
        /** @description 1-255 characters; a retry with the same key and body returns the first response */
        IdempotencyKey: string;
    };
    requestBodies: never;
    headers: {
        /** @description Request id; quote it to support */
        RequestId: string;
        /** @description API version that served the request */
        CrafterVersion: string;
        /** @description Seconds to wait (429) */
        RetryAfter: number;
    };
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getHealth: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Health"];
                };
            };
            400: components["responses"]["Error400"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    getOpenApi: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            400: components["responses"]["Error400"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    getOpenApiVersion: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                file: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            400: components["responses"]["Error400"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    getCatalogStore: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Store"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    listCatalogProducts: {
        parameters: {
            query?: {
                /** @description Page size, 1-100 (default 25; larger values are capped) */
                limit?: components["parameters"]["Limit"];
                /** @description `nextCursor` of the previous page */
                cursor?: components["parameters"]["Cursor"];
                /** @description `field`, `-field`, `field:asc` or `field:desc`; allowed fields per endpoint */
                sort?: components["parameters"]["Sort"];
                /** @description Only products of this category id */
                category?: string;
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductPage"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    getCatalogProduct: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Product"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    listCatalogCategories: {
        parameters: {
            query?: {
                /** @description Page size, 1-100 (default 25; larger values are capped) */
                limit?: components["parameters"]["Limit"];
                /** @description `nextCursor` of the previous page */
                cursor?: components["parameters"]["Cursor"];
                /** @description `field`, `-field`, `field:asc` or `field:desc`; allowed fields per endpoint */
                sort?: components["parameters"]["Sort"];
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryPage"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    listForumCategories: {
        parameters: {
            query?: {
                /** @description Page size, 1-100 (default 25; larger values are capped) */
                limit?: components["parameters"]["Limit"];
                /** @description `nextCursor` of the previous page */
                cursor?: components["parameters"]["Cursor"];
                /** @description `field`, `-field`, `field:asc` or `field:desc`; allowed fields per endpoint */
                sort?: components["parameters"]["Sort"];
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ForumCategoryPage"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    getForumCategory: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ForumCategory"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    listForumTopics: {
        parameters: {
            query?: {
                /** @description Page size, 1-100 (default 25; larger values are capped) */
                limit?: components["parameters"]["Limit"];
                /** @description `nextCursor` of the previous page */
                cursor?: components["parameters"]["Cursor"];
                /** @description `field`, `-field`, `field:asc` or `field:desc`; allowed fields per endpoint */
                sort?: components["parameters"]["Sort"];
                /** @description Title contains */
                q?: string;
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ForumTopicPage"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    getForumTopic: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ForumTopic"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    listForumPosts: {
        parameters: {
            query?: {
                /** @description Page size, 1-100 (default 25; larger values are capped) */
                limit?: components["parameters"]["Limit"];
                /** @description `nextCursor` of the previous page */
                cursor?: components["parameters"]["Cursor"];
                /** @description `field`, `-field`, `field:asc` or `field:desc`; allowed fields per endpoint */
                sort?: components["parameters"]["Sort"];
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ForumPostPage"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    createForumTopic: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ForumTopicCreate"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ForumTopic"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    createForumPost: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ForumPostCreate"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ForumPost"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            409: components["responses"]["Error409"];
            429: components["responses"]["Error429"];
        };
    };
    listVoteSites: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VoteSitePage"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    getVoteStatus: {
        parameters: {
            query?: {
                /** @description Only when the token covers several players */
                playerId?: string;
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VoteStatus"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    claimVote: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                siteId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VoteClaimRequest"];
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VoteClaim"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    createCustomerSession: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CustomerSessionCreate"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CustomerSession"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    revokeCustomerSession: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CustomerSessionRevoked"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    getCustomer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Customer"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    listCustomerOrders: {
        parameters: {
            query?: {
                /** @description Page size, 1-100 (default 25; larger values are capped) */
                limit?: components["parameters"]["Limit"];
                /** @description `nextCursor` of the previous page */
                cursor?: components["parameters"]["Cursor"];
                /** @description `field`, `-field`, `field:asc` or `field:desc`; allowed fields per endpoint */
                sort?: components["parameters"]["Sort"];
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CustomerOrderPage"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    getCustomerOrder: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CustomerOrder"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    listCustomerInventory: {
        parameters: {
            query?: {
                /** @description Page size, 1-100 (default 25; larger values are capped) */
                limit?: components["parameters"]["Limit"];
                /** @description `nextCursor` of the previous page */
                cursor?: components["parameters"]["Cursor"];
                /** @description `field`, `-field`, `field:asc` or `field:desc`; allowed fields per endpoint */
                sort?: components["parameters"]["Sort"];
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InventoryItemPage"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    listCustomerChest: {
        parameters: {
            query?: {
                /** @description Page size, 1-100 (default 25; larger values are capped) */
                limit?: components["parameters"]["Limit"];
                /** @description `nextCursor` of the previous page */
                cursor?: components["parameters"]["Cursor"];
                /** @description `field`, `-field`, `field:asc` or `field:desc`; allowed fields per endpoint */
                sort?: components["parameters"]["Sort"];
                used?: "true" | "false";
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChestItemPage"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    listTicketCategories: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TicketCategoryPage"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    listTickets: {
        parameters: {
            query?: {
                /** @description Page size, 1-100 (default 25; larger values are capped) */
                limit?: components["parameters"]["Limit"];
                /** @description `nextCursor` of the previous page */
                cursor?: components["parameters"]["Cursor"];
                /** @description `field`, `-field`, `field:asc` or `field:desc`; allowed fields per endpoint */
                sort?: components["parameters"]["Sort"];
                status?: "open" | "answered" | "in_progress" | "closed";
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TicketPage"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    createTicket: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TicketCreate"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ticket"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    getTicket: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ticket"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    replyTicket: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TicketReply"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ticket"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            409: components["responses"]["Error409"];
            429: components["responses"]["Error429"];
        };
    };
    closeTicket: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TicketClose"];
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ticket"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            409: components["responses"]["Error409"];
            429: components["responses"]["Error429"];
        };
    };
    createCheckoutSession: {
        parameters: {
            query?: never;
            header: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
                /** @description 1-255 characters; a retry with the same key and body returns the first response */
                "Idempotency-Key": components["parameters"]["IdempotencyKey"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CheckoutSessionCreate"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CheckoutSession"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            409: components["responses"]["Error409"];
            429: components["responses"]["Error429"];
        };
    };
    getCheckoutSession: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CheckoutSession"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    getCheckoutSessionStatus: {
        parameters: {
            query?: never;
            header: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
                "X-Client-Secret": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CheckoutSessionStatus"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    cancelCheckoutSession: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CheckoutSession"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            409: components["responses"]["Error409"];
            429: components["responses"]["Error429"];
        };
    };
    verifyLicense: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LicenseVerifyRequest"];
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LicenseVerifyResult"];
                };
            };
            400: components["responses"]["Error400"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    deactivateLicense: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LicenseDeactivateRequest"];
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LicenseDeactivateResult"];
                };
            };
            400: components["responses"]["Error400"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appGetStore: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Store"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appListProducts: {
        parameters: {
            query?: {
                /** @description 1 to 100, default 10 */
                limit?: components["parameters"]["AppLimit"];
                /** @description Id of the last object of the previous page */
                starting_after?: components["parameters"]["StartingAfter"];
                category?: string;
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductList"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appGetProduct: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Product"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appListCategories: {
        parameters: {
            query?: {
                /** @description 1 to 100, default 10 */
                limit?: components["parameters"]["AppLimit"];
                /** @description Id of the last object of the previous page */
                starting_after?: components["parameters"]["StartingAfter"];
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryList"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appListOrders: {
        parameters: {
            query?: {
                /** @description 1 to 100, default 10 */
                limit?: components["parameters"]["AppLimit"];
                /** @description Id of the last object of the previous page */
                starting_after?: components["parameters"]["StartingAfter"];
                livemode?: "true" | "false";
                status?: "pending" | "paid" | "failed" | "canceled" | "refunded";
                customer?: string;
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrderList"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appGetOrder: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Order"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appGetCustomer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StoreCustomer"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appListWebhookEndpoints: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WebhookEndpointList"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appCreateWebhookEndpoint: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["WebhookEndpointCreate"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WebhookEndpoint"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appDeleteWebhookEndpoint: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Deleted"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appListPlayers: {
        parameters: {
            query?: {
                /** @description 1 to 100, default 10 */
                limit?: components["parameters"]["AppLimit"];
                /** @description Id of the last object of the previous page */
                starting_after?: components["parameters"]["StartingAfter"];
                username?: string;
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PlayerList"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appGetPlayer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Player"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appUpdatePlayer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PlayerUpdate"];
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Player"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appLinkPlayer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PlayerLinkCreate"];
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Player"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            409: components["responses"]["Error409"];
            429: components["responses"]["Error429"];
        };
    };
    appUnlinkPlayer: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
                provider: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Player"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appListRoles: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RoleList"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appSetPlayerRole: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PlayerRoleSet"];
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        object?: "player_role";
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appListServers: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServerList"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appSendCommand: {
        parameters: {
            query?: never;
            header: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
                /** @description 1-255 characters; a retry with the same key and body returns the first response */
                "Idempotency-Key": components["parameters"]["IdempotencyKey"];
            };
            path: {
                serverId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CommandCreate"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Command"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appGetCommand: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Command"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appGetBalance: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Balance"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appCreditBalance: {
        parameters: {
            query?: never;
            header: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
                /** @description 1-255 characters; a retry with the same key and body returns the first response */
                "Idempotency-Key": components["parameters"]["IdempotencyKey"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BalanceChange"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BalanceTransaction"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appDebitBalance: {
        parameters: {
            query?: never;
            header: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
                /** @description 1-255 characters; a retry with the same key and body returns the first response */
                "Idempotency-Key": components["parameters"]["IdempotencyKey"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BalanceChange"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BalanceTransaction"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            409: components["responses"]["Error409"];
            429: components["responses"]["Error429"];
        };
    };
    appRetryDelivery: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeliveryRetry"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            409: components["responses"]["Error409"];
            429: components["responses"]["Error429"];
        };
    };
    appAddOrderNote: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrderNoteCreate"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrderNote"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appListConnectors: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConnectorList"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appRunConnectorAction: {
        parameters: {
            query?: never;
            header: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
                /** @description 1-255 characters; a retry with the same key and body returns the first response */
                "Idempotency-Key": components["parameters"]["IdempotencyKey"];
            };
            path: {
                serverId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConnectorActionCreate"];
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConnectorAction"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appGetConnectorAction: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConnectorAction"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appListData: {
        parameters: {
            query?: {
                namespace?: string;
                cursor?: string;
                limit?: string;
            };
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppDataList"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appGetData: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                namespace: string;
                key: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppData"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appPutData: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                namespace: string;
                key: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppDataPut"];
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppData"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
    appDeleteData: {
        parameters: {
            query?: never;
            header?: {
                /** @description Pins the API version; default the latest. Unsupported: 400 crafter_version_unsupported. */
                "Crafter-Version"?: components["parameters"]["CrafterVersion"];
            };
            path: {
                namespace: string;
                key: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "Crafter-Version": components["headers"]["CrafterVersion"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppDataDeleted"];
                };
            };
            400: components["responses"]["Error400"];
            401: components["responses"]["Error401"];
            403: components["responses"]["Error403"];
            404: components["responses"]["Error404"];
            429: components["responses"]["Error429"];
        };
    };
}
