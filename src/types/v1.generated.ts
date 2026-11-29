/**
 * Generated from the Crafter /v1 OpenAPI document (openapi/v1-2026-12.json). Do not edit by hand:
 * run `npm run generate:types` (openapi-typescript) after updating the snapshot with `npm run sync:openapi`.
 * The first version was converted from the same snapshot without openapi-typescript (it was not installed yet); the
 * next `generate:types` run replaces it with the tool's output. The shape (components / paths / operations) is the same.
 */

export interface components {
    schemas: {
        /** @description Body of every failed request. Known types: api_key_invalid, api_key_wrong_type, api_key_exposed, api_key_limit_reached, customer_session_invalid, customer_session_not_found, customer_session_origin_not_allowed, api_origin_not_allowed, customer_session_scope_missing, customer_player_required, categor… */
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
                type: "root";
                children: {
                    [key: string]: unknown;
                }[];
            };
            [key: string]: unknown;
        };
        Health: {
            status: "ok";
            version: string;
        };
        Store: {
            id: string;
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
            createdAt: string | null;
        };
        Product: {
            id: string;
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
                type: "percentage" | "fixed";
                value: number;
            } | null;
            /** @description null: unlimited */
            stock: number | null;
            visible: boolean;
            tags: string[];
            createdAt: string | null;
            updatedAt: string | null;
        };
        Category: {
            id: string;
            object: "category";
            livemode: boolean;
            name: string;
            slug: string | null;
            description: string | null;
            image: string | null;
            visible: boolean;
            createdAt: string | null;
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
            object: "customer_session";
            id: string;
            /** @description Customer token (JWT) for /v1/customer/*; valid 15 minutes */
            token: string;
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
            object: "customer_session";
            id: string;
            revoked: true;
            revokedAt: string;
        };
        Customer: {
            object: "customer";
            id: string | null;
            externalId: string | null;
            livemode: boolean;
            players: ({
                id: string;
                username: string | null;
                guest: boolean;
                minecraft: {
                    uuid: string;
                    username: string | null;
                    edition: string | null;
                } | null;
                createdAt: string | null;
            })[];
            scopes: ("forum:write" | "tickets:write" | "votes:claim")[];
        };
        CustomerOrder: {
            object: "order";
            id: string;
            number: string;
            createdAt: string | null;
            paidAt: string | null;
            status: string;
            paymentStatus: string;
            deliveryStatus: string | null;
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
            items: ({
                productId: string | null;
                name: string;
                quantity: number;
                unitAmount: number | null;
                lineTotal: number | null;
            })[];
            livemode: boolean;
        };
        InventoryItem: {
            object: "inventory_item";
            id: string;
            productId: string;
            name: string;
            quantity: number;
            ordersCount: number;
            firstPurchasedAt: string | null;
            lastPurchasedAt: string | null;
        };
        ChestItem: {
            object: "chest_item";
            id: string;
            productId: string | null;
            name: string;
            image: string | null;
            used: boolean;
            orderId: string | null;
            createdAt: string | null;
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
            object: "checkout.session";
            livemode: boolean;
            status: "open" | "processing" | "complete" | "expired" | "canceled";
            paymentStatus: string;
            uiMode: "hosted" | "embedded";
            url: string;
            /** @description Pass to the browser for the status read */
            clientSecret?: string;
            expiresAt: string;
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
            completedAt: string | null;
        };
        CheckoutSessionStatus: {
            id: string;
            object: "checkout.session";
            status: string;
            paymentStatus: string;
            amountTotal: number | null;
            currency: string | null;
            orderId: string | null;
            delivery: {
                status: string | null;
            };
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
            createdAt: string | null;
            updatedAt: string | null;
        };
        ForumTopic: {
            object: "forum_topic";
            id: string;
            slug: string | null;
            categoryId: string;
            title: string;
            content: components["schemas"]["LexicalDocument"] | null;
            author: components["schemas"]["Author"];
            status: "published" | "pending" | "rejected";
            pinned: boolean;
            locked: boolean;
            postsCount: number;
            viewCount: number;
            likeCount: number;
            createdAt: string | null;
            updatedAt: string | null;
        };
        ForumPost: {
            object: "forum_post";
            id: string;
            topicId: string;
            author: components["schemas"]["Author"];
            content: components["schemas"]["LexicalDocument"] | null;
            likeCount: number;
            replies: ({
                id: string;
                author: components["schemas"]["Author"];
                content: components["schemas"]["LexicalDocument"] | null;
                createdAt: string | null;
                updatedAt: string | null;
            })[];
            createdAt: string | null;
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
            object: "ticket_category";
            id: string;
            name: string;
            description: string | null;
            color: string | null;
        };
        TicketMessage: {
            from: "customer" | "staff" | "system";
            authorName: string | null;
            content: components["schemas"]["LexicalDocument"] | null;
            createdAt: string | null;
        };
        Ticket: {
            object: "ticket";
            id: string;
            title: string;
            status: "open" | "answered" | "in_progress" | "closed";
            category: {
                id: string;
                name: string;
            } | null;
            closeReason: string | null;
            messagesCount: number;
            lastMessageAt: string | null;
            /** @description Set on retrieve and writes; null in lists */
            messages: components["schemas"]["TicketMessage"][] | null;
            createdAt: string | null;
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
            object: "vote_site";
            id: string;
            type: string;
            name: string;
        };
        VoteStatus: {
            object: "vote_status";
            playerId: string;
            canVote: boolean;
            nextVoteAt: string | null;
            sites: components["schemas"]["VoteSite"][];
        };
        VoteClaimRequest: {
            /** @description Only when the token covers several players */
            playerId?: string;
        };
        VoteClaim: {
            object: "vote_claim";
            siteId: string;
            playerId: string;
            claimed: true;
            nextVoteAt: string | null;
        };
        Order: {
            id: string;
            object: "order";
            livemode: boolean;
            number: string;
            status: "pending" | "paid" | "failed" | "canceled" | "refunded";
            type: "cart" | "balance";
            amount: number;
            currency: string;
            lineItems: ({
                productId: string | null;
                name: string | null;
                quantity: number;
                unitAmount: number | null;
            })[];
            customer: {
                id: string | null;
                /** @description Only with read_customers */
                name: string | null;
                /** @description Only with read_customers */
                email: string | null;
            };
            delivery: {
                status: string | null;
                deliveredAt: string | null;
                simulated: boolean;
            };
            checkoutSessionId: string | null;
            createdAt: string | null;
            updatedAt: string | null;
        };
        StoreCustomer: {
            id: string;
            object: "customer";
            livemode: boolean;
            username: string | null;
            email: string | null;
            emailVerified: boolean;
            locale: string | null;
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
            object: "webhook_endpoint";
            livemode: boolean;
            url: string;
            events: string[];
            description: string | null;
            enabled: boolean;
            disabledReason: string | null;
            apiVersion: string | null;
            createdAt: string | null;
            updatedAt: string | null;
            /** @description Signing secret; only in the create response */
            secret?: string;
        };
        Deleted: {
            id: string;
            object: string;
            deleted: true;
        };
        Player: {
            id: string;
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
            createdAt: string | null;
        };
        PlayerUpdate: {
            appData: {
                [key: string]: unknown;
            };
        };
        PlayerLinkCreate: {
            provider: "discord";
            externalId: string;
            username?: string;
        };
        PlayerRoleSet: {
            roleId: string;
        };
        Role: {
            id: string;
            object: "role";
            name: string;
            kind: string;
            color: string | null;
            default: boolean;
        };
        Server: {
            id: string;
            object: "server";
            name: string;
            game: string;
            identityType: string;
            crafterConnect: boolean;
            connected: boolean;
            lastSeenAt: string | null;
        };
        CommandCreate: {
            command: string;
            playerName?: string;
            requireOnline?: boolean;
        };
        Command: {
            id: string;
            object: "command";
            livemode: boolean;
            serverId: string;
            command: string;
            playerName: string | null;
            status: "queued" | "sent" | "executed" | "queued_on_server" | "failed";
            failureReason: string | null;
            attempts: number;
            createdAt: string | null;
            sentAt: string | null;
            completedAt: string | null;
        };
        Balance: {
            object: "balance";
            playerId: string;
            amount: number;
            currency: string;
            [key: string]: unknown;
        };
        BalanceChange: {
            amount: number;
            reason: string;
        };
        BalanceTransaction: {
            id: string;
            object: "balance_transaction";
            livemode: boolean;
            playerId: string;
            type: "credit" | "debit";
            amount: number;
            currency: string;
            balanceAfter: number;
            reason: string;
            createdAt: string | null;
        };
        DeliveryRetry: {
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
            object: "order_note";
            orderId: string;
            text: string;
            createdAt: string | null;
        };
        Connector: {
            object: "connector";
            id: string;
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
            object: "connector_action";
            id: string;
            status: string;
            [key: string]: unknown;
        };
        AppData: {
            object: "app_data";
            namespace: string;
            key: string;
            secret: boolean;
            /** @description Secret records: the value is never returned */
            set?: boolean;
            /** @description JSON value (not for secret records) */
            value?: unknown;
            updatedAt: string;
        };
        AppDataPut: {
            /** @description Any JSON value (at most 64 KB serialized) */
            value: unknown;
            secret?: boolean;
        };
        AppDataList: {
            object: "list";
            data: components["schemas"]["AppData"][];
            [key: string]: unknown;
        };
        AppDataDeleted: {
            object: string;
            deleted: boolean;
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
            object: "list";
            data: components["schemas"]["Product"][];
            hasMore: boolean;
            url: string;
        };
        CategoryList: {
            object: "list";
            data: components["schemas"]["Category"][];
            hasMore: boolean;
            url: string;
        };
        OrderList: {
            object: "list";
            data: components["schemas"]["Order"][];
            hasMore: boolean;
            url: string;
        };
        WebhookEndpointList: {
            object: "list";
            data: components["schemas"]["WebhookEndpoint"][];
            hasMore: boolean;
            url: string;
        };
        PlayerList: {
            object: "list";
            data: components["schemas"]["Player"][];
            hasMore: boolean;
            url: string;
        };
        RoleList: {
            object: "list";
            data: components["schemas"]["Role"][];
            hasMore: boolean;
            url: string;
        };
        ServerList: {
            object: "list";
            data: components["schemas"]["Server"][];
            hasMore: boolean;
            url: string;
        };
        ConnectorList: {
            object: "list";
            data: components["schemas"]["Connector"][];
            hasMore: boolean;
            url: string;
        };
    };
}

