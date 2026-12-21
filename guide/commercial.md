# Commercial platforms

[Back to the comparison](../README.md#comparison)

Review 2026-12-21 · GitHub Dec 21, 2026 UTC

Adobe Commerce, BigCommerce, commercetools, Salesforce Commerce Cloud, SCAYLE and Shopify have separate product lines and plans. Salesforce links span B2B, B2C and Order Management. Adobe marketplace entries can cover several editions. Verify entitlements for the exact offer.

**—** means evidence is missing or the question does not apply. It never means no. **File** links to relevant source or implementation material. **Docs** links to vendor documentation. Neither guarantees inclusion in a particular plan. **Core**, **Add-on**, **Paid** and **Lab** follow the [scorecard definitions](../README.md#method). † marks a preview and ‡ a limitation.

This is a partial reference. 219 of 1,032 fields have evidence. Public repository metrics are generally inapplicable.

[Agentic commerce](#agents) · [Core commerce](#core) · [Complex commerce](#complex) · [B2B purchasing](#b2b) · [Extensibility](#extensions) · [Enterprise readiness](#enterprise) · [Ecosystem and adoption](#ecosystem) · [Integrations](#integrations) · [Engineering and maintenance](#engineering) · [Company and market position](#company) · [Internationalization](#international)

<a id="agents"></a>

## Agentic commerce

Can an agent discover a product, submit a cart and read the resulting order? Verify who can authorize payment and revoke access.

Read UCP rows together with the [implementation notes](../README.md#agentic). A cart handoff, a signed mandate and a completed payment are separate outcomes.

| Criterion | Adobe Commerce | BigCommerce | commercetools |
| --- | --- | --- | --- |
| Merchant MCP server | — | [Docs](https://docs.bigcommerce.com/developer/api-reference/mcp/store-management) | [Commerce MCP](https://docs.commercetools.com/dev-tooling/mcp/commerce-mcp) |
| Storefront MCP | — | — | [Docs](https://docs.commercetools.com/dev-tooling/mcp/shopper-mcp) |
| Coding agent guidance | — | — | — |
| Product feeds | — | — | — |
| UCP | — | — | [Cart](https://docs.commercetools.com/agentic-commerce/ai-hub/google/ucp-cart) |
| ACP | — | — | — |
| WebMCP | — | [Docs](https://docs.bigcommerce.com/developer/api-reference/mcp/webmcp) | — |
| MCP Apps | — | — | — |
| Agent checkout | — | — | — |
| Shopping assistant | — | — | — |
| UCP discovery profile | — | — | — |
| UCP catalog | — | — | — |
| UCP cart | — | — | [Docs](https://docs.commercetools.com/agentic-commerce/ai-hub/google/ucp-cart) |
| UCP checkout sessions | — | — | — |
| UCP order lookup or events | — | — | — |
| AP2 payment mandates | — | — | — |
| Merchant AI assistant | — | — | — |
| Agent activity log | — | — | — |
| Agent consent | — | — | — |
| Agent tool permissions | — | — | — |
| Machine-readable developer guide | — | [llms.txt](https://developer.bigcommerce.com/llms.txt) | [llms.txt](https://docs.commercetools.com/llms.txt) |
| MCP authentication | — | — | — |

| Criterion | Salesforce Commerce Cloud | SCAYLE | Shopify |
| --- | --- | --- | --- |
| Merchant MCP server | — | — | — |
| Storefront MCP | [Docs](https://developer.salesforce.com/docs/commerce/sfra/guide/agentic-mcp-shopper-tools-quick-start.html) | — | — |
| Coding agent guidance | — | — | — |
| Product feeds | — | — | — |
| UCP | [Docs](https://developer.salesforce.com/docs/commerce/commerce-vibes/guide/ucp-index.html) | — | [Docs](https://shopify.dev/docs/agents/ucp) |
| ACP | — | — | — |
| WebMCP | — | — | — |
| MCP Apps | — | — | — |
| Agent checkout | — | — | — |
| Shopping assistant | — | — | — |
| UCP discovery profile | — | — | — |
| UCP catalog | — | — | — |
| UCP cart | — | — | [Docs](https://shopify.dev/docs/agents/carts-and-checkout) |
| UCP checkout sessions | — | — | [Docs](https://shopify.dev/docs/agents/carts-and-checkout) |
| UCP order lookup or events | [Docs](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/ucp-order-post-processing-events.html) | — | — |
| AP2 payment mandates | — | — | — |
| Merchant AI assistant | — | — | [Sidekick](https://www.shopify.com/sidekick) |
| Agent activity log | — | — | — |
| Agent consent | — | — | — |
| Agent tool permissions | — | — | — |
| Machine-readable developer guide | — | [llms.txt](https://scayle.dev/llms.txt) | [llms.txt](https://shopify.dev/llms.txt) |
| MCP authentication | — | — | — |

<a id="core"></a>

## Core commerce

Trace a discounted order from cart to shipment, refund and return. Check which steps require external services.

| Criterion | Adobe Commerce | BigCommerce | commercetools |
| --- | --- | --- | --- |
| Product variants | — | [Docs](https://docs.bigcommerce.com/developer/api-reference/rest/admin/catalog/product-variants) | [Docs](https://docs.commercetools.com/commerce/variants-overview) |
| Promotions | [Docs](https://experienceleague.adobe.com/en/docs/commerce-admin/marketing/promotions/cart-rules/price-rules-cart) | [Docs](https://www.bigcommerce.com/product/promos-and-coupons/) | [Docs](https://docs.commercetools.com/learning-price-and-discount-your-products/discount-codes/discount-codes-and-cart-predicates) |
| Stock tracking | [Docs](https://experienceleague.adobe.com/de/docs/commerce-admin/config/catalog/inventory) | [Docs](https://docs.bigcommerce.com/developer/api-reference/rest/admin/management/inventory) | [Docs](https://docs.commercetools.com/merchant-center/inventory) |
| Product categories | — | — | — |
| Shopping cart | — | — | [Docs](https://docs.commercetools.com/commerce/carts-orders-overview) |
| Checkout | — | — | — |
| Customer accounts | — | — | — |
| Tax calculation | — | — | — |
| Shipping methods | — | [Docs](https://support.bigcommerce.com/s/article/Shipping-Methods?language=en_US) | [Docs](https://docs.commercetools.com/commerce/shipping-delivery-overview) |
| Payment methods | — | — | — |
| Orders | [Docs](https://experienceleague.adobe.com/de/docs/commerce-admin/inventory/basics/order-status) | — | [Docs](https://docs.commercetools.com/learning-implement-checkout/custom-checkout/order-creation) |
| Shipments | [Docs](https://experienceleague.adobe.com/de/docs/commerce-admin/inventory/orders/shipments) | — | — |
| Returns | — | — | — |
| Refunds | — | [Docs](https://support.bigcommerce.com/s/article/Processing-Refunds?language=en_US) | — |
| Coupon codes | — | — | [Docs](https://docs.commercetools.com/learning-price-and-discount-your-products/discount-codes/discount-codes-and-cart-predicates) |

| Criterion | Salesforce Commerce Cloud | SCAYLE | Shopify |
| --- | --- | --- | --- |
| Product variants | — | [Docs](https://scayle.dev/api-guides/storefront-api/resources/variants/list-variants) | [Docs](https://help.shopify.com/en/manual/products/variants) |
| Promotions | [Docs](https://help.salesforce.com/s/articleView?id=sf.comm_promotions_get_to_know.htm&language=en_US&type=5) | [Docs](https://scayle.dev/documentation/advanced/pricing-and-promotions/promotions/setting-up-promotions-per-type/automatic-discounts) | [Docs](https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts) |
| Stock tracking | — | [Docs](https://scayle.dev/documentation/the-basics/products/products-in-scayle-panel/inventory) | [Docs](https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states) |
| Product categories | — | — | — |
| Shopping cart | [Docs](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-headless-cart.html) | [Docs](https://scayle.dev/documentation/the-basics/basket-and-wishlist/basket) | — |
| Checkout | — | — | — |
| Customer accounts | — | — | — |
| Tax calculation | — | — | — |
| Shipping methods | — | — | — |
| Payment methods | — | — | — |
| Orders | — | [Docs](https://scayle.dev/add-on-guide/scayle-extensions/customer-service-add-on/orders) | [Docs](https://help.shopify.com/en/manual/fulfillment/managing-orders) |
| Shipments | — | [Docs](https://scayle.dev/documentation/advanced/logistic-and-fulfilment/shipments-and-returns) | [Docs](https://help.shopify.com/en/manual/fulfillment) |
| Returns | [Docs](https://help.salesforce.com/s/articleView?id=commerce.om_return_order_types.htm&language=en_US&type=5) | [Docs](https://scayle.dev/documentation/advanced/logistic-and-fulfilment/shipments-and-returns) | [Docs](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns) |
| Refunds | — | — | [Docs](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders) |
| Coupon codes | — | — | [B2B](https://help.shopify.com/en/manual/b2b/catalogs) |

<a id="complex"></a>

## Complex commerce

Try a distributor with two brands, three markets and shared inventory. Check how a contract price, split shipment and return propagate to the ERP.

A manufacturer field documents brand data. Running independent branded storefronts also requires separate catalogs, pricing and access controls.

| Criterion | Adobe Commerce | BigCommerce | commercetools |
| --- | --- | --- | --- |
| Multiple channels | — | — | — |
| Multiple stock locations | — | [Docs](https://docs.bigcommerce.com/developer/docs/admin/catalog-and-inventory/inventory-locations) | — |
| Multi-store configuration | [Docs](https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/multi-sites/ms-overview) | [Docs](https://support.bigcommerce.com/s/article/Multi-Storefront?language=en_US) | — |
| Brand management | [Shared](https://commercemarketplace.adobe.com/fme-shop-by-brand.html) | — | — |
| Multiple legal entities | — | — | — |
| Hybrid B2B and B2C | — | — | — |
| Price lists | — | — | — |
| Quantity pricing | [Shared](https://commercemarketplace.adobe.com/magecomp-magento-2-tier-pricing.html) | — | — |
| Business rules | — | — | — |
| Workflow orchestration | — | — | — |
| Product bundles | [Docs](https://experienceleague.adobe.com/de/docs/commerce-admin/catalog/products/types/product-create-bundle) | — | — |
| Configurable products | [Docs](https://experienceleague.adobe.com/de/docs/commerce-admin/catalog/products/types/product-create-configurable) | — | — |
| Inventory reservations | — | — | — |
| Split shipments | — | — | — |
| Subscriptions | [Shared](https://commercemarketplace.adobe.com/paradoxlabs-subscriptions.html) | — | — |
| Digital delivery | — | — | — |
| Point of sale | — | — | — |
| Multi-vendor marketplace | — | — | — |

| Criterion | Salesforce Commerce Cloud | SCAYLE | Shopify |
| --- | --- | --- | --- |
| Multiple channels | — | — | — |
| Multiple stock locations | — | [Docs](https://scayle.dev/documentation/welcome-to-scayle/onboarding-guide/onboarding-backend/configure-your-warehouses) | [Docs](https://help.shopify.com/en/manual/inventory-and-locations/setup/multi-managed-inventory) |
| Multi-store configuration | — | — | — |
| Brand management | — | — | — |
| Multiple legal entities | — | [Docs](https://scayle.dev/documentation/welcome-to-scayle/onboarding-guide/setup/single-vs.-multi-company-setup) | — |
| Hybrid B2B and B2C | — | — | [Blended store](https://help.shopify.com/en/manual/b2b/getting-started/store-type) |
| Price lists | [Price books](https://help.salesforce.com/s/articleView?id=commerce.comm_priority_pricing.htm&language=en_US&type=5) | — | [Catalogs](https://help.shopify.com/en/manual/b2b/catalogs) |
| Quantity pricing | — | — | [Price breaks](https://help.shopify.com/en/manual/b2b/catalogs) |
| Business rules | — | — | — |
| Workflow orchestration | — | — | — |
| Product bundles | — | [Docs](https://scayle.dev/documentation/the-basics/products/products-in-scayle-panel/add-products-bundles) | [Listing](https://apps.shopify.com/product-bundles) |
| Configurable products | — | — | — |
| Inventory reservations | — | — | — |
| Split shipments | — | — | — |
| Subscriptions | — | — | [POS](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/payment-management/subscriptions) |
| Digital delivery | — | — | — |
| Point of sale | — | — | [POS](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/payment-management/subscriptions) |
| Multi-vendor marketplace | — | — | [Listing](https://apps.shopify.com/multi-vendor-marketplace) |

<a id="b2b"></a>

## B2B purchasing

Have a branch buyer request a quote and submit a purchase order above their spending limit. Test the approver’s permissions.

Check the license for each feature. In particular, Adobe Commerce B2B requires a separate entitlement from Magento Open Source.

| Criterion | Adobe Commerce | BigCommerce | commercetools |
| --- | --- | --- | --- |
| Company accounts | [Docs](https://experienceleague.adobe.com/en/docs/commerce-learn/tutorials/b2b/company-accounts) | [Docs](https://docs.bigcommerce.com/developer/learn/courses/b2b-core/company/company-entities) | [Docs](https://docs.commercetools.com/commerce/business-units-and-associates-overview) |
| Negotiated quotes | [Docs](https://experienceleague.adobe.com/de/docs/commerce-admin/b2b/quotes/quotes) | [B2B](https://docs.bigcommerce.com/developer/learn/courses/b2b-core/purchasing/purchasing-entities) | [Docs](https://docs.commercetools.com/learning-model-b2b-commerce/implement-b2b-purchase-flows/quotes-price-locking-and-renegotiation) |
| Order approvals | [Docs](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/purchase-orders/account-dashboard-approval-rules) | — | [Rules](https://docs.commercetools.com/learning-model-b2b-commerce/configure-approval-workflows/approval-rules-predicates-and-requesters) |
| Buyer-specific pricing | — | — | — |
| Company hierarchy | — | — | [Docs](https://docs.commercetools.com/commerce/business-units-and-associates-overview) |
| Buyer roles | [Docs](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/companies/users/account-company-roles-permissions) | [Docs](https://docs.bigcommerce.com/developer/learn/courses/b2b-core/users/user-types) | [Docs](https://docs.commercetools.com/learning-model-b2b-commerce/configure-associate-access/associate-roles-and-permissions) |
| Purchase orders | — | — | — |
| Spend limits | — | — | — |
| Payment terms | — | — | — |
| Credit limits | [B2B](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/companies/credit-company) | — | — |
| Customer groups | — | — | — |
| Restricted catalogs | — | — | — |
| Reorder | — | — | — |
| Shopping lists | [Shared](https://commercemarketplace.adobe.com/webkul-shopping-list.html) | [B2B](https://docs.bigcommerce.com/developer/learn/courses/b2b-graphql/quotes-lists/shopping-lists) | [Docs](https://docs.commercetools.com/commerce/business-units-and-associates-overview) |
| Quick order by SKU | [Shared](https://commercemarketplace.adobe.com/meetanshi-magento-2-order-by-sku.html) | — | — |

| Criterion | Salesforce Commerce Cloud | SCAYLE | Shopify |
| --- | --- | --- | --- |
| Company accounts | [Docs](https://trailhead.salesforce.com/ko/content/learn/modules/b2b2c-commerce-basics/b2b2c-data-model) | — | [Docs](https://help.shopify.com/en/manual/b2b/getting-started/features) |
| Negotiated quotes | — | — | — |
| Order approvals | — | — | — |
| Buyer-specific pricing | — | — | [Catalogs](https://help.shopify.com/en/manual/b2b/catalogs) |
| Company hierarchy | — | — | — |
| Buyer roles | — | — | — |
| Purchase orders | — | — | — |
| Spend limits | — | — | — |
| Payment terms | — | — | [B2B](https://help.shopify.com/en/manual/b2b/checkout-and-orders/payment-terms) |
| Credit limits | — | — | [Listing](https://apps.shopify.com/extend-b2b-credit-limits) |
| Customer groups | [Buyer groups](https://help.salesforce.com/s/articleView?id=commerce.comm_priority_pricing.htm&language=en_US&type=5) | [Docs](https://scayle.dev/documentation/the-basics/customer/manage-customers-via-api/customer-groups) | — |
| Restricted catalogs | [Entitlements](https://help.salesforce.com/s/articleView?id=commerce.comm_buyergroup_entitlements_pricebooks.htm&language=en_US&type=5) | — | [Catalogs](https://help.shopify.com/en/manual/b2b/catalogs) |
| Reorder | — | — | — |
| Shopping lists | — | — | — |
| Quick order by SKU | — | — | [Listing](https://apps.shopify.com/quick-order-by-sku) |

<a id="extensions"></a>

## Extensibility

Add a customer field and a checkout validation, then upgrade. Establish who maintains each customization.

| Criterion | Adobe Commerce | BigCommerce | commercetools |
| --- | --- | --- | --- |
| Extension model | — | — | [Docs](https://docs.commercetools.com/frontend-development/extensions) |
| API style | [Docs](https://experienceleague.adobe.com/en/docs/commerce/information-center/explore-platforms-and-services/commerce-apis) | [Docs](https://docs.bigcommerce.com/developer/docs/admin/checkout-and-cart/custom-checkouts/graphql-storefront) | [Docs](https://docs.commercetools.com/api/graphql) |
| Outbound webhooks | — | [Docs](https://docs.bigcommerce.com/developer/api-reference/rest/integrations/webhooks) | — |
| Custom fields | — | — | [Docs](https://docs.commercetools.com/api/projects/custom-fields) |
| Custom entities | — | — | — |
| Plugin lifecycle | — | — | — |
| App manifests | — | — | — |
| Event subscribers | — | — | — |
| GraphQL schema | [Docs](https://experienceleague.adobe.com/en/docs/commerce-learn/tutorials/extensibility/graphql-rest/intro-graphql) | [Docs](https://docs.bigcommerce.com/developer/docs/admin/checkout-and-cart/custom-checkouts/graphql-storefront) | [Docs](https://docs.commercetools.com/api/graphql) |
| REST endpoints | — | — | — |
| SDK | — | — | — |
| Checkout customization | [Docs](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/checkout) | — | [Docs](https://docs.commercetools.com/checkout/customizing-checkout) |
| Theme customization | — | [Docs](https://docs.bigcommerce.com/developer/docs/storefront/headless/theme-files) | — |
| CLI tooling | — | — | — |

| Criterion | Salesforce Commerce Cloud | SCAYLE | Shopify |
| --- | --- | --- | --- |
| Extension model | — | — | [Docs](https://help.shopify.com/en/manual/apps/extensions-and-functions) |
| API style | [Docs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/custom-apis.html) | [Docs](https://scayle.dev/documentation/welcome-to-scayle/readme/apis/) | [Docs](https://www.shopify.com/sg/enterprise/blog/ecommerce-api) |
| Outbound webhooks | — | [Docs](https://scayle.dev/documentation/architecture/webhooks) | — |
| Custom fields | — | — | — |
| Custom entities | — | — | — |
| Plugin lifecycle | — | — | — |
| App manifests | — | — | — |
| Event subscribers | — | — | — |
| GraphQL schema | — | — | [Docs](https://www.shopify.com/ie/enterprise/blog/graphql-vs-rest) |
| REST endpoints | — | — | — |
| SDK | — | — | — |
| Checkout customization | [Docs](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-customizing-checkout.html) | [Docs](https://scayle.dev/documentation/storefront/checkout/look-and-feel/customize-checkout-in-scayle-panel) | [Docs](https://help.shopify.com/en/manual/checkout-settings/checkout-customization) |
| Theme customization | — | — | — |
| CLI tooling | — | — | — |

<a id="enterprise"></a>

## Enterprise readiness

Request the edition, contract and operating procedures for a recovery exercise, an access review and a high-volume import.

| Criterion | Adobe Commerce | BigCommerce | commercetools |
| --- | --- | --- | --- |
| Self-hosting instructions | — | — | — |
| Managed cloud | — | — | — |
| PaaS | — | — | — |
| Published SLA | — | — | [SLA](https://docs.commercetools.com/offering/sla) |
| Security reporting | — | — | — |
| Long-term support | — | — | — |
| Single sign-on | [Shared](https://commercemarketplace.adobe.com/webkul-single-sign-on.html) | — | — |
| Roles and permissions | — | — | — |
| Audit log | — | — | — |
| Data export | — | — | — |
| Bulk import | — | — | — |
| Rate limiting | — | — | — |
| Health checks | — | — | — |
| Database migrations | — | — | — |
| Search reindexing | — | — | — |

| Criterion | Salesforce Commerce Cloud | SCAYLE | Shopify |
| --- | --- | --- | --- |
| Self-hosting instructions | — | — | — |
| Managed cloud | — | — | — |
| PaaS | — | — | — |
| Published SLA | — | — | — |
| Security reporting | — | — | — |
| Long-term support | — | — | — |
| Single sign-on | — | — | — |
| Roles and permissions | — | [Roles](https://scayle.dev/documentation/the-basics/scayle-panel/settings/user-and-roles) | [Docs](https://help.shopify.com/en/manual/your-account/users/roles) |
| Audit log | — | [Logs](https://scayle.dev/documentation/the-basics/scayle-panel/settings/general/audit-logs) | [Listing](https://apps.shopify.com/audit-log) |
| Data export | — | — | — |
| Bulk import | — | — | — |
| Rate limiting | — | [Limits](https://scayle.dev/api-guides/storefront-api/getting-started/rate-limits) | — |
| Health checks | — | — | — |
| Database migrations | — | — | — |
| Search reindexing | — | — | — |

<a id="ecosystem"></a>

## Ecosystem and adoption

Check the local implementation market and the upgrade path for required extensions. Confirm each publisher’s release history separately.

| Criterion | Adobe Commerce | BigCommerce | commercetools |
| --- | --- | --- | --- |
| Previous 90d participants | — | — | — |
| Active participants and change | — | — | — |
| Community channel | — | — | — |
| Extensions & apps | [Catalog](https://commercemarketplace.adobe.com/) | [Catalog](https://www.bigcommerce.com/apps/) | [Partners](https://commercetools.com/partners) |
| Agency finder | — | — | — |
| Example partner | — | — | — |
| Catalog scope | [4,537 shared .html URLs](https://commercemarketplace.adobe.com/sitemap.xml) | [1,200+ apps](https://www.bigcommerce.com/apps/) | — |
| Version compatibility | — | — | — |
| Publisher directory | — | — | — |
| Partner footprint | — | [2,800+ agency and tech · FAQ](https://www.bigcommerce.com/company/careers/how-we-hire/faqs/) | [108 service and 198 technology URLs](https://commercetools.com/sitemap.xml) |
| Live stores · Store Leads | — | [35,081 · Dec 11 2026](https://storeleads.app/reports/bigcommerce) | — |
| Live sites · BuiltWith | — | [36,114](https://trends.builtwith.com/shop/BigCommerce) | [2,430](https://trends.builtwith.com/shop/commercetools) |
| Gross merchandise volume | — | [US$31.7bn · 2025 group](https://investors.commerce.com/static-files/f3d2f5b1-d54d-46cf-9d8a-471585195b54#page=27) | [US$120bn+ annualized](https://commercetools.com/blog/top-commercetools-customer-stories) |

| Criterion | Salesforce Commerce Cloud | SCAYLE | Shopify |
| --- | --- | --- | --- |
| Previous 90d participants | — | — | — |
| Active participants and change | — | — | — |
| Community channel | — | — | — |
| Extensions & apps | — | [Partners](https://www.scayle.com/partner/) | [Catalog](https://apps.shopify.com/) |
| Agency finder | — | — | — |
| Example partner | — | — | — |
| Catalog scope | — | — | [28,500 English app URLs](https://apps.shopify.com/sitemap_apps_en.xml) |
| Version compatibility | — | — | — |
| Publisher directory | — | — | — |
| Partner footprint | — | [57 partner URLs excluding /de/](https://www.scayle.com/partner-sitemap.xml) | — |
| Live stores · Store Leads | [5,306 · Dec 11 2026 · Demandware](https://storeleads.app/reports/demandware) | [133 · Aug 7 2026](https://storeleads.app/reports/scayle) | [3,480,494 · Dec 18 2026](https://storeleads.app/reports/shopify) |
| Live sites · BuiltWith | [6,192](https://trends.builtwith.com/shop/Salesforce-Commerce-Cloud) | [409](https://trends.builtwith.com/shop/SCAYLE) | [7,291,259](https://trends.builtwith.com/shop/Shopify) |
| Gross merchandise volume | — | — | [US$378.4bn · 2025](https://www.shopify.com/blog/gross-merchandise-value) |

[Shopware’s network page](https://www.shopware.com/en/break-barriers-with-the-shopware-ecosystem/) reports 1,200+ partner agencies worldwide. Its [2025 review](https://www.shopware.com/en/news/recap-2025/) reports 1,600 agency and technology partners combined. The [agency finder](https://www.shopware.com/en/partner/agencies/) returned 234 public listings on 21 Dec 2026. These are overlapping populations.

See the [community table](../README.md#community) for reported membership, recent participation and growth. Participation counts unique issue and pull request authors in consecutive 90-day windows.

See [gross merchandise volume](../README.md#gmv) for source scope, reporting periods and exclusions.

### How to reproduce the counts

- Shopware 6 uses the Extensions result total, the separate version filter and the manufacturer filter options. Sylius uses Plugin and version facets. Version tags describe declared compatibility.
- For WooCommerce, combine the [first](https://woocommerce.com/product-sitemap.xml) and [second](https://woocommerce.com/product-sitemap2.xml) product maps. Keep distinct paths starting with /products/ to exclude localized copies. Count vendor URLs separately.
- Bagisto excludes the extension index. Count its partner website links across all types, including repeated links. Medusa and Saleor use distinct first-level integration or app paths. Medusa expert cards exclude the filter. Veyndo counts bundled extensions/apps/*/manifest.json files, including examples.
- Adobe counts distinct .html paths, including non-product pages. Shopify counts English app URLs. commercetools separates service and technology paths. SCAYLE uses /partner/ paths. These counts describe the catalogs and can include inactive entries.
- Store Leads estimates live stores on the date shown. BuiltWith reports live technology detections retrieved for this review. A storefront may hide its backend, one merchant can operate multiple sites and edition detection can overlap. Never add the two columns.

### Extension maintenance

A release in the previous 90 days is a useful check for an individual dependency. The catalogs do not expose a common release history for every listing. No catalog-wide active total is inferred.

| Sample dependency | Release | Published |
| --- | --- | --- |
| Shopware PayPal | [10.10.1](https://github.com/shopware/SwagPayPal/releases/tag/10.10.1) | 2026-12-15 |
| Sylius PayPal | [3.0.0](https://github.com/Sylius/PayPalPlugin/releases/tag/v3.0.0) | 2026-12-15 |
| WooCommerce Stripe | [11.3.0](https://github.com/woocommerce/woocommerce-gateway-stripe/releases/tag/11.3.0) | 2026-12-08 |

<a id="integrations"></a>

## Integrations

Confirm version, publisher, fees and data direction. For an ERP, demonstrate retrying a failed order without creating a duplicate.

**Listing** identifies a catalog entry. **Shared** marks Adobe’s joint marketplace, where edition compatibility needs checking. **Partner** identifies a business relationship only. **Recipe** is a guide to building a solution. Check the linked publisher, supported version, read and write operations, credentials and fees. A product feed alone cannot demonstrate order sync.

| Criterion | Adobe Commerce | BigCommerce | commercetools |
| --- | --- | --- | --- |
| Stripe | [Shared](https://commercemarketplace.adobe.com/stripe-stripe-payments.html) | — | [Partner](https://commercetools.com/technology-partners/stripe) |
| PayPal | [Shared](https://commercemarketplace.adobe.com/paypal-module-ppcp.html) | — | [Partner](https://commercetools.com/technology-partners/paypal) |
| SAP | [Shared](https://commercemarketplace.adobe.com/netable-module-sap.html) | — | — |
| Microsoft Dynamics | [Shared](https://commercemarketplace.adobe.com/ae-18th-digitech-pvt-ltd-connector-for-ms-dynamics-365-bc.html) | — | — |
| Odoo | [Shared](https://commercemarketplace.adobe.com/meetanshi-magento-2-odoo-connector.html) | — | — |
| NetSuite | [Shared](https://commercemarketplace.adobe.com/commercient-netsuite.html) | — | — |
| Xentral | — | — | — |
| weclapp | — | — | — |
| Akeneo | [Shared](https://commercemarketplace.adobe.com/opencartcity-akeneo.html) | — | [Partner](https://commercetools.com/technology-partners/akeneo) |
| Pimcore | — | — | [Partner](https://commercetools.com/technology-partners/pimcore-connector-by-hamari-agency) |
| Contentserv | — | — | [Partner](https://commercetools.com/technology-partners/contentserv-gmbh) |
| inriver | — | — | [Partner](https://commercetools.com/technology-partners/inriver) |
| Salsify | — | — | — |
| Adyen | [Shared](https://commercemarketplace.adobe.com/adyen-module-payment.html) | — | [Partner](https://commercetools.com/technology-partners/adyen) |
| Mollie | [Shared](https://commercemarketplace.adobe.com/mollie-magento2.html) | — | [Partner](https://commercetools.com/technology-partners/mollie) |
| Klarna | [Shared](https://commercemarketplace.adobe.com/klarna-m2-klarna.html) | — | — |
| Apple Pay | [Adyen](https://docs.adyen.com/plugins/adobe-commerce/supported-payment-methods/) | — | — |
| Klaviyo | [Shared](https://commercemarketplace.adobe.com/klaviyo-magento2-extension.html) | — | [Partner](https://commercetools.com/technology-partners/klaviyo) |
| HubSpot | [Shared](https://commercemarketplace.adobe.com/eyemagine-hubspot.html) | — | — |
| Mailchimp | [Shared](https://commercemarketplace.adobe.com/mailchimp-mc-magento2.html) | — | [Partner](https://commercetools.com/technology-partners/mailchimp-by-nulogic) |
| Salesforce | [Shared](https://commercemarketplace.adobe.com/opencartcity-salesforce.html) | — | — |
| Google Shopping | [Shared](https://commercemarketplace.adobe.com/webkul-google-shopping-feed.html) | — | — |
| DHL | [Shared](https://commercemarketplace.adobe.com/dhl-shipping-m2.html) | — | [Partner](https://commercetools.com/technology-partners/dhl-commercetools-connector) |
| UPS | [Shared](https://commercemarketplace.adobe.com/ups-dashboard.html) | — | — |
| FedEx | — | — | — |
| DPD | [Shared](https://commercemarketplace.adobe.com/kooli-dpd.html) | — | — |
| Sendcloud | [Shared](https://commercemarketplace.adobe.com/sendcloud-sendcloud.html) | — | — |
| Amazon | [Shared](https://commercemarketplace.adobe.com/ced-amazon-fba-magento-2-integration.html) | — | — |
| eBay | [Shared](https://commercemarketplace.adobe.com/m2e-ebay-amazon-magento2.html) | — | — |
| TikTok | [Shared](https://commercemarketplace.adobe.com/tiktok-tiktok.html) | — | — |

| Criterion | Salesforce Commerce Cloud | SCAYLE | Shopify |
| --- | --- | --- | --- |
| Stripe | — | — | — |
| PayPal | — | [Partner](https://www.scayle.com/partner/paypal/) | [Sync app](https://apps.shopify.com/paypal-palsync) |
| SAP | — | — | [Listing](https://apps.shopify.com/sap) |
| Microsoft Dynamics | — | — | — |
| Odoo | — | — | [Listing](https://apps.shopify.com/odoo) |
| NetSuite | — | — | [Listing](https://apps.shopify.com/oracle-netsuite) |
| Xentral | — | — | — |
| weclapp | — | — | [Listing](https://apps.shopify.com/weclapp-1) |
| Akeneo | — | — | [Listing](https://apps.shopify.com/akeneo-pim-app) |
| Pimcore | — | — | — |
| Contentserv | — | — | — |
| inriver | — | — | [Listing](https://apps.shopify.com/inriver-app) |
| Salsify | — | — | — |
| Adyen | — | — | — |
| Mollie | — | — | — |
| Klarna | — | [Partner](https://www.scayle.com/partner/klarna/) | — |
| Apple Pay | — | — | — |
| Klaviyo | — | — | [Reviews](https://apps.shopify.com/klaviyo-reviews) |
| HubSpot | — | — | [Listing](https://apps.shopify.com/hubspot-2) |
| Mailchimp | — | — | [Listing](https://apps.shopify.com/mailchimp) |
| Salesforce | — | — | [Listing](https://apps.shopify.com/salesforce-sync) |
| Google Shopping | — | — | [Listing](https://apps.shopify.com/feed-google-shopping) |
| DHL | — | — | [Listing](https://apps.shopify.com/dhl-india) |
| UPS | — | — | [Listing](https://apps.shopify.com/ups-shipping-dashboard) |
| FedEx | — | — | [Duties](https://apps.shopify.com/fedex-duty-tax) |
| DPD | — | — | [Listing](https://apps.shopify.com/dpd-polska) |
| Sendcloud | — | — | [Listing](https://apps.shopify.com/sendcloud) |
| Amazon | — | — | [Listing](https://apps.shopify.com/amazon-fba-shipr) |
| eBay | — | — | [Listing](https://apps.shopify.com/ebay-sync) |
| TikTok | — | — | [Listing](https://apps.shopify.com/tiktok) |

<a id="engineering"></a>

## Engineering and maintenance

No comparable public measurements collected.

<a id="company"></a>

## Company and market position

Identify the contracting entity, licensing boundaries and public track record. Repository dates can differ from product launches.

Ownership and employee statements refer to the linked publication. Check the date before relying on them. A repository can predate or follow the launch of the product.

| Criterion | Adobe Commerce | BigCommerce | commercetools |
| --- | --- | --- | --- |
| Company behind the project | — | — | — |
| Core license | — | — | — |
| Gartner® Magic Quadrant™ | — | — | — |
| Commercial offering | [Docs](https://experienceleague.adobe.com/en/docs/commerce/information-center/explore-platforms-and-services/platform-and-services) | [Docs](https://www.bigcommerce.com/pricing/) | — |
| Repository created | — | — | — |
| Founding year | — | [2009](https://www.bigcommerce.com/company/careers/how-we-hire/faqs/) | — |
| Ownership | — | — | — |
| Team size | — | [820+ · undated FAQ](https://www.bigcommerce.com/company/careers/how-we-hire/faqs/) | — |
| Public customer examples | — | — | — |
| Pricing | — | [Docs](https://www.bigcommerce.com/pricing/) | — |

| Criterion | Salesforce Commerce Cloud | SCAYLE | Shopify |
| --- | --- | --- | --- |
| Company behind the project | — | — | — |
| Core license | — | — | — |
| Gartner® Magic Quadrant™ | — | — | — |
| Commercial offering | [Docs](https://www.salesforce.com/de/commerce/pricing/) | — | [Docs](https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/shopify-plus-plan) |
| Repository created | — | — | — |
| Founding year | — | — | [2006](https://www.shopify.com/news/shopify-announces-15-million-series-b-funding) |
| Ownership | — | — | — |
| Team size | — | — | — |
| Public customer examples | — | — | — |
| Pricing | [Docs](https://www.salesforce.com/de/commerce/pricing/) | — | — |

<a id="international"></a>

## Internationalization

Run one catalog across two currencies, translated URLs and country-specific tax settings.

| Criterion | Adobe Commerce | BigCommerce | commercetools |
| --- | --- | --- | --- |
| Catalog translations | — | — | [Docs](https://docs.commercetools.com/instore/use-the-instore-center/localization) |
| Interface localization | — | — | — |
| Currency handling | [Docs](https://experienceleague.adobe.com/en/docs/commerce-admin/stores-sales/site-store/currency/currency) | — | — |
| Locale files | — | — | — |
| Country configuration | — | — | — |
| Exchange rates | — | — | — |
| Localized URLs | — | — | — |
| Tax zones | — | — | — |

| Criterion | Salesforce Commerce Cloud | SCAYLE | Shopify |
| --- | --- | --- | --- |
| Catalog translations | — | — | — |
| Interface localization | — | — | — |
| Currency handling | [Docs](https://help.salesforce.com/s/articleView?id=sf.comm_currency_considerations.htm&language=en_US&type=5) | [Docs](https://scayle.dev/documentation/advanced/internationalization/currencies) | [Docs](https://help.shopify.com/en/manual/payments/shopify-payments/store-currency/multi-currency) |
| Locale files | — | — | — |
| Country configuration | — | — | — |
| Exchange rates | — | — | — |
| Localized URLs | — | — | — |
| Tax zones | — | — | — |