export interface paths {
    "/v1/health": {
        get: operations["getHealth"];
    };
    "/v1/openapi.json": {
        get: operations["getOpenApi"];
    };
    "/v1/openapi/{file}": {
        get: operations["getOpenApiVersion"];
    };
    "/v1/catalog/store": {
        get: operations["getCatalogStore"];
    };
    "/v1/catalog/products": {
        get: operations["listCatalogProducts"];
    };
    "/v1/catalog/products/{id}": {
        get: operations["getCatalogProduct"];
    };
    "/v1/catalog/categories": {
        get: operations["listCatalogCategories"];
    };
    "/v1/forum/categories": {
        get: operations["listForumCategories"];
    };
    "/v1/forum/categories/{id}": {
        get: operations["getForumCategory"];
    };
    "/v1/forum/categories/{id}/topics": {
        get: operations["listForumTopics"];
    };
    "/v1/forum/topics/{id}": {
        get: operations["getForumTopic"];
    };
    "/v1/forum/topics/{id}/posts": {
        get: operations["listForumPosts"];
    };
    "/v1/customer/forum/topics": {
        post: operations["createForumTopic"];
    };
    "/v1/customer/forum/topics/{id}/posts": {
        post: operations["createForumPost"];
    };
    "/v1/votes/sites": {
        get: operations["listVoteSites"];
    };
    "/v1/customer/votes": {
        get: operations["getVoteStatus"];
    };
    "/v1/customer/votes/{siteId}/claim": {
        post: operations["claimVote"];
    };
    "/v1/customer_sessions": {
        post: operations["createCustomerSession"];
    };
    "/v1/customer_sessions/{id}": {
        delete: operations["revokeCustomerSession"];
    };
    "/v1/customer": {
        get: operations["getCustomer"];
    };
    "/v1/customer/orders": {
        get: operations["listCustomerOrders"];
    };
    "/v1/customer/orders/{id}": {
        get: operations["getCustomerOrder"];
    };
    "/v1/customer/inventory": {
        get: operations["listCustomerInventory"];
    };
    "/v1/customer/chest": {
        get: operations["listCustomerChest"];
    };
    "/v1/customer/ticket_categories": {
        get: operations["listTicketCategories"];
    };
    "/v1/customer/tickets": {
        get: operations["listTickets"];
        post: operations["createTicket"];
    };
    "/v1/customer/tickets/{id}": {
        get: operations["getTicket"];
    };
    "/v1/customer/tickets/{id}/replies": {
        post: operations["replyTicket"];
    };
    "/v1/customer/tickets/{id}/close": {
        post: operations["closeTicket"];
    };
    "/v1/checkout/sessions": {
        post: operations["createCheckoutSession"];
    };
    "/v1/checkout/sessions/{id}": {
        get: operations["getCheckoutSession"];
    };
    "/v1/checkout/sessions/{id}/public": {
        get: operations["getCheckoutSessionStatus"];
    };
    "/v1/checkout/sessions/{id}/cancel": {
        post: operations["cancelCheckoutSession"];
    };
    "/v1/licenses/verify": {
        post: operations["verifyLicense"];
    };
    "/v1/licenses/deactivate": {
        post: operations["deactivateLicense"];
    };
    "/v1/store": {
        get: operations["appGetStore"];
    };
    "/v1/products": {
        get: operations["appListProducts"];
    };
    "/v1/products/{id}": {
        get: operations["appGetProduct"];
    };
    "/v1/categories": {
        get: operations["appListCategories"];
    };
    "/v1/orders": {
        get: operations["appListOrders"];
    };
    "/v1/orders/{id}": {
        get: operations["appGetOrder"];
    };
    "/v1/customers/{id}": {
        get: operations["appGetCustomer"];
    };
    "/v1/webhook_endpoints": {
        get: operations["appListWebhookEndpoints"];
        post: operations["appCreateWebhookEndpoint"];
    };
    "/v1/webhook_endpoints/{id}": {
        delete: operations["appDeleteWebhookEndpoint"];
    };
    "/v1/players": {
        get: operations["appListPlayers"];
    };
    "/v1/players/{id}": {
        get: operations["appGetPlayer"];
        patch: operations["appUpdatePlayer"];
    };
    "/v1/players/{id}/links": {
        post: operations["appLinkPlayer"];
    };
    "/v1/players/{id}/links/{provider}": {
        delete: operations["appUnlinkPlayer"];
    };
    "/v1/roles": {
        get: operations["appListRoles"];
    };
    "/v1/players/{id}/role": {
        put: operations["appSetPlayerRole"];
    };
    "/v1/servers": {
        get: operations["appListServers"];
    };
    "/v1/servers/{serverId}/commands": {
        post: operations["appSendCommand"];
    };
    "/v1/commands/{id}": {
        get: operations["appGetCommand"];
    };
    "/v1/players/{id}/balance": {
        get: operations["appGetBalance"];
    };
    "/v1/players/{id}/balance/credit": {
        post: operations["appCreditBalance"];
    };
    "/v1/players/{id}/balance/debit": {
        post: operations["appDebitBalance"];
    };
    "/v1/orders/{id}/delivery/retry": {
        post: operations["appRetryDelivery"];
    };
    "/v1/orders/{id}/notes": {
        post: operations["appAddOrderNote"];
    };
    "/v1/connectors": {
        get: operations["appListConnectors"];
    };
    "/v1/servers/{serverId}/connector_actions": {
        post: operations["appRunConnectorAction"];
    };
    "/v1/connector_actions/{id}": {
        get: operations["appGetConnectorAction"];
    };
    "/v1/app_data": {
        get: operations["appListData"];
    };
    "/v1/app_data/{namespace}/{key}": {
        get: operations["appGetData"];
        put: operations["appPutData"];
        delete: operations["appDeleteData"];
    };
}

export interface operations {
    getHealth: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Health"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getOpenApi: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": {
                [key: string]: unknown;
            } } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getOpenApiVersion: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                file: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": {
                [key: string]: unknown;
            } } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getCatalogStore: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Store"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    listCatalogProducts: {
        parameters: {
            query?: {
                limit?: number;
                cursor?: string;
                sort?: string;
                category?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ProductPage"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getCatalogProduct: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Product"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    listCatalogCategories: {
        parameters: {
            query?: {
                limit?: number;
                cursor?: string;
                sort?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["CategoryPage"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    listForumCategories: {
        parameters: {
            query?: {
                limit?: number;
                cursor?: string;
                sort?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ForumCategoryPage"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getForumCategory: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ForumCategory"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    listForumTopics: {
        parameters: {
            query?: {
                limit?: number;
                cursor?: string;
                sort?: string;
                q?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ForumTopicPage"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getForumTopic: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ForumTopic"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    listForumPosts: {
        parameters: {
            query?: {
                limit?: number;
                cursor?: string;
                sort?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ForumPostPage"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    createForumTopic: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["ForumTopicCreate"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ForumTopic"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    createForumPost: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["ForumPostCreate"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ForumPost"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            409: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    listVoteSites: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["VoteSitePage"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getVoteStatus: {
        parameters: {
            query?: {
                playerId?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["VoteStatus"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    claimVote: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                siteId: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["VoteClaimRequest"] } };
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["VoteClaim"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    createCustomerSession: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["CustomerSessionCreate"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["CustomerSession"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    revokeCustomerSession: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["CustomerSessionRevoked"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getCustomer: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Customer"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    listCustomerOrders: {
        parameters: {
            query?: {
                limit?: number;
                cursor?: string;
                sort?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["CustomerOrderPage"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getCustomerOrder: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["CustomerOrder"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    listCustomerInventory: {
        parameters: {
            query?: {
                limit?: number;
                cursor?: string;
                sort?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["InventoryItemPage"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    listCustomerChest: {
        parameters: {
            query?: {
                limit?: number;
                cursor?: string;
                sort?: string;
                used?: "true" | "false";
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ChestItemPage"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    listTicketCategories: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["TicketCategoryPage"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    listTickets: {
        parameters: {
            query?: {
                limit?: number;
                cursor?: string;
                sort?: string;
                status?: "open" | "answered" | "in_progress" | "closed";
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["TicketPage"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    createTicket: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["TicketCreate"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Ticket"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getTicket: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Ticket"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    replyTicket: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["TicketReply"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Ticket"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            409: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    closeTicket: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["TicketClose"] } };
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Ticket"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            409: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    createCheckoutSession: {
        parameters: {
            query?: never;
            header: {
                "Crafter-Version"?: "2026-12";
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["CheckoutSessionCreate"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["CheckoutSession"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            409: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getCheckoutSession: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["CheckoutSession"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    getCheckoutSessionStatus: {
        parameters: {
            query?: never;
            header: {
                "Crafter-Version"?: "2026-12";
                "X-Client-Secret": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["CheckoutSessionStatus"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    cancelCheckoutSession: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["CheckoutSession"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            409: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    verifyLicense: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["LicenseVerifyRequest"] } };
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["LicenseVerifyResult"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    deactivateLicense: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["LicenseDeactivateRequest"] } };
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["LicenseDeactivateResult"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appGetStore: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Store"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appListProducts: {
        parameters: {
            query?: {
                limit?: string;
                starting_after?: string;
                category?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ProductList"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appGetProduct: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Product"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appListCategories: {
        parameters: {
            query?: {
                limit?: string;
                starting_after?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["CategoryList"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appListOrders: {
        parameters: {
            query?: {
                limit?: string;
                starting_after?: string;
                livemode?: "true" | "false";
                status?: "pending" | "paid" | "failed" | "canceled" | "refunded";
                customer?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["OrderList"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appGetOrder: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Order"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appGetCustomer: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["StoreCustomer"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appListWebhookEndpoints: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["WebhookEndpointList"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appCreateWebhookEndpoint: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["WebhookEndpointCreate"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["WebhookEndpoint"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appDeleteWebhookEndpoint: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Deleted"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appListPlayers: {
        parameters: {
            query?: {
                limit?: string;
                starting_after?: string;
                username?: string;
            };
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["PlayerList"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appGetPlayer: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Player"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appUpdatePlayer: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["PlayerUpdate"] } };
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Player"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appLinkPlayer: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["PlayerLinkCreate"] } };
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Player"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            409: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appUnlinkPlayer: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
                provider: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Player"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appListRoles: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["RoleList"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appSetPlayerRole: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["PlayerRoleSet"] } };
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": {
                object?: "player_role";
                [key: string]: unknown;
            } } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appListServers: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ServerList"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appSendCommand: {
        parameters: {
            query?: never;
            header: {
                "Crafter-Version"?: "2026-12";
                "Idempotency-Key": string;
            };
            path: {
                serverId: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["CommandCreate"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Command"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appGetCommand: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Command"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appGetBalance: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Balance"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appCreditBalance: {
        parameters: {
            query?: never;
            header: {
                "Crafter-Version"?: "2026-12";
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["BalanceChange"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["BalanceTransaction"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appDebitBalance: {
        parameters: {
            query?: never;
            header: {
                "Crafter-Version"?: "2026-12";
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["BalanceChange"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["BalanceTransaction"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            409: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appRetryDelivery: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["DeliveryRetry"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            409: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appAddOrderNote: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["OrderNoteCreate"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["OrderNote"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appListConnectors: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ConnectorList"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appRunConnectorAction: {
        parameters: {
            query?: never;
            header: {
                "Crafter-Version"?: "2026-12";
                "Idempotency-Key": string;
            };
            path: {
                serverId: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["ConnectorActionCreate"] } };
        responses: {
            201: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ConnectorAction"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appGetConnectorAction: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["ConnectorAction"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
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
                "Crafter-Version"?: "2026-12";
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["AppDataList"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appGetData: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                namespace: string;
                key: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["AppData"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appPutData: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                namespace: string;
                key: string;
            };
            cookie?: never;
        };
        requestBody: { content: { "application/json": components["schemas"]["AppDataPut"] } };
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["AppData"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
    appDeleteData: {
        parameters: {
            query?: never;
            header?: {
                "Crafter-Version"?: "2026-12";
            };
            path: {
                namespace: string;
                key: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["AppDataDeleted"] } };
            400: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            401: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            403: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            404: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
            429: { headers: { [name: string]: unknown }; content: { "application/json": components["schemas"]["Error"] } };
        };
    };
}
