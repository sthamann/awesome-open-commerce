![Open Commerce · 48 open-source e-commerce projects · 11 detailed platform comparisons · 50 criteria](assets/cover.svg)

# Awesome Open Source E-commerce Platforms

**[Scorecards](#agentic)** &nbsp; / &nbsp; **[Screenshots](#screenshots)** &nbsp; / &nbsp; **[Activity](#maintenance)** &nbsp; / &nbsp; **[Directory](#directory)** &nbsp; / &nbsp; [Methodology](#method) &nbsp; / &nbsp; [Contribute](CONTRIBUTING.md)

Which platforms let an AI agent start checkout? Where can a buyer negotiate a quote? How active is the project? Compare the public code, extensions and commercial editions side by side.

**Editorial review** Dec 20, 2026 &nbsp; · &nbsp; **GitHub snapshot** Dec 20, 2026 UTC &nbsp; · &nbsp; [Machine-readable data](data/)

| Choose a platform | Evaluate a project | Find an implementation |
| --- | --- | --- |
| [01 · Agentic commerce](#agentic) | [05 · Maintenance](#maintenance) | [09 · Partner agencies](#partners) |
| [02 · Commerce features](#features) | [06 · Company & Gartner](#company) | [10 · Integrations](#integrations) |
| [03 · B2B capabilities](#b2b) | [07 · Community](#community) | [11 · Translations](#translations) |
| [04 · Scalability](#scale) | [08 · Ecosystem](#ecosystem) | [12 · Project directory](#directory) |

**Click a value for its source.** 497 of 550 cells link to evidence. A dash (—) means no verified entry. Expand the notes below each editorial table for scope and setup.

**Core** · public platform or default starter &nbsp; **Add-on** · separate integration, possibly paid &nbsp; **Paid** · commercial edition or plan &nbsp; **Lab** · example or custom build &nbsp; **†** · experimental or beta &nbsp; **‡** · partial evidence or limited scope

Maintained by [Stefan Hamann](https://github.com/sthamann), co-founder of Shopware. Platform order is fixed in comparison tables. The activity chart sorts by 90-day commits. There is no overall vendor ranking.

<a id="agentic"></a>

## 01 · Agentic commerce

Admin MCP lets an assistant work for a merchant. Storefront MCP serves shoppers. WebMCP exposes tools inside a browser session. An agent that starts checkout may still need the shopper to finish payment.

![Agentic commerce implementation matrix. The following tables contain the same results with source links.](assets/agentic.svg)

### Tools and discovery

| Platform | Admin MCP | Storefront MCP | Coding | Feeds | Assistant |
| --- | --- | --- | --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [Core†](https://github.com/shopware/docs/blob/main/products/tools/mcp-server/intro.md "Native /api/_mcp since 6.7.11.0. No feature flag since 6.7.14.0. Integration credentials or OAuth from 6.7.17.0. Experimental in 6.7.") | [Core†](https://github.com/shopware/docs/blob/main/products/tools/mcp-server/store-api.md "Native /store-api/_mcp confirmed in 6.7.12.0. Shopper tools run in the sales channel with Store API authentication. Experimental in 6.7.") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/.agents/skills "The core repository includes reusable agent skills.") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/ProductExport "Sales-channel product export is built in. The official extension adds OpenAI JSONL and Google Shopping XML feeds.") | [Add-on](https://store.shopware.com/en/staw302160302814m/ai-chat-advisor-for-shopware.html "Product adviser from the Shopware Store.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Add-on†](https://github.com/woocommerce/woocommerce/blob/trunk/docs/features/mcp/README.md "WooCommerce registers abilities. Install the WordPress MCP Adapter for direct access or connect via WordPress.com. The integration is in developer preview.") | [Demo](https://github.com/Oakhampton1111/cartagent/blob/af88e50b0b691b47df751a37eb2842570aef4f05/README.md "CartAgent documents a demo endpoint for product lookup, cart preparation and a checkout handoff. No built-in shopper endpoint is inferred.") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/AGENTS.md "The repository contains guidance for coding agents.") | [Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/Internal/ProductFeed "The product feed implementation includes a UCP product mapper. Setup and channel eligibility still apply.") | [Add-on](https://woocommerce.com/document/ai-shopping-assistant/ "The separate shopping assistant integrates with WooCommerce.") |
| [**Magento**](https://github.com/magento/magento2) | [Add-on](https://github.com/magendooro/magemcp "Independent MageMCP server exposes order search, customer records and inventory tools over Magento APIs.") | [Add-on](https://github.com/wiswes/magento "The independent WisWes module offers catalog, cart and checkout tools for its assistant.") | — | [Add-on](https://github.com/wiswes/magento "This connector sends a nightly catalog update to the WisWes index.") | [Add-on](https://commercemarketplace.adobe.com/webkul-magento2-ai-chatbot.html "Webkul lists an AI chatbot for Magento.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [Add-on](https://help-center.prestashop.com/hc/en-us/articles/31179251916178-How-to-connect-an-AI-application-to-PrestaShop-MCP-Server "Connect an assistant to the PrestaShop MCP Server module in the back office.") | [Add-on‡](https://fondouk.dev/guides/implement-ucp-prestashop/ "Fondouk exposes catalog search via MCP. The cited implementation covers read-only discovery.") | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/AGENTS.md "Contributor instructions live in the source tree.") | [Add-on](https://help-center.prestashop.com/hc/en-us/articles/28399806197138--PrestaShop-Marketing-with-Google "PrestaShop Marketing with Google connects a shop to Merchant Center.") | [Add-on](https://addons.prestashop.com/de/front-office-features-prestashop-module/96898-ai-chatbot-virtual-shopping-assistant.html "A marketplace module provides a virtual shopping assistant.") |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Add-on](https://github.com/mefistofeles00/bagisto-mcp-server "Independent MCP server creates and updates simple products via the Bagisto admin REST API.") | [Add-on‡](https://github.com/HeyGeeks/bagisto-mcp "HeyGeeks exposes product search, cart preview and order status. Cart editing is not listed.") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/AGENTS.md "The repository includes specific contributor guidance for agents.") | [Add-on](https://bagisto.com/en/extensions/laravel-ecommerce-google-shopping-feed/ "A separate Google Shopping Feed extension exports the product catalog.") | [Add-on](https://bagisto.com/en/extensions/laravel-chatbot-using-openai-ChatGPT-llm/ "The Bagisto chatbot extension searches products and manages a cart.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Paid](https://doc.oroinc.com/6.1/bundles/commerce/CommerceMcpBundle/ "The back-office MCP bundle is documented for Enterprise 6.1.8 and later.") | [Paid‡](https://doc.oroinc.com/bundles/commerce/FrontendCommerceMcpBundle/ "OroCommerce 7.0 documents a separate Enterprise storefront MCP bundle. Check its configured tools.") | — | — | [Paid](https://doc.oroinc.com/user/back-office/system/websites/web-configuration/general-sys-config/integrations/website-ai-agent/ "The AI Smart Agent is part of the Enterprise offering.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Paid‡](https://github.com/medusajs/medusa-mcp-plugin "The hosted Medusa Cloud connector reads store data. It does not write orders or product changes.") | — | [Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/AGENTS.md "The monorepo publishes contributor instructions for AI tools.") | [Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The Finance District plugin schedules product feed synchronization with agent platforms.") | [Add-on](https://github.com/gurvancampion/nuxt-shop-medusa/blob/187a8dd3decc28bf2cd90a85bb06498a6b950fc7/README.md "The independent Nuxt storefront includes optional shopping chat using WebMCP. Enable it with a model key in a compatible browser.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Add-on‡](https://github.com/saleor/saleor-mcp "Saleor publishes a separate, read-only MCP service for products, customers and orders.") | — | [Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/AGENTS.md "Coding conventions and development checks are supplied to agents.") | [Add-on](https://docs.saleor.io/developer/app-store/apps/google-merchant-center "The Google Merchant Center app generates a feed per sales channel and requires Saleor 3.23 or later.") | — |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start "Vendure 3.8.0+ supports the optional @vendure/mcp-plugin. The admin toolset manages products, orders, customers and stock.") | [Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start "The optional shop endpoint supports anonymous and authenticated shoppers, carts and orders.") | [Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/AGENTS.md "Contributor guidelines are supplied in the project.") | [Add-on](https://github.com/oronts/vendure-data-hub-plugin "The third-party Data Hub plugin exports product feeds to Google Merchant Center, Meta and Amazon.") | — |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Add-on](https://github.com/Sylius/AdminMcpServerPlugin "The Sylius plugin exposes administrative tools using OAuth with PKCE.") | [Add-on](https://github.com/Sylius/McpServerPlugin "The storefront plugin handles product queries and sends shoppers to a checkout URL.") | [Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/AGENTS.md "The framework publishes coding agent instructions.") | [Add-on](https://github.com/Setono/SyliusFeedPlugin "Setono provides configurable product feeds for external services.") | [Add-on](https://github.com/emporiqa/sylius "The Emporiqa integration provides an embedded shopping assistant.") |
| [**Spree**](https://github.com/spree/spree) | [Core](https://github.com/spree/spree/blob/main/docs/developer/mcp/quick-start.mdx "New Spree projects include spree_mcp in the starter. Existing installations may need to add the gem.") | — | [Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/.agents/skills "The core repository distributes coding skills.") | — | — |

<details><summary>Implementation notes and sources</summary>

**Shopware**

- [Merchant MCP server · Core†](https://github.com/shopware/docs/blob/main/products/tools/mcp-server/intro.md) — Native /api/_mcp since 6.7.11.0. No feature flag since 6.7.14.0. Integration credentials or OAuth from 6.7.17.0. Experimental in 6.7.
- [Storefront MCP · Core†](https://github.com/shopware/docs/blob/main/products/tools/mcp-server/store-api.md) — Native /store-api/_mcp confirmed in 6.7.12.0. Shopper tools run in the sales channel with Store API authentication. Experimental in 6.7.
- [Coding agent guidance · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/.agents/skills) — The core repository includes reusable agent skills.
- [Product feeds · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/ProductExport) — Sales-channel product export is built in. The official extension adds OpenAI JSONL and Google Shopping XML feeds.
- [Shopping assistant · Add-on](https://store.shopware.com/en/staw302160302814m/ai-chat-advisor-for-shopware.html) — Product adviser from the Shopware Store.

**WooCommerce**

- [Merchant MCP server · Add-on†](https://github.com/woocommerce/woocommerce/blob/trunk/docs/features/mcp/README.md) — WooCommerce registers abilities. Install the WordPress MCP Adapter for direct access or connect via WordPress.com. The integration is in developer preview.
- [Storefront MCP · Lab](https://github.com/Oakhampton1111/cartagent/blob/af88e50b0b691b47df751a37eb2842570aef4f05/README.md) — CartAgent documents a demo endpoint for product lookup, cart preparation and a checkout handoff. No built-in shopper endpoint is inferred.
- [Coding agent guidance · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/AGENTS.md) — The repository contains guidance for coding agents.
- [Product feeds · Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/Internal/ProductFeed) — The product feed implementation includes a UCP product mapper. Setup and channel eligibility still apply.
- [Shopping assistant · Add-on](https://woocommerce.com/document/ai-shopping-assistant/) — The separate shopping assistant integrates with WooCommerce.

**Magento**

- [Merchant MCP server · Add-on](https://github.com/magendooro/magemcp) — Independent MageMCP server exposes order search, customer records and inventory tools over Magento APIs.
- [Storefront MCP · Add-on](https://github.com/wiswes/magento) — The independent WisWes module offers catalog, cart and checkout tools for its assistant.
- [Product feeds · Add-on](https://github.com/wiswes/magento) — This connector sends a nightly catalog update to the WisWes index.
- [Shopping assistant · Add-on](https://commercemarketplace.adobe.com/webkul-magento2-ai-chatbot.html) — Webkul lists an AI chatbot for Magento.

**PrestaShop**

- [Merchant MCP server · Add-on](https://help-center.prestashop.com/hc/en-us/articles/31179251916178-How-to-connect-an-AI-application-to-PrestaShop-MCP-Server) — Connect an assistant to the PrestaShop MCP Server module in the back office.
- [Storefront MCP · Add-on‡](https://fondouk.dev/guides/implement-ucp-prestashop/) — Fondouk exposes catalog search via MCP. The cited implementation covers read-only discovery.
- [Coding agent guidance · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/AGENTS.md) — Contributor instructions live in the source tree.
- [Product feeds · Add-on](https://help-center.prestashop.com/hc/en-us/articles/28399806197138--PrestaShop-Marketing-with-Google) — PrestaShop Marketing with Google connects a shop to Merchant Center.
- [Shopping assistant · Add-on](https://addons.prestashop.com/de/front-office-features-prestashop-module/96898-ai-chatbot-virtual-shopping-assistant.html) — A marketplace module provides a virtual shopping assistant.

**Bagisto**

- [Merchant MCP server · Add-on](https://github.com/mefistofeles00/bagisto-mcp-server) — Independent MCP server creates and updates simple products via the Bagisto admin REST API.
- [Storefront MCP · Add-on‡](https://github.com/HeyGeeks/bagisto-mcp) — HeyGeeks exposes product search, cart preview and order status. Cart editing is not listed.
- [Coding agent guidance · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/AGENTS.md) — The repository includes specific contributor guidance for agents.
- [Product feeds · Add-on](https://bagisto.com/en/extensions/laravel-ecommerce-google-shopping-feed/) — A separate Google Shopping Feed extension exports the product catalog.
- [Shopping assistant · Add-on](https://bagisto.com/en/extensions/laravel-chatbot-using-openai-ChatGPT-llm/) — The Bagisto chatbot extension searches products and manages a cart.

**OroCommerce**

- [Merchant MCP server · Paid](https://doc.oroinc.com/6.1/bundles/commerce/CommerceMcpBundle/) — The back-office MCP bundle is documented for Enterprise 6.1.8 and later.
- [Storefront MCP · Paid‡](https://doc.oroinc.com/bundles/commerce/FrontendCommerceMcpBundle/) — OroCommerce 7.0 documents a separate Enterprise storefront MCP bundle. Check its configured tools.
- [Shopping assistant · Paid](https://doc.oroinc.com/user/back-office/system/websites/web-configuration/general-sys-config/integrations/website-ai-agent/) — The AI Smart Agent is part of the Enterprise offering.

**Medusa**

- [Merchant MCP server · Paid‡](https://github.com/medusajs/medusa-mcp-plugin) — The hosted Medusa Cloud connector reads store data. It does not write orders or product changes.
- [Coding agent guidance · Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/AGENTS.md) — The monorepo publishes contributor instructions for AI tools.
- [Product feeds · Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce) — The Finance District plugin schedules product feed synchronization with agent platforms.
- [Shopping assistant · Add-on](https://github.com/gurvancampion/nuxt-shop-medusa/blob/187a8dd3decc28bf2cd90a85bb06498a6b950fc7/README.md) — The independent Nuxt storefront includes optional shopping chat using WebMCP. Enable it with a model key in a compatible browser.

**Saleor**

- [Merchant MCP server · Add-on‡](https://github.com/saleor/saleor-mcp) — Saleor publishes a separate, read-only MCP service for products, customers and orders.
- [Coding agent guidance · Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/AGENTS.md) — Coding conventions and development checks are supplied to agents.
- [Product feeds · Add-on](https://docs.saleor.io/developer/app-store/apps/google-merchant-center) — The Google Merchant Center app generates a feed per sales channel and requires Saleor 3.23 or later.

**Vendure**

- [Merchant MCP server · Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start) — Vendure 3.8.0+ supports the optional @vendure/mcp-plugin. The admin toolset manages products, orders, customers and stock.
- [Storefront MCP · Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start) — The optional shop endpoint supports anonymous and authenticated shoppers, carts and orders.
- [Coding agent guidance · Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/AGENTS.md) — Contributor guidelines are supplied in the project.
- [Product feeds · Add-on](https://github.com/oronts/vendure-data-hub-plugin) — The third-party Data Hub plugin exports product feeds to Google Merchant Center, Meta and Amazon.

**Sylius**

- [Merchant MCP server · Add-on](https://github.com/Sylius/AdminMcpServerPlugin) — The Sylius plugin exposes administrative tools using OAuth with PKCE.
- [Storefront MCP · Add-on](https://github.com/Sylius/McpServerPlugin) — The storefront plugin handles product queries and sends shoppers to a checkout URL.
- [Coding agent guidance · Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/AGENTS.md) — The framework publishes coding agent instructions.
- [Product feeds · Add-on](https://github.com/Setono/SyliusFeedPlugin) — Setono provides configurable product feeds for external services.
- [Shopping assistant · Add-on](https://github.com/emporiqa/sylius) — The Emporiqa integration provides an embedded shopping assistant.

**Spree**

- [Merchant MCP server · Core](https://github.com/spree/spree/blob/main/docs/developer/mcp/quick-start.mdx) — New Spree projects include spree_mcp in the starter. Existing installations may need to add the gem.
- [Coding agent guidance · Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/.agents/skills) — The core repository distributes coding skills.

</details>

### Protocols and checkout

| Platform | UCP | ACP | WebMCP | MCP Apps | Start checkout |
| --- | --- | --- | --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [Official add-on](https://github.com/shopware/agentic-commerce/tree/1.6.0/src/Ucp/Capability "Official Agentic Commerce 1.6.0 implements UCP 2026-08-25 for catalog, cart, checkout, orders, discounts and identity linking. Tokenization requires a compatible payment handler.") | [2025 API‡](https://github.com/sthamann/ACP-shopware/blob/ded4ce8400abe017d0169c5284f7997fd3c4774b/README.md "Separate plugin by the directory maintainer. It targets the 2025-09-29 API version and documents checkout session creation, updates, completion and cancellation. Current client compatibility is unverified.") | [Add-on†](https://github.com/agentic-commerce-lab/webmcp-plugin "The WebMCP research plugin exposes catalog, category and cart tools in a browser session. It excludes checkout and payment.") | [Lab](https://github.com/agentic-commerce-lab/swag-mcp-app "The demo presents products and a cart in the MCP host. The shopper completes checkout in a browser.") | [Add-on](https://github.com/shopware/agentic-commerce/blob/1.6.0/src/Resources/config/services.php "Checkout can place orders. The plugin registers invoice, prepayment and cash-on-delivery handlers. The sales channel determines which can be used.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/StoreApi/Routes/V1/Ucp "WooCommerce ships catalog, cart and checkout session routes. Enable AI shopping and connect a compatible service.") | [Add-on](https://github.com/webvijayi/instant-checkout-via-acp-agentic-commerce-for-woocommerce/blob/1e8e33a22ef631ed582fa6ba52443390fb53725e/includes/class-icvaac-api-endpoints.php "Independent WooCommerce plugin registers ACP checkout session routes. Service onboarding and payment processing require separate verification.") | [Add-on](https://github.com/kulkarnitech/WP-WebMCP "This independent WordPress plugin includes WooCommerce tools.") | — | [Handoff‡](https://woocommerce.com/document/woocommerce-ai/agentic-commerce/ "The assistant can start checkout. The documented shopping flow sends the shopper to the store to complete the order.") |
| [**Magento**](https://github.com/magento/magento2) | [xpay](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/README.md "Independent xpay sidecar supports catalog, carts, checkout and order lookup. The storefront handles payment.") | [xpay‡](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/README.md "The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.") | [Add-on](https://github.com/angeo-dev/module-webmcp/blob/7b87be89d36ae59f6d419252427af089f34244f8/README.md "The independent Angeo module provides catalog search and cart tools in a compatible browser.") | — | [Handoff‡](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/src/adapter.ts "The sidecar hands off a prefilled cart to the storefront for payment.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [xpay](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/README.md "The independent xpay service documents catalog search, cart, checkout and order lookup. It returns a storefront URL for payment.") | [xpay‡](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/README.md "The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.") | [Add-on](https://github.com/feedtrix/feedtrix-prestashop/blob/8d53fa5d0370a5dcdf03cc598f235fbc08c07c8a/README.md "FeedTrix exposes product and cart tools in the browser. The author reports testing on 8.2.9 and lists PrestaShop 9 testing as pending.") | — | [Handoff‡](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/src/adapter.ts "The xpay adapter prepares a cart and returns the storefront checkout URL for payment.") |
| [**Bagisto**](https://github.com/bagisto/bagisto) | — | — | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Shop/src/Resources/views/components/layouts/webmcp.blade.php "The bundled storefront declares browser tools. The browser also needs to implement WebMCP.") | — | — |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | — | — | — | — | — |
| [**Medusa**](https://github.com/medusajs/medusa) | [Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The independent Finance District plugin documents catalog search, checkout sessions, payment handlers and order tracking.") | [Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The Finance District plugin implements checkout sessions. It is an independent integration.") | [Storefront](https://github.com/gurvancampion/nuxt-shop-medusa/blob/187a8dd3decc28bf2cd90a85bb06498a6b950fc7/README.md "Independent Nuxt storefront for Medusa v2. Browser tools act within the shopper session.") | — | [Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The plugin provides checkout endpoints, subject to merchant configuration.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Nimara](https://github.com/mirumee/nimara-ecommerce/blob/main/apps/docs/versioned_docs/version-1.15.0/ucp-integration.md "Nimara implements catalog, cart, checkout sessions and order lookup in its Saleor storefront.") | [xpay‡](https://github.com/xpaysh/agentic-commerce-for-saleor/blob/eb190dd04b9abc67e82c3b28b58f405e473b9ae2/README.md "The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.") | [Demo](https://github.com/signettai/storefront-webmcp/blob/143740ec13eedf86062c861194ad2038599fe4b6/README.md "Signett demo on Saleor Paper. An agent prepares a checkout for merchant review.") | — | [Add-on](https://github.com/mirumee/nimara-ecommerce/blob/main/apps/docs/versioned_docs/version-1.15.0/ucp-integration.md "Nimara implements checkout creation, updates, completion and cancellation in the storefront.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | — | — | — | — | [Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start "The shop toolset covers a cart and placing orders.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | — | — | [Add-on‡](https://github.com/ohartwig/sylius-webmcp/blob/c207de053e5e87a9deb15a9aaf7e2a99a5f05fe3/README.md "Independent storefront plugin for Sylius 2.2/2.3. Product search requires a separate feed endpoint.") | — | [Handoff‡](https://github.com/Sylius/McpServerPlugin "The plugin starts checkout and returns a URL for the shopper to finish.") |
| [**Spree**](https://github.com/spree/spree) | — | — | [Storefront](https://github.com/spree/storefront/blob/952ad9e101c2bdb72e02f6b9a8dfb3fa34885011/README.md "The separate first-party Next.js storefront registers snapshot, query and act tools. Payment and placing the order remain with the shopper.") | — | — |

<details><summary>Implementation notes and sources</summary>

**Shopware**

- [UCP · Add-on](https://github.com/shopware/agentic-commerce/tree/1.6.0/src/Ucp/Capability) — Official Agentic Commerce 1.6.0 implements UCP 2026-08-25 for catalog, cart, checkout, orders, discounts and identity linking. Tokenization requires a compatible payment handler.
- [ACP · Add-on‡](https://github.com/sthamann/ACP-shopware/blob/ded4ce8400abe017d0169c5284f7997fd3c4774b/README.md) — Separate plugin by the directory maintainer. It targets the 2025-09-29 API version and documents checkout session creation, updates, completion and cancellation. Current client compatibility is unverified.
- [WebMCP · Add-on†](https://github.com/agentic-commerce-lab/webmcp-plugin) — The WebMCP research plugin exposes catalog, category and cart tools in a browser session. It excludes checkout and payment.
- [MCP Apps · Lab](https://github.com/agentic-commerce-lab/swag-mcp-app) — The demo presents products and a cart in the MCP host. The shopper completes checkout in a browser.
- [Agent checkout · Add-on](https://github.com/shopware/agentic-commerce/blob/1.6.0/src/Resources/config/services.php) — Checkout can place orders. The plugin registers invoice, prepayment and cash-on-delivery handlers. The sales channel determines which can be used.

**WooCommerce**

- [UCP · Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/StoreApi/Routes/V1/Ucp) — WooCommerce ships catalog, cart and checkout session routes. Enable AI shopping and connect a compatible service.
- [ACP · Add-on](https://github.com/webvijayi/instant-checkout-via-acp-agentic-commerce-for-woocommerce/blob/1e8e33a22ef631ed582fa6ba52443390fb53725e/includes/class-icvaac-api-endpoints.php) — Independent WooCommerce plugin registers ACP checkout session routes. Service onboarding and payment processing require separate verification.
- [WebMCP · Add-on](https://github.com/kulkarnitech/WP-WebMCP) — This independent WordPress plugin includes WooCommerce tools.
- [Agent checkout · Core‡](https://woocommerce.com/document/woocommerce-ai/agentic-commerce/) — The assistant can start checkout. The documented shopping flow sends the shopper to the store to complete the order.

**Magento**

- [UCP · Add-on](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/README.md) — Independent xpay sidecar supports catalog, carts, checkout and order lookup. The storefront handles payment.
- [ACP · Add-on‡](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/README.md) — The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.
- [WebMCP · Add-on](https://github.com/angeo-dev/module-webmcp/blob/7b87be89d36ae59f6d419252427af089f34244f8/README.md) — The independent Angeo module provides catalog search and cart tools in a compatible browser.
- [Agent checkout · Add-on‡](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/src/adapter.ts) — The sidecar hands off a prefilled cart to the storefront for payment.

**PrestaShop**

- [UCP · Add-on](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/README.md) — The independent xpay service documents catalog search, cart, checkout and order lookup. It returns a storefront URL for payment.
- [ACP · Add-on‡](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/README.md) — The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.
- [WebMCP · Add-on](https://github.com/feedtrix/feedtrix-prestashop/blob/8d53fa5d0370a5dcdf03cc598f235fbc08c07c8a/README.md) — FeedTrix exposes product and cart tools in the browser. The author reports testing on 8.2.9 and lists PrestaShop 9 testing as pending.
- [Agent checkout · Add-on‡](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/src/adapter.ts) — The xpay adapter prepares a cart and returns the storefront checkout URL for payment.

**Bagisto**

- [WebMCP · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Shop/src/Resources/views/components/layouts/webmcp.blade.php) — The bundled storefront declares browser tools. The browser also needs to implement WebMCP.

**Medusa**

- [UCP · Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce) — The independent Finance District plugin documents catalog search, checkout sessions, payment handlers and order tracking.
- [ACP · Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce) — The Finance District plugin implements checkout sessions. It is an independent integration.
- [WebMCP · Add-on](https://github.com/gurvancampion/nuxt-shop-medusa/blob/187a8dd3decc28bf2cd90a85bb06498a6b950fc7/README.md) — Independent Nuxt storefront for Medusa v2. Browser tools act within the shopper session.
- [Agent checkout · Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce) — The plugin provides checkout endpoints, subject to merchant configuration.

**Saleor**

- [UCP · Add-on](https://github.com/mirumee/nimara-ecommerce/blob/main/apps/docs/versioned_docs/version-1.15.0/ucp-integration.md) — Nimara implements catalog, cart, checkout sessions and order lookup in its Saleor storefront.
- [ACP · Add-on‡](https://github.com/xpaysh/agentic-commerce-for-saleor/blob/eb190dd04b9abc67e82c3b28b58f405e473b9ae2/README.md) — The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.
- [WebMCP · Lab](https://github.com/signettai/storefront-webmcp/blob/143740ec13eedf86062c861194ad2038599fe4b6/README.md) — Signett demo on Saleor Paper. An agent prepares a checkout for merchant review.
- [Agent checkout · Add-on](https://github.com/mirumee/nimara-ecommerce/blob/main/apps/docs/versioned_docs/version-1.15.0/ucp-integration.md) — Nimara implements checkout creation, updates, completion and cancellation in the storefront.

**Vendure**

- [Agent checkout · Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start) — The shop toolset covers a cart and placing orders.

**Sylius**

- [WebMCP · Add-on‡](https://github.com/ohartwig/sylius-webmcp/blob/c207de053e5e87a9deb15a9aaf7e2a99a5f05fe3/README.md) — Independent storefront plugin for Sylius 2.2/2.3. Product search requires a separate feed endpoint.
- [Agent checkout · Add-on‡](https://github.com/Sylius/McpServerPlugin) — The plugin starts checkout and returns a URL for the shopper to finish.

**Spree**

- [WebMCP · Add-on](https://github.com/spree/storefront/blob/952ad9e101c2bdb72e02f6b9a8dfb3fa34885011/README.md) — The separate first-party Next.js storefront registers snapshot, query and act tools. Payment and placing the order remain with the shopper.

</details>

### UCP coverage

The published integrations differ in scope. Each entry describes the linked implementation. Payment availability depends on the shop, provider and connecting service.

| UCP platform | Integration | Documented scope |
| --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [Official add-on](https://github.com/shopware/agentic-commerce/tree/1.6.0/src/Ucp/Capability "Official Agentic Commerce 1.6.0 implements UCP 2026-08-25 for catalog, cart, checkout, orders, discounts and identity linking. Tokenization requires a compatible payment handler.") | Official Agentic Commerce 1.6.0 implements UCP 2026-08-25 for catalog, cart, checkout, orders, discounts and identity linking. Tokenization requires a compatible payment handler. |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/StoreApi/Routes/V1/Ucp "WooCommerce ships catalog, cart and checkout session routes. Enable AI shopping and connect a compatible service.") | WooCommerce ships catalog, cart and checkout session routes. Enable AI shopping and connect a compatible service. |
| [**Magento**](https://github.com/magento/magento2) | [xpay](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/README.md "Independent xpay sidecar supports catalog, carts, checkout and order lookup. The storefront handles payment.") | Independent xpay sidecar supports catalog, carts, checkout and order lookup. The storefront handles payment. |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [xpay](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/README.md "The independent xpay service documents catalog search, cart, checkout and order lookup. It returns a storefront URL for payment.") | The independent xpay service documents catalog search, cart, checkout and order lookup. It returns a storefront URL for payment. |
| [**Medusa**](https://github.com/medusajs/medusa) | [Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The independent Finance District plugin documents catalog search, checkout sessions, payment handlers and order tracking.") | The independent Finance District plugin documents catalog search, checkout sessions, payment handlers and order tracking. |
| [**Saleor**](https://github.com/saleor/saleor) | [Nimara](https://github.com/mirumee/nimara-ecommerce/blob/main/apps/docs/versioned_docs/version-1.15.0/ucp-integration.md "Nimara implements catalog, cart, checkout sessions and order lookup in its Saleor storefront.") | Nimara implements catalog, cart, checkout sessions and order lookup in its Saleor storefront. |

Shopware’s [Agentic Commerce 1.6.0](https://github.com/shopware/agentic-commerce/tree/1.6.0) publishes a sales-channel profile at `/.well-known/ucp`. It supports REST, A2A, embedded checkout and [MCP on compatible versions](https://github.com/shopware/agentic-commerce/blob/1.6.0/docs/shopware-version-differences.md). The [protocol version](https://github.com/shopware/agentic-commerce/blob/1.6.0/src/Ucp/UcpProtocol.php) is fixed per release. The profile states what a particular store enables. [Identity linking and tokenization](https://github.com/shopware/agentic-commerce/blob/1.6.0/src/Ucp/Capability/UcpExtensionAvailability.php) depend on registered adapters. The [bundled offline handler](https://github.com/shopware/agentic-commerce/blob/1.6.0/src/Ucp/Payment/ShopwareOfflinePaymentHandler.php) does not tokenize payment instruments.

### MCP access and checkout limits

- [Saleor MCP](https://github.com/saleor/saleor-mcp) exposes read-only data. [Vendure MCP](https://docs.vendure.io/current/framework/mcp-server/quick-start) separates admin permissions from shopper actions, including orders.
- **Shopware** ships [Admin MCP](https://github.com/shopware/shopware/blob/v6.7.11.0/src/Core/Framework/Mcp/Controller/McpServerController.php) at `/api/_mcp` and [Store API MCP](https://github.com/shopware/shopware/blob/v6.7.12.0/src/Core/Framework/Mcp/Controller/StoreApiMcpServerController.php) at `/store-api/_mcp`. Both are experimental in 6.7. [Merchant Tools](https://github.com/shopware/SwagMcpMerchantTools) adds workflows such as bestseller reports.
- **WebMCP** for Shopware includes a [research plugin](https://github.com/agentic-commerce-lab/webmcp-plugin) for catalog and cart operations and an [independent plugin](https://github.com/R4ven/shopware-webmcp) that generates browser tools from the Store API schema. The [ACP integration](https://github.com/sthamann/ACP-shopware) is an independent plugin by this directory’s maintainer targeting the September 2025 API.
- **WooCommerce** registers admin abilities. The [MCP Adapter or WordPress.com](https://github.com/woocommerce/woocommerce/blob/trunk/docs/features/mcp/README.md) connects them to a client. Its [AI shopping flow](https://woocommerce.com/document/woocommerce-ai/agentic-commerce/) lets the shopper finish checkout in the store.
- The xpay integrations for Magento, PrestaShop and Saleor hand payment to the storefront. A checkout URL alone is insufficient evidence that an agent can settle payment.
- [Saleor’s ACP beta](https://saleor.io/blog/instant-checkout) documents a feed separately from the third-party ACP integration above. [Sylius MCP](https://github.com/Sylius/McpServerPlugin) hands the shopper a checkout URL. Neither fact proves autonomous payment.
- [Medusa Cloud](https://github.com/medusajs/medusa-mcp-plugin) provides read access for operators. A [third-party Medusa plugin](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce) separately advertises UCP and ACP checkout endpoints.

<a id="features"></a>

## 02 · Commerce features

![Commerce features, B2B and infrastructure by platform. Source tables follow.](assets/capabilities.svg)

| Platform | Variants | Promotions | Channels | Stock | Locations |
| --- | --- | --- | --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductConfiguratorSetting "Configurator options") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Checkout/Promotion "Promotion rules") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/System/SalesChannel "Sales channels") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Stock "Product stock storage") | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-beyond/multi-inventory/ "Multi-inventory is documented for Beyond.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-product-variable.php "Variable products") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-coupon.php "Coupon codes") | [Add-on](https://woocommerce.com/document/multi-store-manager/ "Multi Store Manager creates location-based stores with separate products, prices, stock and orders on one site.") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/wc-stock-functions.php "Stock functions") | [Add-on](https://woocommerce.com/products/multi-location-inventory-management/ "Extendons provides location-specific inventory.") |
| [**Magento**](https://github.com/magento/magento2) | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/ConfigurableProduct "Configurable products") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/SalesRule "Cart price rules") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Store "Websites, stores and store views") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/CatalogInventory "Catalog inventory contracts") | [Core](https://github.com/magento/inventory "Magento Inventory Management supports sources and stocks as separate modules.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Combination.php "Product combinations") | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/CartRule.php "Cart rules") | [Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/src/Core/Multistore "Multistore management") | [Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/stock "Stock classes") | [Add-on](https://addons.prestashop.com/en/stock-inventory-management/99630-multi-warehouse-stock-management-stock-per-location.html "A marketplace module tracks stock per warehouse and location.") |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Type/Configurable.php "Configurable products") | [Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/CartRule "Cart rule package") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Core/src/Models/Channel.php "Channel model") | [Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Inventory "Inventory sources") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Inventory/src/Models/InventorySource.php "Inventory sources") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Entity/Product.php "Configurable products and variants") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PromotionBundle "Promotion bundle") | [Paid](https://doc.oroinc.com/user/back-office/system/websites/manage/ "Multi-website management requires Enterprise.") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/InventoryBundle "Inventory bundle") | [Paid](https://doc.oroinc.com/user/back-office/products/products/manage/manage-inventory/ "The multi-warehouse feature requires Enterprise.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/product/src/models/product-variant.ts "Variant model") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/promotion "Promotion module") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/sales-channel "Sales channel module") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/inventory "Inventory module") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/stock-location "Stock locations") |
| [**Saleor**](https://github.com/saleor/saleor) | [Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/product/models.py "ProductVariant model") | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/discount "Discount models and rules") | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/channel "Channel configuration") | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/warehouse "Warehouse stocks") | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/warehouse "Warehouses") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/product-variant "Product variant entity") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/promotion "Promotion entity") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/channel "Channel entity") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/stock-level "Stock levels") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/stock-location "Stock locations") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Product/Model/ProductVariant.php "Product variant model") | [Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/PromotionBundle "Promotion bundle") | [Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/ChannelBundle "Channel bundle") | [Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Inventory "Inventory component") | [Paid](https://sylius.com/plus/ "Multi-source inventory is part of Sylius Plus.") |
| [**Spree**](https://github.com/spree/spree) | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/app/models/spree/variant.rb "Variant model") | [Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/user/promotions "Promotion rules in the admin") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/channels.mdx "Sales channels") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/inventory.mdx "Stock items") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/inventory.mdx "Stock locations") |

<details><summary>Implementation notes and sources</summary>

**Shopware**

- [Product variants · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductConfiguratorSetting) — Configurator options
- [Promotions · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Checkout/Promotion) — Promotion rules
- [Multiple channels · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/System/SalesChannel) — Sales channels
- [Stock tracking · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Stock) — Product stock storage
- [Multiple stock locations · Paid](https://docs.shopware.com/en/shopware-6/features/shopware-beyond/multi-inventory/) — Multi-inventory is documented for Beyond.

**WooCommerce**

- [Product variants · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-product-variable.php) — Variable products
- [Promotions · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-coupon.php) — Coupon codes
- [Multiple channels · Add-on](https://woocommerce.com/document/multi-store-manager/) — Multi Store Manager creates location-based stores with separate products, prices, stock and orders on one site.
- [Stock tracking · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/wc-stock-functions.php) — Stock functions
- [Multiple stock locations · Add-on](https://woocommerce.com/products/multi-location-inventory-management/) — Extendons provides location-specific inventory.

**Magento**

- [Product variants · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/ConfigurableProduct) — Configurable products
- [Promotions · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/SalesRule) — Cart price rules
- [Multiple channels · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Store) — Websites, stores and store views
- [Stock tracking · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/CatalogInventory) — Catalog inventory contracts
- [Multiple stock locations · Core](https://github.com/magento/inventory) — Magento Inventory Management supports sources and stocks as separate modules.

**PrestaShop**

- [Product variants · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Combination.php) — Product combinations
- [Promotions · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/CartRule.php) — Cart rules
- [Multiple channels · Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/src/Core/Multistore) — Multistore management
- [Stock tracking · Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/stock) — Stock classes
- [Multiple stock locations · Add-on](https://addons.prestashop.com/en/stock-inventory-management/99630-multi-warehouse-stock-management-stock-per-location.html) — A marketplace module tracks stock per warehouse and location.

**Bagisto**

- [Product variants · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Type/Configurable.php) — Configurable products
- [Promotions · Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/CartRule) — Cart rule package
- [Multiple channels · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Core/src/Models/Channel.php) — Channel model
- [Stock tracking · Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Inventory) — Inventory sources
- [Multiple stock locations · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Inventory/src/Models/InventorySource.php) — Inventory sources

**OroCommerce**

- [Product variants · Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Entity/Product.php) — Configurable products and variants
- [Promotions · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PromotionBundle) — Promotion bundle
- [Multiple channels · Paid](https://doc.oroinc.com/user/back-office/system/websites/manage/) — Multi-website management requires Enterprise.
- [Stock tracking · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/InventoryBundle) — Inventory bundle
- [Multiple stock locations · Paid](https://doc.oroinc.com/user/back-office/products/products/manage/manage-inventory/) — The multi-warehouse feature requires Enterprise.

**Medusa**

- [Product variants · Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/product/src/models/product-variant.ts) — Variant model
- [Promotions · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/promotion) — Promotion module
- [Multiple channels · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/sales-channel) — Sales channel module
- [Stock tracking · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/inventory) — Inventory module
- [Multiple stock locations · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/stock-location) — Stock locations

**Saleor**

- [Product variants · Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/product/models.py) — ProductVariant model
- [Promotions · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/discount) — Discount models and rules
- [Multiple channels · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/channel) — Channel configuration
- [Stock tracking · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/warehouse) — Warehouse stocks
- [Multiple stock locations · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/warehouse) — Warehouses

**Vendure**

- [Product variants · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/product-variant) — Product variant entity
- [Promotions · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/promotion) — Promotion entity
- [Multiple channels · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/channel) — Channel entity
- [Stock tracking · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/stock-level) — Stock levels
- [Multiple stock locations · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/stock-location) — Stock locations

**Sylius**

- [Product variants · Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Product/Model/ProductVariant.php) — Product variant model
- [Promotions · Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/PromotionBundle) — Promotion bundle
- [Multiple channels · Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/ChannelBundle) — Channel bundle
- [Stock tracking · Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Inventory) — Inventory component
- [Multiple stock locations · Paid](https://sylius.com/plus/) — Multi-source inventory is part of Sylius Plus.

**Spree**

- [Product variants · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/app/models/spree/variant.rb) — Variant model
- [Promotions · Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/user/promotions) — Promotion rules in the admin
- [Multiple channels · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/channels.mdx) — Sales channels
- [Stock tracking · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/inventory.mdx) — Stock items
- [Multiple stock locations · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/inventory.mdx) — Stock locations

</details>

A channel can mean a store view, sales context or website. These models differ in how they share catalogs, customers and inventory. Stock tracking alone says nothing about multi-warehouse allocation.

<a id="b2b"></a>

## 03 · B2B capabilities

| Platform | Companies | Quotes | Approvals | Buyer pricing |
| --- | --- | --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/ "Employee Management supports company roles and subaccounts. Requires Shopware Commercial on Evolve or higher.") | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/ "Merchants can prepare quotes for buyers to review. Requires Shopware Commercial on Evolve or higher.") | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/ "Purchasing permissions and approval workflows are configurable. Requires Shopware Commercial on Evolve or higher.") | [Core · groups‡](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductPrice "Core rules support customer groups. The separate customer-specific pricing feature is in Beyond.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/ "Extend B2B adds company profiles, users and roles.") | [Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/ "Extend B2B adds a request and negotiation workflow.") | — | [Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/ "The extension adds personalized price lists.") |
| [**Magento**](https://github.com/magento/magento2) | [Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction "Company accounts require Adobe Commerce B2B, a separate commercial edition.") | [Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction "Negotiable quotes belong to Adobe Commerce B2B.") | [Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction "Company purchase orders and approvals require Adobe Commerce B2B.") | [Core · groups‡](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Catalog/Model/Product/Attribute/Backend/Tierprice.php "Tier pricing includes customer group scope.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | — | [Add-on](https://prestashop.com/blog/resources/b2b-guide-prestashop/ "PrestaShop describes third-party modules for quote requests.") | — | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/SpecificPrice.php "Specific prices can target customers or customer groups.") |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Add-on](https://docs.bagisto.com/b2b-ecommerce-platform/introduction.html "Bagisto B2B Suite adds company accounts and team access.") | [Add-on](https://docs.bagisto.com/b2b-ecommerce-platform/request-for-quote "The B2B Suite adds a request for quote workflow.") | — | [Core · groups‡](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Models/ProductCustomerGroupPrice.php "Product prices can target a customer group.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Core](https://github.com/oroinc/customer-portal/tree/HEAD/src/Oro/Bundle/CustomerBundle "The public customer portal models customers and their individual users.") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/RFPBundle "The public bundle implements requests for proposals alongside the quote model.") | — | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle "The pricing bundle provides price lists and customer pricing.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Lab](https://docs.medusajs.com/resources/recipes/b2b "The B2B recipe describes building company structures with modules and custom data.") | [Lab](https://docs.medusajs.com/resources/examples/guides/quote-management "An implementation guide supplies custom models and workflows.") | — | [Core · groups‡](https://docs.medusajs.com/resources/recipes/b2b "Price lists can target a customer group.") |
| [**Saleor**](https://github.com/saleor/saleor) | — | — | — | — |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Paid](https://docs.vendure.io/capabilities/company-accounts "Company accounts and scoped memberships are offered in Vendure’s paid plans.") | [Paid](https://docs.vendure.io/current/guides/capabilities/quote-requests "The commercial B2B offering supports quote requests.") | [Paid](https://docs.vendure.io/capabilities/order-approvals "Paid B2B plans support approval rules for company orders.") | [Paid](https://docs.vendure.io/capabilities/contract-pricing "Contract pricing is listed under the paid B2B offering.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/ "Sylius B2B Suite adds organizations and delegated administration.") | [Paid](https://sylius.com/blog/news/requests-for-quotation-rfq/ "RFQ is a module of Sylius Plus.") | [Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/ "B2B Suite 4.0 adds order approval rules.") | [Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/ "B2B Suite offers price lists per organization.") |
| [**Spree**](https://github.com/spree/spree) | [Core](https://spreecommerce.org/docs/developer/core-concepts/companies "Spree core models companies, contacts and locations.") | — | [Paid](https://github.com/spree/spree "The Enterprise edition adds role-based approval chains.") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/pricing.mdx "Price lists include group and quantity rules.") |

<details><summary>Implementation notes and sources</summary>

**Shopware**

- [Company accounts · Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/) — Employee Management supports company roles and subaccounts. Requires Shopware Commercial on Evolve or higher.
- [Negotiated quotes · Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/) — Merchants can prepare quotes for buyers to review. Requires Shopware Commercial on Evolve or higher.
- [Order approvals · Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/) — Purchasing permissions and approval workflows are configurable. Requires Shopware Commercial on Evolve or higher.
- [Buyer-specific pricing · Core‡](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductPrice) — Core rules support customer groups. The separate customer-specific pricing feature is in Beyond.

**WooCommerce**

- [Company accounts · Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/) — Extend B2B adds company profiles, users and roles.
- [Negotiated quotes · Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/) — Extend B2B adds a request and negotiation workflow.
- [Buyer-specific pricing · Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/) — The extension adds personalized price lists.

**Magento**

- [Company accounts · Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction) — Company accounts require Adobe Commerce B2B, a separate commercial edition.
- [Negotiated quotes · Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction) — Negotiable quotes belong to Adobe Commerce B2B.
- [Order approvals · Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction) — Company purchase orders and approvals require Adobe Commerce B2B.
- [Buyer-specific pricing · Core‡](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Catalog/Model/Product/Attribute/Backend/Tierprice.php) — Tier pricing includes customer group scope.

**PrestaShop**

- [Negotiated quotes · Add-on](https://prestashop.com/blog/resources/b2b-guide-prestashop/) — PrestaShop describes third-party modules for quote requests.
- [Buyer-specific pricing · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/SpecificPrice.php) — Specific prices can target customers or customer groups.

**Bagisto**

- [Company accounts · Add-on](https://docs.bagisto.com/b2b-ecommerce-platform/introduction.html) — Bagisto B2B Suite adds company accounts and team access.
- [Negotiated quotes · Add-on](https://docs.bagisto.com/b2b-ecommerce-platform/request-for-quote) — The B2B Suite adds a request for quote workflow.
- [Buyer-specific pricing · Core‡](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Models/ProductCustomerGroupPrice.php) — Product prices can target a customer group.

**OroCommerce**

- [Company accounts · Core](https://github.com/oroinc/customer-portal/tree/HEAD/src/Oro/Bundle/CustomerBundle) — The public customer portal models customers and their individual users.
- [Negotiated quotes · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/RFPBundle) — The public bundle implements requests for proposals alongside the quote model.
- [Buyer-specific pricing · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle) — The pricing bundle provides price lists and customer pricing.

**Medusa**

- [Company accounts · Lab](https://docs.medusajs.com/resources/recipes/b2b) — The B2B recipe describes building company structures with modules and custom data.
- [Negotiated quotes · Lab](https://docs.medusajs.com/resources/examples/guides/quote-management) — An implementation guide supplies custom models and workflows.
- [Buyer-specific pricing · Core‡](https://docs.medusajs.com/resources/recipes/b2b) — Price lists can target a customer group.

**Vendure**

- [Company accounts · Paid](https://docs.vendure.io/capabilities/company-accounts) — Company accounts and scoped memberships are offered in Vendure’s paid plans.
- [Negotiated quotes · Paid](https://docs.vendure.io/current/guides/capabilities/quote-requests) — The commercial B2B offering supports quote requests.
- [Order approvals · Paid](https://docs.vendure.io/capabilities/order-approvals) — Paid B2B plans support approval rules for company orders.
- [Buyer-specific pricing · Paid](https://docs.vendure.io/capabilities/contract-pricing) — Contract pricing is listed under the paid B2B offering.

**Sylius**

- [Company accounts · Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/) — Sylius B2B Suite adds organizations and delegated administration.
- [Negotiated quotes · Paid](https://sylius.com/blog/news/requests-for-quotation-rfq/) — RFQ is a module of Sylius Plus.
- [Order approvals · Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/) — B2B Suite 4.0 adds order approval rules.
- [Buyer-specific pricing · Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/) — B2B Suite offers price lists per organization.

**Spree**

- [Company accounts · Core](https://spreecommerce.org/docs/developer/core-concepts/companies) — Spree core models companies, contacts and locations.
- [Order approvals · Paid](https://github.com/spree/spree) — The Enterprise edition adds role-based approval chains.
- [Buyer-specific pricing · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/pricing.mdx) — Price lists include group and quantity rules.

</details>

**Procurement example** · A company wants several buyers to negotiate prices and a manager to approve the order. [Spree](https://github.com/spree/spree) publishes company accounts and price lists in its public project, with approval workflows in Enterprise. [Oro](https://github.com/oroinc/orocommerce) publishes the request and quote models. [Adobe B2B](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction) belongs to Adobe Commerce. Its paid features are marked separately from Magento Open Source.

Approvals require review by someone at the buying company. [WooCommerce merchant approval](https://woocommerce.com/products/order-approval-for-woocommerce/) covers the seller’s review. [Saleor’s B2B overview](https://saleor.io/solutions/b2b-commerce) outlines possible workflows without specifying an implementation for these four criteria.

Group pricing is marked separately from negotiated account prices. Shopware core can match a [customer group](https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Checkout/Customer/Rule/CustomerGroupRule.php). Its dedicated [customer-specific pricing](https://docs.shopware.com/en/shopware-6/features/shopware-beyond/customer-specific-pricing/) requires Beyond.

<a id="scale"></a>

## 04 · Scalability

| Platform | Async jobs | Cache | External search | Job infrastructure |
| --- | --- | --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/MessageQueue "Symfony message queue") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/Adapter/Cache "HTTP and application cache") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Elasticsearch "Elasticsearch integration, additional infrastructure required") | [Messenger](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/MessageQueue "Symfony Messenger handlers and queue infrastructure.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/queue "WooCommerce queue integration") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/Caching/ObjectCache.php "Object cache abstraction") | [Add-on](https://www.elasticpress.io/features/ "ElasticPress offers WooCommerce product search through an external search index.") | [Scheduler](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/queue "The WooCommerce queue wraps Action Scheduler.") |
| [**Magento**](https://github.com/magento/magento2) | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/MessageQueue "Message queue module") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/PageCache "Full-page caching") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/OpenSearch "OpenSearch integration") | [Consumers](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/MessageQueue "Message queue consumers process jobs.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | — | [Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/cache "Configured cache adapters") | [Add-on](https://addons.prestashop.com/es/busquedas-filtros/30818-doofinder-search-discovery.html "The Doofinder integration connects the shop to a hosted search service. Verify plan and module compatibility.") | [Host cron](https://help-center.prestashop.com/hc/en-us/articles/16271958357394-Manage-scheduled-tasks-cronjobs "PrestaShop documents user crontab setup on the host. This schedules tasks and does not establish a built-in queue worker.") |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/queue.php "Laravel queue connections") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/cache.php "Laravel cache configuration") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/elasticsearch.php "Elasticsearch configuration") | [Laravel](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/queue.php "Select and configure a queue connection.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Async "Asynchronous price processing") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Cache "Pricing cache") | [Paid](https://doc.oroinc.com/bundles/platform/ElasticSearchBundle/ "Elasticsearch is documented for the Enterprise edition.") | [Oro MQ](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Async "Asynchronous consumers handle pricing work.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/workflow-engine-redis "Redis-backed workflow engine") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/cache-redis "Redis cache module") | [Add-on](https://medusajs.com/blog/meilisearch-integration "Meilisearch integration. Check version compatibility.") | [Redis](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/workflow-engine-redis "A Redis-backed engine runs distributed workflows.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/celeryconf.py "Celery configuration") | [Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/core/utils/cache.py "Cache helpers") | [Add-on](https://apps.saleor.io/apps/search "The Search app synchronizes products to Algolia.") | [Celery](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/celeryconf.py "Configure Celery workers and task routing.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/job-queue "Job queue package") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/cache "Configurable cache") | [Add-on](https://docs.vendure.io/current/community-plugins/elasticsearch-plugin "Elasticsearch community plugin.") | [Worker](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/worker "Vendure provides a dedicated worker process.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/CoreBundle/Resources/config/app/messenger.yaml "Messenger routing, asynchronous transport requires configuration") | — | [Add-on](https://addons.sylius.com/en_US/products/bitbag-elasticsearch-plugin "BitBag Elasticsearch plugin.") | [Messenger](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/CoreBundle/Resources/config/app/messenger.yaml "Configure Symfony Messenger and its transports.") |
| [**Spree**](https://github.com/spree/spree) | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/background_jobs.mdx "Rails background jobs") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/caching.mdx "Rails caching guidance") | [Add-on](https://spreecommerce.org/ecommerce-site-search-meilisearch/ "Spree describes a separate Meilisearch integration.") | [Rails jobs](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/background_jobs.mdx "The deployment guide details the worker setup.") |

<details><summary>Implementation notes and sources</summary>

**Shopware**

- [Background jobs · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/MessageQueue) — Symfony message queue
- [Cache layer · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/Adapter/Cache) — HTTP and application cache
- [External search index · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Elasticsearch) — Elasticsearch integration, additional infrastructure required
- [Background processing](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/MessageQueue) — Symfony Messenger handlers and queue infrastructure.

**WooCommerce**

- [Background jobs · Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/queue) — WooCommerce queue integration
- [Cache layer · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/Caching/ObjectCache.php) — Object cache abstraction
- [External search index · Add-on](https://www.elasticpress.io/features/) — ElasticPress offers WooCommerce product search through an external search index.
- [Background processing](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/queue) — The WooCommerce queue wraps Action Scheduler.

**Magento**

- [Background jobs · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/MessageQueue) — Message queue module
- [Cache layer · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/PageCache) — Full-page caching
- [External search index · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/OpenSearch) — OpenSearch integration
- [Background processing](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/MessageQueue) — Message queue consumers process jobs.

**PrestaShop**

- [Cache layer · Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/cache) — Configured cache adapters
- [External search index · Add-on](https://addons.prestashop.com/es/busquedas-filtros/30818-doofinder-search-discovery.html) — The Doofinder integration connects the shop to a hosted search service. Verify plan and module compatibility.
- [Background processing](https://help-center.prestashop.com/hc/en-us/articles/16271958357394-Manage-scheduled-tasks-cronjobs) — PrestaShop documents user crontab setup on the host. This schedules tasks and does not establish a built-in queue worker.

**Bagisto**

- [Background jobs · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/queue.php) — Laravel queue connections
- [Cache layer · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/cache.php) — Laravel cache configuration
- [External search index · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/elasticsearch.php) — Elasticsearch configuration
- [Background processing](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/queue.php) — Select and configure a queue connection.

**OroCommerce**

- [Background jobs · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Async) — Asynchronous price processing
- [Cache layer · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Cache) — Pricing cache
- [External search index · Paid](https://doc.oroinc.com/bundles/platform/ElasticSearchBundle/) — Elasticsearch is documented for the Enterprise edition.
- [Background processing](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Async) — Asynchronous consumers handle pricing work.

**Medusa**

- [Background jobs · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/workflow-engine-redis) — Redis-backed workflow engine
- [Cache layer · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/cache-redis) — Redis cache module
- [External search index · Add-on](https://medusajs.com/blog/meilisearch-integration) — Meilisearch integration. Check version compatibility.
- [Background processing](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/workflow-engine-redis) — A Redis-backed engine runs distributed workflows.

**Saleor**

- [Background jobs · Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/celeryconf.py) — Celery configuration
- [Cache layer · Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/core/utils/cache.py) — Cache helpers
- [External search index · Add-on](https://apps.saleor.io/apps/search) — The Search app synchronizes products to Algolia.
- [Background processing](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/celeryconf.py) — Configure Celery workers and task routing.

**Vendure**

- [Background jobs · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/job-queue) — Job queue package
- [Cache layer · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/cache) — Configurable cache
- [External search index · Add-on](https://docs.vendure.io/current/community-plugins/elasticsearch-plugin) — Elasticsearch community plugin.
- [Background processing](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/worker) — Vendure provides a dedicated worker process.

**Sylius**

- [Background jobs · Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/CoreBundle/Resources/config/app/messenger.yaml) — Messenger routing, asynchronous transport requires configuration
- [External search index · Add-on](https://addons.sylius.com/en_US/products/bitbag-elasticsearch-plugin) — BitBag Elasticsearch plugin.
- [Background processing](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/CoreBundle/Resources/config/app/messenger.yaml) — Configure Symfony Messenger and its transports.

**Spree**

- [Background jobs · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/background_jobs.mdx) — Rails background jobs
- [Cache layer · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/caching.mdx) — Rails caching guidance
- [External search index · Add-on](https://spreecommerce.org/ecommerce-site-search-meilisearch/) — Spree describes a separate Meilisearch integration.
- [Background processing](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/background_jobs.mdx) — The deployment guide details the worker setup.

</details>

PrestaShop [retired its webcron service](https://cron.prestashop.com/) in December 2025. Host cron schedules tasks at intervals. A separate worker can process a backlog while the shop serves requests. External search can move queries off the transactional database. Each introduces its own operating cost.

**No throughput ranking.** Requests per second depend on product count, pricing rules, cache state, write volume, hardware and latency targets. These rows document mechanisms. No common load test was performed.

<a id="maintenance"></a>

## 05 · Maintenance

![Default branch commits over 30 and 90 days. The darker segment is included in the 90-day total.](assets/activity.svg)

| Platform | 30 days | 90 days | Last commit | GitHub release | Published |
| --- | --- | --- | --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [534](https://github.com/shopware/shopware/commits/4876df234df6a2ba17af686563162394aaccffb7?since=2026-11-20T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "534 commits on trunk in the 30 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [1,519](https://github.com/shopware/shopware/commits/4876df234df6a2ba17af686563162394aaccffb7?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "1519 commits on trunk in the 90 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 19, 2026](https://github.com/shopware/shopware/commit/4876df234df6a2ba17af686563162394aaccffb7 "The latest commit on trunk as of the snapshot. Includes work by automation.") | [v6.7.17.1](https://github.com/shopware/shopware/releases/tag/v6.7.17.1 "GitHub marked v6.7.17.1 as latest, published Dec 15, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 15, 2026](https://github.com/shopware/shopware/releases/tag/v6.7.17.1 "GitHub marked v6.7.17.1 as latest, published Dec 15, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [649](https://github.com/woocommerce/woocommerce/commits/a18ba0148e11d217e8a1dbbd2f665a0d58ce1a42?since=2026-11-20T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "649 commits on trunk in the 30 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [1,916](https://github.com/woocommerce/woocommerce/commits/a18ba0148e11d217e8a1dbbd2f665a0d58ce1a42?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "1916 commits on trunk in the 90 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 19, 2026](https://github.com/woocommerce/woocommerce/commit/a18ba0148e11d217e8a1dbbd2f665a0d58ce1a42 "The latest commit on trunk as of the snapshot. Includes work by automation.") | [11.4.1](https://github.com/woocommerce/woocommerce/releases/tag/11.4.1 "GitHub marked 11.4.1 as latest, published Dec 17, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 17, 2026](https://github.com/woocommerce/woocommerce/releases/tag/11.4.1 "GitHub marked 11.4.1 as latest, published Dec 17, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Magento**](https://github.com/magento/magento2) | [154](https://github.com/magento/magento2/commits/8a698c4f04050078bc73ee03877dc550e8522191?since=2026-11-20T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "154 commits on 2.4-develop in the 30 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [697](https://github.com/magento/magento2/commits/8a698c4f04050078bc73ee03877dc550e8522191?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "697 commits on 2.4-develop in the 90 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 17, 2026](https://github.com/magento/magento2/commit/8a698c4f04050078bc73ee03877dc550e8522191 "The latest commit on 2.4-develop as of the snapshot. Includes work by automation.") | [2.4.10-alpha1](https://github.com/magento/magento2/releases/tag/2.4.10-alpha1 "GitHub marked 2.4.10-alpha1 as latest, published Oct 13, 2026. This can differ from the latest stable package. Verify the release channel.") | [Oct 13, 2026](https://github.com/magento/magento2/releases/tag/2.4.10-alpha1 "GitHub marked 2.4.10-alpha1 as latest, published Oct 13, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [401](https://github.com/PrestaShop/PrestaShop/commits/3650393c0613654d26c93c45946b8a7ed4bf35c7?since=2026-11-20T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "401 commits on develop in the 30 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [1,030](https://github.com/PrestaShop/PrestaShop/commits/3650393c0613654d26c93c45946b8a7ed4bf35c7?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "1030 commits on develop in the 90 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 18, 2026](https://github.com/PrestaShop/PrestaShop/commit/3650393c0613654d26c93c45946b8a7ed4bf35c7 "The latest commit on develop as of the snapshot. Includes work by automation.") | [9.2.2](https://github.com/PrestaShop/PrestaShop/releases/tag/9.2.2 "GitHub marked 9.2.2 as latest, published Dec 17, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 17, 2026](https://github.com/PrestaShop/PrestaShop/releases/tag/9.2.2 "GitHub marked 9.2.2 as latest, published Dec 17, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [288](https://github.com/bagisto/bagisto/commits/ed750b027188ffe736631a3964adef07be18935b?since=2026-11-20T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "288 commits on 2.5 in the 30 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [705](https://github.com/bagisto/bagisto/commits/ed750b027188ffe736631a3964adef07be18935b?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "705 commits on 2.5 in the 90 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 19, 2026](https://github.com/bagisto/bagisto/commit/ed750b027188ffe736631a3964adef07be18935b "The latest commit on 2.5 as of the snapshot. Includes work by automation.") | [v2.5.2](https://github.com/bagisto/bagisto/releases/tag/v2.5.2 "GitHub marked v2.5.2 as latest, published Nov 18, 2026. This can differ from the latest stable package. Verify the release channel.") | [Nov 18, 2026](https://github.com/bagisto/bagisto/releases/tag/v2.5.2 "GitHub marked v2.5.2 as latest, published Nov 18, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [0](https://github.com/oroinc/orocommerce/commits/d2bd80628244d6f98592435b4f2eede1bd6024a6?since=2026-11-20T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "0 commits on master in the 30 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [56](https://github.com/oroinc/orocommerce/commits/d2bd80628244d6f98592435b4f2eede1bd6024a6?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "56 commits on master in the 90 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Oct 30, 2026](https://github.com/oroinc/orocommerce/commit/d2bd80628244d6f98592435b4f2eede1bd6024a6 "The latest commit on master as of the snapshot. Includes work by automation.") | [1.2.0](https://github.com/oroinc/orocommerce/releases/tag/1.2.0 "GitHub marked 1.2.0 as latest, published May 31, 2017. This can differ from the latest stable package. Verify the release channel.") | [May 31, 2017](https://github.com/oroinc/orocommerce/releases/tag/1.2.0 "GitHub marked 1.2.0 as latest, published May 31, 2017. This can differ from the latest stable package. Verify the release channel.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [325](https://github.com/medusajs/medusa/commits/2f8579b67864da49ca9d0e5fbaf3510b5ce01315?since=2026-11-20T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "325 commits on develop in the 30 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [904](https://github.com/medusajs/medusa/commits/2f8579b67864da49ca9d0e5fbaf3510b5ce01315?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "904 commits on develop in the 90 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 18, 2026](https://github.com/medusajs/medusa/commit/2f8579b67864da49ca9d0e5fbaf3510b5ce01315 "The latest commit on develop as of the snapshot. Includes work by automation.") | [v2.25.0](https://github.com/medusajs/medusa/releases/tag/v2.25.0 "GitHub marked v2.25.0 as latest, published Dec 18, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 18, 2026](https://github.com/medusajs/medusa/releases/tag/v2.25.0 "GitHub marked v2.25.0 as latest, published Dec 18, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Saleor**](https://github.com/saleor/saleor) | [23](https://github.com/saleor/saleor/commits/32422bc0e03eb6f099eaa327feba817a6a549190?since=2026-11-20T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "23 commits on main in the 30 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [87](https://github.com/saleor/saleor/commits/32422bc0e03eb6f099eaa327feba817a6a549190?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "87 commits on main in the 90 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 18, 2026](https://github.com/saleor/saleor/commit/32422bc0e03eb6f099eaa327feba817a6a549190 "The latest commit on main as of the snapshot. Includes work by automation.") | [3.23.56](https://github.com/saleor/saleor/releases/tag/3.23.56 "GitHub marked 3.23.56 as latest, published Dec 18, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 18, 2026](https://github.com/saleor/saleor/releases/tag/3.23.56 "GitHub marked 3.23.56 as latest, published Dec 18, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [163](https://github.com/vendurehq/vendure/commits/24ae6389744fa492dcf92155717f3076898508f9?since=2026-11-20T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "163 commits on master in the 30 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [725](https://github.com/vendurehq/vendure/commits/24ae6389744fa492dcf92155717f3076898508f9?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "725 commits on master in the 90 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 18, 2026](https://github.com/vendurehq/vendure/commit/24ae6389744fa492dcf92155717f3076898508f9 "The latest commit on master as of the snapshot. Includes work by automation.") | [v3.9.0](https://github.com/vendurehq/vendure/releases/tag/v3.9.0 "GitHub marked v3.9.0 as latest, published Dec 18, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 18, 2026](https://github.com/vendurehq/vendure/releases/tag/v3.9.0 "GitHub marked v3.9.0 as latest, published Dec 18, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [75](https://github.com/Sylius/Sylius/commits/78d961deb6053046e9859a35ff8a84595a3ae169?since=2026-11-20T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "75 commits on 2.3 in the 30 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [318](https://github.com/Sylius/Sylius/commits/78d961deb6053046e9859a35ff8a84595a3ae169?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "318 commits on 2.3 in the 90 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 17, 2026](https://github.com/Sylius/Sylius/commit/78d961deb6053046e9859a35ff8a84595a3ae169 "The latest commit on 2.3 as of the snapshot. Includes work by automation.") | [v2.3.5](https://github.com/Sylius/Sylius/releases/tag/v2.3.5 "GitHub marked v2.3.5 as latest, published Dec 17, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 17, 2026](https://github.com/Sylius/Sylius/releases/tag/v2.3.5 "GitHub marked v2.3.5 as latest, published Dec 17, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Spree**](https://github.com/spree/spree) | [838](https://github.com/spree/spree/commits/0ed5cf5db24abac4262e38a3ffd971f91be95d9c?since=2026-11-20T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "838 commits on main in the 30 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [1,775](https://github.com/spree/spree/commits/0ed5cf5db24abac4262e38a3ffd971f91be95d9c?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "1775 commits on main in the 90 days ending Dec 20, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 20, 2026](https://github.com/spree/spree/commit/0ed5cf5db24abac4262e38a3ffd971f91be95d9c "The latest commit on main as of the snapshot. Includes work by automation.") | [v6.1.1](https://github.com/spree/spree/releases/tag/v6.1.1 "GitHub marked v6.1.1 as latest, published Dec 16, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 16, 2026](https://github.com/spree/spree/releases/tag/v6.1.1 "GitHub marked v6.1.1 as latest, published Dec 16, 2026. This can differ from the latest stable package. Verify the release channel.") |

The GitHub refresh is scheduled for Mondays. The selected branch includes merges and automation. Repositories that squash changes, mirror other systems or publish in batches can look less busy. “GitHub release” means the release GitHub marks as latest, which may be older than a tag or include preview code.

<a id="company"></a>

## 06 · Company and analyst coverage

| Platform | Steward | Core license | Gartner 2026 | Commercial offer |
| --- | --- | --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [shopware AG](https://www.shopware.com/en/ "shopware AG · Shopware. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [MIT](https://github.com/shopware/shopware/blob/4876df234df6a2ba17af686563162394aaccffb7/LICENSE "MIT covers the core. Paid plans and extensions may have different terms.") | [Visionary](https://www.shopware.com/en/gartner-magic-quadrant/ "Shopware was positioned as a Visionary. This is a vendor assessment covering its commercial offering.") | [Plans](https://www.shopware.com/en/products/b2b-components/ "Eligible plans include B2B Components.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Automattic](https://woocommerce.com/about/ "Automattic · WooCommerce. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [GPL-2.0](https://github.com/woocommerce/woocommerce/blob/a18ba0148e11d217e8a1dbbd2f665a0d58ce1a42/license.txt "Check the license file for the exact terms of the public code.") | [Niche Player](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "WooCommerce was positioned as a Niche Player. The vendor assessment covers more than the public codebase.") | [Extensions](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/ "The marketplace sells B2B extensions.") |
| [**Magento**](https://github.com/magento/magento2) | [Adobe](https://experienceleague.adobe.com/en/docs/commerce-operations/release/packages/magento-open-source "Adobe · Magento. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [OSL-3.0](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/LICENSE.txt "Check the license file for the exact terms of the public code.") | [Adobe · Leader¹](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Adobe is a Leader. This is the vendor position for Adobe Commerce. Magento Open Source has no separate position.") | [Commerce](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction "Adobe Commerce B2B is separate from Magento Open Source.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [PrestaShop](https://prestashop.com/ "PrestaShop · PrestaShop. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [OSL-3.0](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/LICENSE.md "OSL covers core. Modules may use AFL-3.0.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Modules](https://addons.prestashop.com/ "The Addons store lists paid modules.") |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Webkul](https://bagisto.com/en/ "Webkul · Bagisto. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [MIT](https://github.com/bagisto/bagisto/blob/ed750b027188ffe736631a3964adef07be18935b/LICENSE "Check the license file for the exact terms of the public code.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Services](https://bagisto.com/en/services/ "Consulting and implementation services.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Oro Inc.](https://oroinc.com/ "Oro Inc. · OroCommerce. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [OSL-3.0](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/LICENSE "The public commerce bundles are tracked here. Enterprise bundles are separate.") | [Niche Player](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Oro was positioned as a Niche Player. The vendor assessment covers more than the public codebase.") | [Enterprise](https://oroinc.com/b2b-ecommerce/orocommerce-pricing/ "Oro offers commercial editions alongside the public bundles.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Medusa](https://medusajs.com/ "Medusa · Medusa. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [MIT](https://github.com/medusajs/medusa/blob/2f8579b67864da49ca9d0e5fbaf3510b5ce01315/LICENSE "MIT covers core. Enterprise materials have separate terms.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Cloud](https://github.com/medusajs/medusa-mcp-plugin "Medusa Cloud provides managed environments and a hosted MCP connector.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Saleor Commerce](https://saleor.io/ "Saleor Commerce · Saleor. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [BSD-3-Clause](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/LICENSE "Check the license file for the exact terms of the public code.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Cloud](https://saleor.io/pricing "Saleor offers hosted infrastructure and support.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Vendure GmbH](https://vendure.io/ "Vendure GmbH · Vendure. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [GPL-3.0](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/LICENSE.md "GPLv3 covers Community Edition. A commercial option is also offered.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Plans](https://vendure.io/pricing "Commercial plans add B2B functionality.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Sylius](https://sylius.com/ "Sylius · Sylius. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [MIT](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/LICENSE "Check the license file for the exact terms of the public code.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Plus](https://sylius.com/plus/ "Sylius Plus adds commercial modules.") |
| [**Spree**](https://github.com/spree/spree) | [Vendo](https://spreecommerce.org/ "Vendo · Spree. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [BSD-3-Clause](https://github.com/spree/spree/blob/0ed5cf5db24abac4262e38a3ffd971f91be95d9c/LICENSE "BSD covers the public core. Enterprise features are licensed separately.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Enterprise](https://github.com/spree/spree "Enterprise adds approvals, support and connectors.") |

<details><summary>Implementation notes and sources</summary>

**Shopware**

- [Company behind the project](https://www.shopware.com/en/) — shopware AG · Shopware. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.shopware.com/en/gartner-magic-quadrant/) — Shopware was positioned as a Visionary. This is a vendor assessment covering its commercial offering.
- [Commercial offering](https://www.shopware.com/en/products/b2b-components/) — Eligible plans include B2B Components.

**WooCommerce**

- [Company behind the project](https://woocommerce.com/about/) — Automattic · WooCommerce. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — WooCommerce was positioned as a Niche Player. The vendor assessment covers more than the public codebase.
- [Commercial offering](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/) — The marketplace sells B2B extensions.

**Magento**

- [Company behind the project](https://experienceleague.adobe.com/en/docs/commerce-operations/release/packages/magento-open-source) — Adobe · Magento. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Adobe is a Leader. This is the vendor position for Adobe Commerce. Magento Open Source has no separate position.
- [Commercial offering](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction) — Adobe Commerce B2B is separate from Magento Open Source.

**PrestaShop**

- [Company behind the project](https://prestashop.com/) — PrestaShop · PrestaShop. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://addons.prestashop.com/) — The Addons store lists paid modules.

**Bagisto**

- [Company behind the project](https://bagisto.com/en/) — Webkul · Bagisto. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://bagisto.com/en/services/) — Consulting and implementation services.

**OroCommerce**

- [Company behind the project](https://oroinc.com/) — Oro Inc. · OroCommerce. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Oro was positioned as a Niche Player. The vendor assessment covers more than the public codebase.
- [Commercial offering](https://oroinc.com/b2b-ecommerce/orocommerce-pricing/) — Oro offers commercial editions alongside the public bundles.

**Medusa**

- [Company behind the project](https://medusajs.com/) — Medusa · Medusa. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://github.com/medusajs/medusa-mcp-plugin) — Medusa Cloud provides managed environments and a hosted MCP connector.

**Saleor**

- [Company behind the project](https://saleor.io/) — Saleor Commerce · Saleor. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://saleor.io/pricing) — Saleor offers hosted infrastructure and support.

**Vendure**

- [Company behind the project](https://vendure.io/) — Vendure GmbH · Vendure. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://vendure.io/pricing) — Commercial plans add B2B functionality.

**Sylius**

- [Company behind the project](https://sylius.com/) — Sylius · Sylius. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://sylius.com/plus/) — Sylius Plus adds commercial modules.

**Spree**

- [Company behind the project](https://spreecommerce.org/) — Vendo · Spree. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://github.com/spree/spree) — Enterprise adds approvals, support and connectors.

</details>

¹ **Scope matters.** The [Gartner® Magic Quadrant™ for Digital Commerce Platforms](https://www.gartner.com/en/documents/8518677) dated October 19, 2026 covers vendors. The [public position summary](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) describes Adobe as a Leader. Magento Open Source has no separate placement. “Not listed” means absent from the 14 placements in that summary. It is not a negative assessment or a statement about honorable mentions.

The steward column names the project team or sponsor. License labels describe the public core. Check [Medusa’s enterprise exclusions](https://github.com/medusajs/medusa/blob/HEAD/LICENSE), [Vendure’s dual license](https://github.com/vendurehq/vendure/blob/HEAD/LICENSE.md) and [PrestaShop’s module terms](https://github.com/PrestaShop/PrestaShop/blob/HEAD/LICENSE.md) when evaluating an edition.

<a id="community"></a>

## 07 · Community

| Platform | Stars | Forks | PR authors¹ | Community |
| --- | --- | --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [3,491](https://github.com/shopware/shopware/stargazers "Stars on the public repository at the snapshot date. Installation counts can differ.") | [1,230](https://github.com/shopware/shopware/forks "GitHub fork count at the snapshot date.") | [33](https://github.com/shopware/shopware/pulls?q=is%3Apr+is%3Amerged+sort%3Aupdated-desc "Distinct GitHub user accounts on PRs merged within 90 days among the 100 most recently updated merged PRs sampled. Bot accounts identified by GitHub are excluded. This is a lower bound.") | [Discord](https://chat.shopware.com/ "Shopware community chat.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [10,641](https://github.com/woocommerce/woocommerce/stargazers "Stars on the public repository at the snapshot date. Installation counts can differ.") | [10,674](https://github.com/woocommerce/woocommerce/forks "GitHub fork count at the snapshot date.") | [33](https://github.com/woocommerce/woocommerce/pulls?q=is%3Apr+is%3Amerged+sort%3Aupdated-desc "Distinct GitHub user accounts on PRs merged within 90 days among the 100 most recently updated merged PRs sampled. Bot accounts identified by GitHub are excluded. This is a lower bound.") | [Forum](https://wordpress.org/support/plugin/woocommerce/ "WooCommerce support on WordPress.org.") |
| [**Magento**](https://github.com/magento/magento2) | [12,248](https://github.com/magento/magento2/stargazers "Stars on the public repository at the snapshot date. Installation counts can differ.") | [9,354](https://github.com/magento/magento2/forks "GitHub fork count at the snapshot date.") | [19](https://github.com/magento/magento2/pulls?q=is%3Apr+is%3Amerged+sort%3Aupdated-desc "Distinct GitHub user accounts on PRs merged within 90 days among the 100 most recently updated merged PRs sampled. Bot accounts identified by GitHub are excluded. This is a lower bound.") | [Slack](https://github.com/magento/magento2/wiki/Slack-Channels "Magento Community Engineering Slack channels for contributors.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [9,283](https://github.com/PrestaShop/PrestaShop/stargazers "Stars on the public repository at the snapshot date. Installation counts can differ.") | [5,066](https://github.com/PrestaShop/PrestaShop/forks "GitHub fork count at the snapshot date.") | [20](https://github.com/PrestaShop/PrestaShop/pulls?q=is%3Apr+is%3Amerged+sort%3Aupdated-desc "Distinct GitHub user accounts on PRs merged within 90 days among the 100 most recently updated merged PRs sampled. Bot accounts identified by GitHub are excluded. This is a lower bound.") | [Slack](https://www.prestashop-project.org/slack/ "PrestaShop project Slack.") |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [28,575](https://github.com/bagisto/bagisto/stargazers "Stars on the public repository at the snapshot date. Installation counts can differ.") | [3,435](https://github.com/bagisto/bagisto/forks "GitHub fork count at the snapshot date.") | [22](https://github.com/bagisto/bagisto/pulls?q=is%3Apr+is%3Amerged+sort%3Aupdated-desc "Distinct GitHub user accounts on PRs merged within 90 days among the 100 most recently updated merged PRs sampled. Bot accounts identified by GitHub are excluded. This is a lower bound.") | [Forum](https://forums.bagisto.com/ "Bagisto community forum.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [212](https://github.com/oroinc/orocommerce/stargazers "Stars on the public repository at the snapshot date. Installation counts can differ.") | [93](https://github.com/oroinc/orocommerce/forks "GitHub fork count at the snapshot date.") | [0](https://github.com/oroinc/orocommerce/pulls?q=is%3Apr+is%3Amerged+sort%3Aupdated-desc "Distinct GitHub user accounts on PRs merged within 90 days among the 3 most recently updated merged PRs sampled. Bot accounts identified by GitHub are excluded. This is a lower bound.") | [GitHub](https://github.com/oroinc/orocommerce "Public source and contributions.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [37,782](https://github.com/medusajs/medusa/stargazers "Stars on the public repository at the snapshot date. Installation counts can differ.") | [5,650](https://github.com/medusajs/medusa/forks "GitHub fork count at the snapshot date.") | [13](https://github.com/medusajs/medusa/pulls?q=is%3Apr+is%3Amerged+sort%3Aupdated-desc "Distinct GitHub user accounts on PRs merged within 90 days among the 100 most recently updated merged PRs sampled. Bot accounts identified by GitHub are excluded. This is a lower bound.") | [Discord](https://discord.gg/medusajs "Medusa developer chat.") |
| [**Saleor**](https://github.com/saleor/saleor) | [23,675](https://github.com/saleor/saleor/stargazers "Stars on the public repository at the snapshot date. Installation counts can differ.") | [6,245](https://github.com/saleor/saleor/forks "GitHub fork count at the snapshot date.") | [8](https://github.com/saleor/saleor/pulls?q=is%3Apr+is%3Amerged+sort%3Aupdated-desc "Distinct GitHub user accounts on PRs merged within 90 days among the 100 most recently updated merged PRs sampled. Bot accounts identified by GitHub are excluded. This is a lower bound.") | [Discord](https://saleor.io/discord "Saleor developer chat.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [8,662](https://github.com/vendurehq/vendure/stargazers "Stars on the public repository at the snapshot date. Installation counts can differ.") | [1,590](https://github.com/vendurehq/vendure/forks "GitHub fork count at the snapshot date.") | [6](https://github.com/vendurehq/vendure/pulls?q=is%3Apr+is%3Amerged+sort%3Aupdated-desc "Distinct GitHub user accounts on PRs merged within 90 days among the 100 most recently updated merged PRs sampled. Bot accounts identified by GitHub are excluded. This is a lower bound.") | [Discord](https://vendure.io/community "Vendure community.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [8,585](https://github.com/Sylius/Sylius/stargazers "Stars on the public repository at the snapshot date. Installation counts can differ.") | [2,174](https://github.com/Sylius/Sylius/forks "GitHub fork count at the snapshot date.") | [26](https://github.com/Sylius/Sylius/pulls?q=is%3Apr+is%3Amerged+sort%3Aupdated-desc "Distinct GitHub user accounts on PRs merged within 90 days among the 100 most recently updated merged PRs sampled. Bot accounts identified by GitHub are excluded. This is a lower bound.") | [Slack](https://sylius.com/slack/ "Sylius community Slack.") |
| [**Spree**](https://github.com/spree/spree) | [15,896](https://github.com/spree/spree/stargazers "Stars on the public repository at the snapshot date. Installation counts can differ.") | [5,330](https://github.com/spree/spree/forks "GitHub fork count at the snapshot date.") | [4](https://github.com/spree/spree/pulls?q=is%3Apr+is%3Amerged+sort%3Aupdated-desc "Distinct GitHub user accounts on PRs merged within 90 days among the 100 most recently updated merged PRs sampled. Bot accounts identified by GitHub are excluded. This is a lower bound.") | [Discord](https://discord.spreecommerce.org "Spree community chat.") |

<details><summary>Implementation notes and sources</summary>

**Shopware**

- [Community channel](https://chat.shopware.com/) — Shopware community chat.

**WooCommerce**

- [Community channel](https://wordpress.org/support/plugin/woocommerce/) — WooCommerce support on WordPress.org.

**Magento**

- [Community channel](https://github.com/magento/magento2/wiki/Slack-Channels) — Magento Community Engineering Slack channels for contributors.

**PrestaShop**

- [Community channel](https://www.prestashop-project.org/slack/) — PrestaShop project Slack.

**Bagisto**

- [Community channel](https://forums.bagisto.com/) — Bagisto community forum.

**OroCommerce**

- [Community channel](https://github.com/oroinc/orocommerce) — Public source and contributions.

**Medusa**

- [Community channel](https://discord.gg/medusajs) — Medusa developer chat.

**Saleor**

- [Community channel](https://saleor.io/discord) — Saleor developer chat.

**Vendure**

- [Community channel](https://vendure.io/community) — Vendure community.

**Sylius**

- [Community channel](https://sylius.com/slack/) — Sylius community Slack.

**Spree**

- [Community channel](https://discord.spreecommerce.org) — Spree community chat.

</details>

¹ Number of distinct GitHub user accounts on PRs merged within 90 days among each repository’s 100 most recently updated merged PRs. GitHub bot accounts are excluded. This is a sample. Stars measure interest. They reveal little about the number of active merchants.

Stars belong to a single repository. [Shopware 6 moved from shopware/platform](https://www.shopware.com/de/news/shopware-github-repository-will-move/) to shopware/shopware in 2023. [Shopware 5](https://github.com/shopware5/shopware) has its own history. The same account can star both. We report only the linked repository for each platform and never sum stars across repositories.

<a id="ecosystem"></a>

## 08 · Ecosystem

| Platform | Language | Framework | Catalog | Extension model |
| --- | --- | --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [PHP](https://github.com/shopware/shopware "Shopware 6 with sales channels, visual page design and native Admin and Store API MCP endpoints (experimental in 6.7).") | [Symfony](https://github.com/shopware/shopware "Shopware 6 with sales channels, visual page design and native Admin and Store API MCP endpoints (experimental in 6.7).") | [Store](https://store.shopware.com/en/ "Browse Shopware integrations. Check edition, price and version support with each maintainer.") | [Apps + plugins](https://developer.shopware.com/docs/guides/plugins/ "Manifest-based apps and PHP plugins.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [PHP](https://github.com/woocommerce/woocommerce "Add products, payments and shipping to a WordPress site.") | [WordPress](https://github.com/woocommerce/woocommerce "Add products, payments and shipping to a WordPress site.") | [Marketplace](https://woocommerce.com/products/ "Browse WooCommerce integrations. Check edition, price and version support with each maintainer.") | [Plugins](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce "WordPress plugins extend the store.") |
| [**Magento**](https://github.com/magento/magento2) | [PHP](https://github.com/magento/magento2 "Magento Open Source supports multiple store views, catalog rules and layered navigation.") | [Magento 2](https://github.com/magento/magento2 "Magento Open Source supports multiple store views, catalog rules and layered navigation.") | [Marketplace](https://commercemarketplace.adobe.com/ "Browse Magento integrations. Check edition, price and version support with each maintainer.") | [Modules](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento "Magento modules package functionality.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [PHP](https://github.com/PrestaShop/PrestaShop "Manage multiple shops from one back office and extend them with modules.") | [Symfony](https://github.com/PrestaShop/PrestaShop "Manage multiple shops from one back office and extend them with modules.") | [Addons](https://addons.prestashop.com/ "Browse PrestaShop integrations. Check edition, price and version support with each maintainer.") | [Modules](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/module "PrestaShop modules extend shop behavior.") |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [PHP](https://github.com/bagisto/bagisto "A Laravel shop with channels, inventory sources and a Vue administration interface.") | [Laravel](https://github.com/bagisto/bagisto "A Laravel shop with channels, inventory sources and a Vue administration interface.") | [Extensions](https://bagisto.com/en/extensions/ "Browse Bagisto integrations. Check edition, price and version support with each maintainer.") | [Packages](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul "Laravel packages compose the shop.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [PHP](https://github.com/oroinc/orocommerce "A B2B engine for company hierarchies, negotiated orders and custom pricing.") | [Symfony](https://github.com/oroinc/orocommerce "A B2B engine for company hierarchies, negotiated orders and custom pricing.") | [Extensions](https://extensions.oroinc.com/ "Browse OroCommerce integrations. Check edition, price and version support with each maintainer.") | [Bundles](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle "Symfony bundles group application features.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [TypeScript](https://github.com/medusajs/medusa "Compose a custom backend from modules for products, inventory, pricing and orders.") | [Node.js](https://github.com/medusajs/medusa "Compose a custom backend from modules for products, inventory, pricing and orders.") | [Integrations](https://medusajs.com/integrations/ "Browse Medusa integrations. Check edition, price and version support with each maintainer.") | [Modules](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules "Commerce modules and providers.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Python](https://github.com/saleor/saleor "A GraphQL commerce API with channels, warehouses and event-driven apps.") | [Django](https://github.com/saleor/saleor "A GraphQL commerce API with channels, warehouses and event-driven apps.") | [App Store](https://apps.saleor.io/ "Browse Saleor integrations. Check edition, price and version support with each maintainer.") | [Apps](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/app "Separate apps use GraphQL and webhooks.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [TypeScript](https://github.com/vendurehq/vendure "Extend the Shop and Admin GraphQL APIs with typed plugins.") | [NestJS](https://github.com/vendurehq/vendure "Extend the Shop and Admin GraphQL APIs with typed plugins.") | [Plugins](https://docs.vendure.io/plugins "Browse Vendure integrations. Check edition, price and version support with each maintainer.") | [Plugins](https://docs.vendure.io/current/framework/developer-guide/plugins "NestJS-based plugins extend Vendure.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [PHP](https://github.com/Sylius/Sylius "Assemble a custom storefront and checkout from Symfony components.") | [Symfony](https://github.com/Sylius/Sylius "Assemble a custom storefront and checkout from Symfony components.") | [Addons](https://addons.sylius.com/ "Browse Sylius integrations. Check edition, price and version support with each maintainer.") | [Bundles](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle "Symfony bundles and optional plugins.") |
| [**Spree**](https://github.com/spree/spree) | [Ruby](https://github.com/spree/spree "REST APIs and a Rails engine for direct sales, B2B stores and marketplaces.") | [Rails](https://github.com/spree/spree "REST APIs and a Rails engine for direct sales, B2B stores and marketplaces.") | [Integrations](https://spreecommerce.org/integrations/ "Browse Spree integrations. Check edition, price and version support with each maintainer.") | [Providers](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers "Rails extensions and provider packages.") |

<details><summary>Implementation notes and sources</summary>

**Shopware**

- [Extensions & apps](https://store.shopware.com/en/) — Browse Shopware integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://developer.shopware.com/docs/guides/plugins/) — Manifest-based apps and PHP plugins.

**WooCommerce**

- [Extensions & apps](https://woocommerce.com/products/) — Browse WooCommerce integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce) — WordPress plugins extend the store.

**Magento**

- [Extensions & apps](https://commercemarketplace.adobe.com/) — Browse Magento integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento) — Magento modules package functionality.

**PrestaShop**

- [Extensions & apps](https://addons.prestashop.com/) — Browse PrestaShop integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/module) — PrestaShop modules extend shop behavior.

**Bagisto**

- [Extensions & apps](https://bagisto.com/en/extensions/) — Browse Bagisto integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul) — Laravel packages compose the shop.

**OroCommerce**

- [Extensions & apps](https://extensions.oroinc.com/) — Browse OroCommerce integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle) — Symfony bundles group application features.

**Medusa**

- [Extensions & apps](https://medusajs.com/integrations/) — Browse Medusa integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules) — Commerce modules and providers.

**Saleor**

- [Extensions & apps](https://apps.saleor.io/) — Browse Saleor integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/app) — Separate apps use GraphQL and webhooks.

**Vendure**

- [Extensions & apps](https://docs.vendure.io/plugins) — Browse Vendure integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://docs.vendure.io/current/framework/developer-guide/plugins) — NestJS-based plugins extend Vendure.

**Sylius**

- [Extensions & apps](https://addons.sylius.com/) — Browse Sylius integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle) — Symfony bundles and optional plugins.

**Spree**

- [Extensions & apps](https://spreecommerce.org/integrations/) — Browse Spree integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers) — Rails extensions and provider packages.

</details>

The catalog link opens the relevant extension directory. The last column links to the mechanism developers use to extend the store. A catalog may include commercial modules or hosted services.

<a id="partners"></a>

## 09 · Partner agencies

| Platform | Partner directory | Example agency |
| --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [Agencies](https://www.shopware.com/en/partner/agencies/ "Agency directory with partner profiles.") | [Pixeleyes](https://www.shopware.com/en/partner/agencies/pixeleyes-gmbh/ "Agency profile in the Shopware directory.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Woo Partners](https://woocommerce.com/development-services/ "Woo reviews agency engineering and design.") | [Built Mighty](https://woocommerce.com/development-services/ "Example from the Woo Agency Partners page.") |
| [**Magento**](https://github.com/magento/magento2) | [Adobe](https://partners.adobe.com/s/directory/ "Adobe Solution Partner directory. Confirm Magento Open Source experience directly.") | [Lemundo](https://partners.adobe.com/s/directory/solution/lemundo "Adobe Solution Partner. Confirm edition support with the agency.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [Experts](https://experts.prestashop.com/ "Browse certified PrestaShop agencies.") | [Waynet](https://experts.prestashop.com/en/agencies/137-waynet "PrestaShop certified agency profile.") |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Solutions](https://bagisto.com/en/partners/ "The Solution Partners section lists implementers.") | [Synapse Code](https://bagisto.com/en/partners/ "Listed as a Bagisto solution partner.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Integrators](https://oroinc.com/partners/ "Oro distinguishes solution integrators from technology partners.") | [creativestyle](https://oroinc.com/partner/creativestyle/ "Oro implementation partner in Germany.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Experts](https://medusajs.com/experts "Medusa Experts lists project examples and regions.") | [Rigby](https://medusajs.com/experts "Agency profile with Medusa project references.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Agencies](https://saleor.io/partners "Filter agencies by language, market and service portfolio.") | [TRWK](https://saleor.io/partners/trieb-work "Headless commerce implementation agency.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Partners](https://vendure.io/partners "Browse vetted agencies and independent experts.") | [Haus](https://vendure.io/partners/haus "Vendure partner profile.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Partners](https://sylius.com/find-a-partner/ "Filter by country, partner type and certification.") | [BitBag](https://sylius.com/find-a-partner/ "Listed implementation partner.") |
| [**Spree**](https://github.com/spree/spree) | [Historical](https://spreecommerce.org/spree-partner-network-expert-e-commerce-developers-in-high-demand/ "Historical partner program announcement. A current vetted directory has not been verified.") | — |

<details><summary>Implementation notes and sources</summary>

**Shopware**

- [Agency finder](https://www.shopware.com/en/partner/agencies/) — Agency directory with partner profiles.
- [Example partner](https://www.shopware.com/en/partner/agencies/pixeleyes-gmbh/) — Agency profile in the Shopware directory.

**WooCommerce**

- [Agency finder](https://woocommerce.com/development-services/) — Woo reviews agency engineering and design.
- [Example partner](https://woocommerce.com/development-services/) — Example from the Woo Agency Partners page.

**Magento**

- [Agency finder](https://partners.adobe.com/s/directory/) — Adobe Solution Partner directory. Confirm Magento Open Source experience directly.
- [Example partner](https://partners.adobe.com/s/directory/solution/lemundo) — Adobe Solution Partner. Confirm edition support with the agency.

**PrestaShop**

- [Agency finder](https://experts.prestashop.com/) — Browse certified PrestaShop agencies.
- [Example partner](https://experts.prestashop.com/en/agencies/137-waynet) — PrestaShop certified agency profile.

**Bagisto**

- [Agency finder](https://bagisto.com/en/partners/) — The Solution Partners section lists implementers.
- [Example partner](https://bagisto.com/en/partners/) — Listed as a Bagisto solution partner.

**OroCommerce**

- [Agency finder](https://oroinc.com/partners/) — Oro distinguishes solution integrators from technology partners.
- [Example partner](https://oroinc.com/partner/creativestyle/) — Oro implementation partner in Germany.

**Medusa**

- [Agency finder](https://medusajs.com/experts) — Medusa Experts lists project examples and regions.
- [Example partner](https://medusajs.com/experts) — Agency profile with Medusa project references.

**Saleor**

- [Agency finder](https://saleor.io/partners) — Filter agencies by language, market and service portfolio.
- [Example partner](https://saleor.io/partners/trieb-work) — Headless commerce implementation agency.

**Vendure**

- [Agency finder](https://vendure.io/partners) — Browse vetted agencies and independent experts.
- [Example partner](https://vendure.io/partners/haus) — Vendure partner profile.

**Sylius**

- [Agency finder](https://sylius.com/find-a-partner/) — Filter by country, partner type and certification.
- [Example partner](https://sylius.com/find-a-partner/) — Listed implementation partner.

**Spree**

- [Agency finder](https://spreecommerce.org/spree-partner-network-expert-e-commerce-developers-in-high-demand/) — Historical partner program announcement. A current vetted directory has not been verified.

</details>

These examples illustrate where to find implementation help. Directory inclusion does not establish project fit. Adobe’s network covers commercial products too. For Spree the linked network announcement is historical.

<a id="integrations"></a>

## 10 · Integrations

| Platform | API example | Stripe | PayPal | Webhooks |
| --- | --- | --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [REST](https://developer.shopware.com/docs/concepts/api/ "Admin API and Store API for separate roles.") | [Add-on](https://store.shopware.com/de/strip58358613686f/stripe-payments-fuer-shopware-6-plugin.html "Stripe Payments for Shopware 6.") | [Add-on](https://github.com/shopware/SwagPayPal "Shopware PayPal extension.") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/Webhook "Framework webhook dispatcher") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [REST](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/docs/apis/rest-api "The REST API exposes management resources.") | [Add-on](https://github.com/woocommerce/woocommerce-gateway-stripe "Separate WooCommerce Stripe gateway.") | [Add-on](https://github.com/woocommerce/woocommerce-paypal-payments "PayPal Payments for WooCommerce.") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-webhook.php "Webhook resource") |
| [**Magento**](https://github.com/magento/magento2) | [GraphQL](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/GraphQl "Magento provides GraphQL alongside REST APIs.") | [Add-on](https://marketplace.stripe.com/apps/payments-for-magento-2 "Stripe module for Magento 2.") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Paypal "PayPal module in Magento Open Source.") | [Paid](https://developer.adobe.com/commerce/extensibility/webhooks/ "Adobe Commerce Webhooks make synchronous external calls. Only the commercial implementation is documented here.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [REST](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/admin-api "Admin API resources.") | [Add-on](https://addons.prestashop.com/en/payment-card-wallet/17856-stripe-payment-pro-sca-ready.html "Stripe Payments Pro module.") | [Add-on](https://github.com/PrestaShopCorp/ps_checkout/blob/6ad96d476be9043e664bb460fdb4afe4d58c946c/README.md "PrestaShop Checkout is the official module developed in partnership with PayPal.") | [Add-on](https://github.com/prestaalba/ps_webhooks "The ps_webhooks module maps PrestaShop actions to external target URLs.") |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [REST · add-on](https://github.com/bagisto/bagisto-api "REST endpoints are supplied by the separately installed Bagisto API package.") | [Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Stripe "A Stripe package is in the public source tree.") | [Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Paypal "PayPal package.") | [Add-on‡](https://github.com/usman-shamim/bagisto-automation/blob/816dad29d58fbe00b1ce3951304a393942b4d774/README.md "Bagisto Automation sends signed product update events with retries. The cited plugin documents a single event.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [REST](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Api "Product API resources in the public bundle.") | [Add-on](https://extensions.oroinc.com/orocommerce/extension/stripe-for-orocommerce/ "Stripe payment extension.") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PayPalBundle "PayPal bundle.") | [Core](https://doc.oroinc.com/bundles/platform/IntegrationBundle/webhooks/ "The public IntegrationBundle supports outbound HTTP POST notifications for configured topics.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [REST](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/medusa/src/api "Store and admin API routes.") | [Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/providers/payment-stripe/README.md "The provider is a dependency of @medusajs/medusa. Register it and configure Stripe credentials.") | [Add-on](https://github.com/amaster507/medusa-payment-paypal "Independent PayPal gateway for Medusa v2.") | [Agent callbacks‡](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The Finance District plugin sends callbacks to agents on order placement. This is specific to the integration.") |
| [**Saleor**](https://github.com/saleor/saleor) | [GraphQL](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/graphql "GraphQL queries and mutations.") | [Add-on](https://apps.saleor.io/apps/stripe "Saleor Commerce publishes a separate Stripe app. The older built-in Stripe plugin is deprecated.") | — | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/webhook "Webhook subscriptions") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [GraphQL](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/api "Separate Shop and Admin GraphQL APIs.") | [Add-on](https://docs.vendure.io/current/community-plugins/stripe-plugin "Community Stripe plugin.") | [Lab](https://github.com/hopatibo/vendure-paypal-checkout "Community example. Copy and register a custom PayPal Checkout handler in the server.") | [Add-on](https://vendure.io/blog/community-spotlight-webhook-plugin "Pinelab sends outgoing HTTP notifications in response to Vendure events.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [REST](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/ApiBundle "Sylius API Platform bundle.") | [Add-on](https://github.com/Sylius/StripePlugin "Stripe Checkout and Web Elements plugin.") | [Add-on](https://github.com/Sylius/PayPalPlugin "PayPal Commerce Platform plugin.") | [Add-on‡](https://github.com/emporiqa/sylius/blob/de0476ab62a4793bbe64968b7631238519a3e832/README.md "Emporiqa sends product updates and order completion notifications to its configured webhook URL.") |
| [**Spree**](https://github.com/spree/spree) | [REST](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/api "REST API engine.") | [Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers/stripe "New projects include the Stripe provider. Older projects can add the gem.") | [Add-on](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers/paypal "Install the spree_paypal_checkout gem from the public Spree repository.") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/webhooks.mdx "Webhook event documentation") |

<details><summary>Implementation notes and sources</summary>

**Shopware**

- [API style](https://developer.shopware.com/docs/concepts/api/) — Admin API and Store API for separate roles.
- [Stripe · Add-on](https://store.shopware.com/de/strip58358613686f/stripe-payments-fuer-shopware-6-plugin.html) — Stripe Payments for Shopware 6.
- [PayPal · Add-on](https://github.com/shopware/SwagPayPal) — Shopware PayPal extension.
- [Outbound webhooks · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/Webhook) — Framework webhook dispatcher

**WooCommerce**

- [API style](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/docs/apis/rest-api) — The REST API exposes management resources.
- [Stripe · Add-on](https://github.com/woocommerce/woocommerce-gateway-stripe) — Separate WooCommerce Stripe gateway.
- [PayPal · Add-on](https://github.com/woocommerce/woocommerce-paypal-payments) — PayPal Payments for WooCommerce.
- [Outbound webhooks · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-webhook.php) — Webhook resource

**Magento**

- [API style](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/GraphQl) — Magento provides GraphQL alongside REST APIs.
- [Stripe · Add-on](https://marketplace.stripe.com/apps/payments-for-magento-2) — Stripe module for Magento 2.
- [PayPal · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Paypal) — PayPal module in Magento Open Source.
- [Outbound webhooks · Paid](https://developer.adobe.com/commerce/extensibility/webhooks/) — Adobe Commerce Webhooks make synchronous external calls. Only the commercial implementation is documented here.

**PrestaShop**

- [API style](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/admin-api) — Admin API resources.
- [Stripe · Add-on](https://addons.prestashop.com/en/payment-card-wallet/17856-stripe-payment-pro-sca-ready.html) — Stripe Payments Pro module.
- [PayPal · Add-on](https://github.com/PrestaShopCorp/ps_checkout/blob/6ad96d476be9043e664bb460fdb4afe4d58c946c/README.md) — PrestaShop Checkout is the official module developed in partnership with PayPal.
- [Outbound webhooks · Add-on](https://github.com/prestaalba/ps_webhooks) — The ps_webhooks module maps PrestaShop actions to external target URLs.

**Bagisto**

- [API style](https://github.com/bagisto/bagisto-api) — REST endpoints are supplied by the separately installed Bagisto API package.
- [Stripe · Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Stripe) — A Stripe package is in the public source tree.
- [PayPal · Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Paypal) — PayPal package.
- [Outbound webhooks · Add-on‡](https://github.com/usman-shamim/bagisto-automation/blob/816dad29d58fbe00b1ce3951304a393942b4d774/README.md) — Bagisto Automation sends signed product update events with retries. The cited plugin documents a single event.

**OroCommerce**

- [API style](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Api) — Product API resources in the public bundle.
- [Stripe · Add-on](https://extensions.oroinc.com/orocommerce/extension/stripe-for-orocommerce/) — Stripe payment extension.
- [PayPal · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PayPalBundle) — PayPal bundle.
- [Outbound webhooks · Core](https://doc.oroinc.com/bundles/platform/IntegrationBundle/webhooks/) — The public IntegrationBundle supports outbound HTTP POST notifications for configured topics.

**Medusa**

- [API style](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/medusa/src/api) — Store and admin API routes.
- [Stripe · Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/providers/payment-stripe/README.md) — The provider is a dependency of @medusajs/medusa. Register it and configure Stripe credentials.
- [PayPal · Add-on](https://github.com/amaster507/medusa-payment-paypal) — Independent PayPal gateway for Medusa v2.
- [Outbound webhooks · Add-on‡](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce) — The Finance District plugin sends callbacks to agents on order placement. This is specific to the integration.

**Saleor**

- [API style](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/graphql) — GraphQL queries and mutations.
- [Stripe · Add-on](https://apps.saleor.io/apps/stripe) — Saleor Commerce publishes a separate Stripe app. The older built-in Stripe plugin is deprecated.
- [Outbound webhooks · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/webhook) — Webhook subscriptions

**Vendure**

- [API style](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/api) — Separate Shop and Admin GraphQL APIs.
- [Stripe · Add-on](https://docs.vendure.io/current/community-plugins/stripe-plugin) — Community Stripe plugin.
- [PayPal · Lab](https://github.com/hopatibo/vendure-paypal-checkout) — Community example. Copy and register a custom PayPal Checkout handler in the server.
- [Outbound webhooks · Add-on](https://vendure.io/blog/community-spotlight-webhook-plugin) — Pinelab sends outgoing HTTP notifications in response to Vendure events.

**Sylius**

- [API style](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/ApiBundle) — Sylius API Platform bundle.
- [Stripe · Add-on](https://github.com/Sylius/StripePlugin) — Stripe Checkout and Web Elements plugin.
- [PayPal · Add-on](https://github.com/Sylius/PayPalPlugin) — PayPal Commerce Platform plugin.
- [Outbound webhooks · Add-on‡](https://github.com/emporiqa/sylius/blob/de0476ab62a4793bbe64968b7631238519a3e832/README.md) — Emporiqa sends product updates and order completion notifications to its configured webhook URL.

**Spree**

- [API style](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/api) — REST API engine.
- [Stripe · Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers/stripe) — New projects include the Stripe provider. Older projects can add the gem.
- [PayPal · Add-on](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers/paypal) — Install the spree_paypal_checkout gem from the public Spree repository.
- [Outbound webhooks · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/webhooks.mdx) — Webhook event documentation

</details>

Each API cell shows one integration surface. The webhook column requires outbound delivery to an external URL. A connector limited to its own service or one event is marked ‡. In-process events alone do not qualify. Payment providers still require merchant accounts, region checks and credentials. Saleor [deprecated its built-in Stripe plugin](https://docs.saleor.io/developer/app-store/legacy-plugins/stripe) in favor of its app.

<a id="translations"></a>

## 11 · Translations and currencies

| Platform | Catalog | UI localization | Currencies | Locale resources¹ |
| --- | --- | --- | --- | --- |
| [**Shopware**](https://github.com/shopware/shopware) | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductTranslation "Product fields are stored per language.") | [Crowdin](https://github.com/shopware/translations "Translation files are synchronized from Crowdin.") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/System/Currency "Currency configuration") | [45 · Translation repository](https://github.com/shopware/translations/tree/49868666728ea0d009879dd4ea157faa0e0afa87/translations "Translation repository locale resources, including regional variants. File presence does not indicate translation completeness. ach-UG, af-ZA, ar-SA, bg-BG, bs-BA, ca-ES, cs-CZ, da-DK, de-AT, de-CH, de-DE, el-GR, en-GB, en-US, es-AR, es-ES, et-EE, fi-FI, fr-FR, hi-IN, hr-HR, hu-HU, hy-AM, id-ID, it-IT, ja-JP, ko-KR, lt-LT, lv-LV, nl-NL, nn-NO, pl-PL, pt-BR, pt-PT, ro-RO, ru-RU, sk-SK, sl-SI, sq-AL, sr-RS, sv-SE, th-TH, tr-TR, uk-UA, vi-VN") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Add-on](https://woocommerce.com/products/weglot-translate-woocommerce/ "Weglot adds translation to a WooCommerce site.") | [WordPress](https://translate.wordpress.org/projects/wp-plugins/woocommerce/ "Contribute languages and inspect completion per locale.") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/wc-core-functions.php "Store currency settings, not simultaneous currencies") | — |
| [**Magento**](https://github.com/magento/magento2) | [Core](https://experienceleague.adobe.com/en/docs/commerce-admin/stores-sales/site-store/store-localize "Localize individual store views.") | [Dictionaries](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/i18n "Magento language packages and dictionaries.") | [Core](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Directory/Model/Currency.php "Store currency model") | [7 · Registrations](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/i18n/Magento "Language package registrations in app/i18n/Magento. These folders do not measure translated strings. de_DE, en_US, es_ES, fr_FR, nl_NL, pt_BR, zh_Hans_CN") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Product.php "Multilingual fields on the product model.") | [Packs](https://devdocs.prestashop-project.org/9/development/internationalization/localization-packs/ "Install language and localization packs.") | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Currency.php "Currency model") | — |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Models/ProductAttributeValue.php "Attributes can have locale-specific values.") | [Laravel](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Admin/src/Resources/lang "Translation files in the administration package.") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Core/src/Models/Currency.php "Currency model") | [23 · Admin](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Admin/src/Resources/lang "Admin locale resources, including regional variants. File presence does not indicate translation completeness. ar, bn, ca, de, en, es, fa, fr, he, hi_IN, id, it, ja, nl, pl, pt_BR, ro, ru, sin, sw, tr, uk, zh_CN") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Entity/ProductName.php "Product names are localized values.") | [Language packs](https://doc.oroinc.com/user/concept-guides/localization/ "Manage languages, translations and localizations.") | [Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Entity/PriceListCurrency.php "Currencies by price list") | — |
| [**Medusa**](https://github.com/medusajs/medusa) | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/translation "Translation module in core.") | [Dashboard](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/admin/dashboard/src/i18n "Dashboard interface translations.") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/currency "Currency module") | [35 · Dashboard](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/admin/dashboard/src/i18n/translations "Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, bg, bs, cs, de, el, en, enGB, es, fa, fi, fr, he, hr, hu, id, it, ja, ko, lt, mk, mn, nl, pl, ptBR, ptPT, ro, ru, sv, th, tr, uk, vi, zhCN, zhTW") |
| [**Saleor**](https://github.com/saleor/saleor) | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/graphql/translations "GraphQL translation operations.") | [Dashboard](https://github.com/saleor/saleor-dashboard/blob/main/src/components/Locale/Locale.tsx "Locale selection lives in the separate dashboard project.") | [Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/channel/models.py "Currency per channel") | [41 · Dashboard](https://github.com/saleor/saleor-dashboard/tree/ea202e9d9bac5e5e2b65e3a991f960c01be4a5f4/locale "Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, az, bg, bn, ca, cs, da, de, el, es, es_CO, et, fa, fr, hi, hu, hy, id, is, it, ja, ko, mn, nb, nl, pl, pt-BR, pt, ro, ru, sk, sl, sq, sr, sv, th, tr, uk, vi, zh-Hans, zh-Hant") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/product/product-translation.entity.ts "Product translation entities.") | [Dashboard](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/dashboard/src/i18n/locales "Dashboard locale catalogs.") | [Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/channel/channel.entity.ts "Channel currency configuration") | [28 · Dashboard](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/dashboard/src/i18n/locales "Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, bg, cs, de, en, es, fa, fr, he, hr, hu, it, ja, ko, nb, ne, nl, pl, pt_BR, pt_PT, ro, ru, sv, tr, uk, uz, zh_Hans, zh_Hant") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Core/Model/ProductTranslation.php "Translated product fields.") | [Symfony](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/AdminBundle/Resources/translations "Translation catalogs in the main repository.") | [Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Currency "Currency component") | [51 · Admin messages](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/AdminBundle/Resources/translations "Admin messages locale resources, including regional variants. File presence does not indicate translation completeness. af, ar, be, bg, ca, cs, da, de, de_AT, de_CH, el, en, en_GB, es, et, fa, fi, fr, fr_BE, fr_CA, he, hi, hr, hu, id, is, it, ja, ko, lt, lv, mn, nl, no, pl, pt, pt_BR, ro, ru, sk, sl, sq, sr, sr_CS, sv, th, tr, uk, vi, zh_CN, zh_TW") |
| [**Spree**](https://github.com/spree/spree) | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/translations.mdx "Spree translation models and locales.") | [Dashboard](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/dashboard/customization/translations.mdx "Dashboard translation resources and customization.") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/pricing.mdx "Pricing by currency") | [44 · Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/config/locales "Core locale resources, including regional variants. File presence does not indicate translation completeness. ar, be, bg, ca, cs, da, de-CH, de, el, en, es-CL, es-EC, es-MX, es, et, fa, fi, fr, hu, id, it, ja, km, ko, ku, lt, lv, nb, ne, nl, pl, pt-BR, pt, ro, ru, sk, sl-SI, sv, th, tr, uk, vi, zh-CN, zh-TW") |

<details><summary>Implementation notes and sources</summary>

**Shopware**

- [Catalog translations · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductTranslation) — Product fields are stored per language.
- [Interface localization](https://github.com/shopware/translations) — Translation files are synchronized from Crowdin.
- [Currency handling · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/System/Currency) — Currency configuration
- [Locale files](https://github.com/shopware/translations/tree/49868666728ea0d009879dd4ea157faa0e0afa87/translations) — Translation repository locale resources, including regional variants. File presence does not indicate translation completeness. ach-UG, af-ZA, ar-SA, bg-BG, bs-BA, ca-ES, cs-CZ, da-DK, de-AT, de-CH, de-DE, el-GR, en-GB, en-US, es-AR, es-ES, et-EE, fi-FI, fr-FR, hi-IN, hr-HR, hu-HU, hy-AM, id-ID, it-IT, ja-JP, ko-KR, lt-LT, lv-LV, nl-NL, nn-NO, pl-PL, pt-BR, pt-PT, ro-RO, ru-RU, sk-SK, sl-SI, sq-AL, sr-RS, sv-SE, th-TH, tr-TR, uk-UA, vi-VN

**WooCommerce**

- [Catalog translations · Add-on](https://woocommerce.com/products/weglot-translate-woocommerce/) — Weglot adds translation to a WooCommerce site.
- [Interface localization](https://translate.wordpress.org/projects/wp-plugins/woocommerce/) — Contribute languages and inspect completion per locale.
- [Currency handling · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/wc-core-functions.php) — Store currency settings, not simultaneous currencies

**Magento**

- [Catalog translations · Core](https://experienceleague.adobe.com/en/docs/commerce-admin/stores-sales/site-store/store-localize) — Localize individual store views.
- [Interface localization](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/i18n) — Magento language packages and dictionaries.
- [Currency handling · Core](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Directory/Model/Currency.php) — Store currency model
- [Locale files](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/i18n/Magento) — Language package registrations in app/i18n/Magento. These folders do not measure translated strings. de_DE, en_US, es_ES, fr_FR, nl_NL, pt_BR, zh_Hans_CN

**PrestaShop**

- [Catalog translations · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Product.php) — Multilingual fields on the product model.
- [Interface localization](https://devdocs.prestashop-project.org/9/development/internationalization/localization-packs/) — Install language and localization packs.
- [Currency handling · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Currency.php) — Currency model

**Bagisto**

- [Catalog translations · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Models/ProductAttributeValue.php) — Attributes can have locale-specific values.
- [Interface localization](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Admin/src/Resources/lang) — Translation files in the administration package.
- [Currency handling · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Core/src/Models/Currency.php) — Currency model
- [Locale files](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Admin/src/Resources/lang) — Admin locale resources, including regional variants. File presence does not indicate translation completeness. ar, bn, ca, de, en, es, fa, fr, he, hi_IN, id, it, ja, nl, pl, pt_BR, ro, ru, sin, sw, tr, uk, zh_CN

**OroCommerce**

- [Catalog translations · Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Entity/ProductName.php) — Product names are localized values.
- [Interface localization](https://doc.oroinc.com/user/concept-guides/localization/) — Manage languages, translations and localizations.
- [Currency handling · Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Entity/PriceListCurrency.php) — Currencies by price list

**Medusa**

- [Catalog translations · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/translation) — Translation module in core.
- [Interface localization](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/admin/dashboard/src/i18n) — Dashboard interface translations.
- [Currency handling · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/currency) — Currency module
- [Locale files](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/admin/dashboard/src/i18n/translations) — Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, bg, bs, cs, de, el, en, enGB, es, fa, fi, fr, he, hr, hu, id, it, ja, ko, lt, mk, mn, nl, pl, ptBR, ptPT, ro, ru, sv, th, tr, uk, vi, zhCN, zhTW

**Saleor**

- [Catalog translations · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/graphql/translations) — GraphQL translation operations.
- [Interface localization](https://github.com/saleor/saleor-dashboard/blob/main/src/components/Locale/Locale.tsx) — Locale selection lives in the separate dashboard project.
- [Currency handling · Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/channel/models.py) — Currency per channel
- [Locale files](https://github.com/saleor/saleor-dashboard/tree/ea202e9d9bac5e5e2b65e3a991f960c01be4a5f4/locale) — Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, az, bg, bn, ca, cs, da, de, el, es, es_CO, et, fa, fr, hi, hu, hy, id, is, it, ja, ko, mn, nb, nl, pl, pt-BR, pt, ro, ru, sk, sl, sq, sr, sv, th, tr, uk, vi, zh-Hans, zh-Hant

**Vendure**

- [Catalog translations · Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/product/product-translation.entity.ts) — Product translation entities.
- [Interface localization](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/dashboard/src/i18n/locales) — Dashboard locale catalogs.
- [Currency handling · Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/channel/channel.entity.ts) — Channel currency configuration
- [Locale files](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/dashboard/src/i18n/locales) — Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, bg, cs, de, en, es, fa, fr, he, hr, hu, it, ja, ko, nb, ne, nl, pl, pt_BR, pt_PT, ro, ru, sv, tr, uk, uz, zh_Hans, zh_Hant

**Sylius**

- [Catalog translations · Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Core/Model/ProductTranslation.php) — Translated product fields.
- [Interface localization](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/AdminBundle/Resources/translations) — Translation catalogs in the main repository.
- [Currency handling · Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Currency) — Currency component
- [Locale files](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/AdminBundle/Resources/translations) — Admin messages locale resources, including regional variants. File presence does not indicate translation completeness. af, ar, be, bg, ca, cs, da, de, de_AT, de_CH, el, en, en_GB, es, et, fa, fi, fr, fr_BE, fr_CA, he, hi, hr, hu, id, is, it, ja, ko, lt, lv, mn, nl, no, pl, pt, pt_BR, ro, ru, sk, sl, sq, sr, sr_CS, sv, th, tr, uk, vi, zh_CN, zh_TW

**Spree**

- [Catalog translations · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/translations.mdx) — Spree translation models and locales.
- [Interface localization](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/dashboard/customization/translations.mdx) — Dashboard translation resources and customization.
- [Currency handling · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/pricing.mdx) — Pricing by currency
- [Locale files](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/config/locales) — Core locale resources, including regional variants. File presence does not indicate translation completeness. ar, be, bg, ca, cs, da, de-CH, de, el, en, es-CL, es-EC, es-MX, es, et, fa, fi, fr, hu, id, it, ja, km, ko, ku, lt, lv, nb, ne, nl, pl, pt-BR, pt, ro, ru, sk, sl-SI, sv, th, tr, uk, vi, zh-CN, zh-TW

</details>

¹ Counts are a snapshot of locale files or folders in the linked component. Regional variants count individually. The components differ, so use the source link to check your target locale. File counts do not measure translation completeness. Currency handling includes a configurable store currency and does not guarantee simultaneous checkout in several currencies.

<a id="screenshots"></a>

## Screenshots · inside the platforms

Open a screenshot at full resolution or choose a project name to inspect its code. These are upstream screenshots from product documentation and project repositories. Versions and editions vary.

| [**Shopware**](https://github.com/shopware/shopware) | [**Medusa**](https://github.com/medusajs/medusa) |
| --- | --- |
| <a href="https://docs.shopware.com/assets/en/shopware-6/configuration/catalogues/product-overview/v1-4-1-0/produktuebersicht_en.png"><img width="430" src="https://docs.shopware.com/assets/en/shopware-6/configuration/catalogues/product-overview/v1-4-1-0/produktuebersicht_en.png" alt="Shopware · Product overview"></a> | <a href="https://res.cloudinary.com/dza7lstvk/image/upload/v1/User%20Guide/Screenshot_2025-02-14_at_1.01.35_PM_ecyltl.png"><img width="430" src="https://res.cloudinary.com/dza7lstvk/image/upload/v1/User%20Guide/Screenshot_2025-02-14_at_1.01.35_PM_ecyltl.png" alt="Medusa · Product catalog"></a> |
| Product overview | Product catalog |

| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [**Bagisto**](https://github.com/bagisto/bagisto) |
| --- | --- |
| <a href="https://raw.githubusercontent.com/woocommerce/woocommerce/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/.wordpress-org/screenshot-2.png"><img width="430" src="https://raw.githubusercontent.com/woocommerce/woocommerce/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/.wordpress-org/screenshot-2.png" alt="WooCommerce · Product list in WordPress"></a> | <a href="https://raw.githubusercontent.com/bagisto/user-guide/3ed703c67707dc230b0926de0b2515f97f55942a/src/public/images/products/products-grid.png"><img width="430" src="https://raw.githubusercontent.com/bagisto/user-guide/3ed703c67707dc230b0926de0b2515f97f55942a/src/public/images/products/products-grid.png" alt="Bagisto · Product grid"></a> |
| Product list in WordPress | Product grid |

| [**Magento**](https://github.com/magento/magento2) | [**Saleor**](https://github.com/saleor/saleor) |
| --- | --- |
| <a href="https://raw.githubusercontent.com/AdobeDocs/commerce-admin.en/29c5024299505f6f0dcbb5e66c8e1f9c5b5da076/help/catalog/assets/products-grid.png"><img width="430" src="https://raw.githubusercontent.com/AdobeDocs/commerce-admin.en/29c5024299505f6f0dcbb5e66c8e1f9c5b5da076/help/catalog/assets/products-grid.png" alt="Magento · Adobe Commerce admin guide · product grid"></a> | <a href="https://raw.githubusercontent.com/saleor/saleor-docs/c1bc25502c240a9d2e633adb2c8b1f7dee1b6a84/public/assets/dashboard-catalog/1.jpg"><img width="430" src="https://raw.githubusercontent.com/saleor/saleor-docs/c1bc25502c240a9d2e633adb2c8b1f7dee1b6a84/public/assets/dashboard-catalog/1.jpg" alt="Saleor · Products in the dashboard"></a> |
| Adobe Commerce admin guide · product grid | Products in the dashboard |

| [**Spree**](https://github.com/spree/spree) | [**Vendure**](https://github.com/vendurehq/vendure) |
| --- | --- |
| <a href="https://raw.githubusercontent.com/spree/spree/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/images/user/products/products/1-products-overview.png"><img width="430" src="https://raw.githubusercontent.com/spree/spree/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/images/user/products/products/1-products-overview.png" alt="Spree · Products and inventory"></a> | <a href="https://raw.githubusercontent.com/vendurehq/vendure/24ae6389744fa492dcf92155717f3076898508f9/docs/docs/guides/extending-the-dashboard/customizing-pages/action-bar-button.webp"><img width="430" src="https://raw.githubusercontent.com/vendurehq/vendure/24ae6389744fa492dcf92155717f3076898508f9/docs/docs/guides/extending-the-dashboard/customizing-pages/action-bar-button.webp" alt="Vendure · Product editor with a custom action"></a> |
| Products and inventory | Product editor with a custom action |

| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [**OroCommerce**](https://github.com/oroinc/orocommerce) |
| --- | --- |
| <a href="https://raw.githubusercontent.com/PrestaShop/user-documentation-en/8cf8f5312fa4b7a0a9e9ea12721adb18b4d666ef/.gitbook/assets/57081940%20%283%29%20%283%29.png"><img width="430" src="https://raw.githubusercontent.com/PrestaShop/user-documentation-en/8cf8f5312fa4b7a0a9e9ea12721adb18b4d666ef/.gitbook/assets/57081940%20%283%29%20%283%29.png" alt="PrestaShop · Product settings"></a> | <a href="https://raw.githubusercontent.com/oroinc/documentation/a104d0e5629b06a29bbb3fea62227b4c28be97bf/user/img/products/products/ProductsCategories.png"><img width="430" src="https://raw.githubusercontent.com/oroinc/documentation/a104d0e5629b06a29bbb3fea62227b4c28be97bf/user/img/products/products/ProductsCategories.png" alt="OroCommerce · Product grid and categories"></a> |
| Product settings | Product grid and categories |

| [**Sylius**](https://github.com/Sylius/Sylius) | [**ShopNex**](https://github.com/shopnex-ai/shopnex) |
| --- | --- |
| <a href="https://sylius.com/wp-content/uploads/2024/12/2.0-blog-02.png"><img width="430" src="https://sylius.com/wp-content/uploads/2024/12/2.0-blog-02.png" alt="Sylius · Sylius 2 admin dashboard"></a> | <a href="https://raw.githubusercontent.com/shopnex-ai/shopnex/766a04a853722589e91ba0a40d40e843b428c1d4/docs/images/dashboard.png"><img width="430" src="https://raw.githubusercontent.com/shopnex-ai/shopnex/766a04a853722589e91ba0a40d40e843b428c1d4/docs/images/dashboard.png" alt="ShopNex · Directory extra · store dashboard"></a> |
| Sylius 2 admin dashboard | Directory extra · store dashboard |

Screenshots remain with their original publishers. The Magento illustration comes from the shared Adobe Commerce admin documentation. ShopNex is shown as an additional directory project.

<a id="directory"></a>

## 12 · Open-source project directory

[C# · 3](#lang-c-sharp) &nbsp; · &nbsp; [Elixir · 1](#lang-elixir) &nbsp; · &nbsp; [Go · 1](#lang-go) &nbsp; · &nbsp; [Java · 2](#lang-java) &nbsp; · &nbsp; [PHP · 18](#lang-php) &nbsp; · &nbsp; [Python · 4](#lang-python) &nbsp; · &nbsp; [Ruby · 3](#lang-ruby) &nbsp; · &nbsp; [TypeScript · 16](#lang-typescript)

Sorted by implementation language and name. Storefronts may require a separate or proprietary backend. Each 90-day count links to the repository history. The directory includes dormant code for reference.

<a id="lang-c-sharp"></a>

### C#

| Project | What it provides | Stack | License | 90d commits |
| --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/16118376?s=96&amp;v=4" width="18" height="18" alt=""> [**GrandNode**](https://github.com/grandnode/grandnode2) | **Platform** · A multi-store .NET shop backed by MongoDB. This is the successor to GrandNode 1. | ASP.NET Core | [GPL-3.0](https://github.com/grandnode/grandnode2/blob/cbf062fd1a05f0d1d46c210b1ee90698cdaf0a32/LICENSE) | [412](https://github.com/grandnode/grandnode2/commits/cbf062fd1a05f0d1d46c210b1ee90698cdaf0a32?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 20, 2026 · 197 in 30 days · 1346 stars") |
| <img src="https://avatars.githubusercontent.com/u/19270027?s=96&amp;v=4" width="18" height="18" alt=""> [**SimplCommerce**](https://github.com/simplcommerce/SimplCommerce) | **Platform** · A modular ASP.NET store split into feature-specific projects. | ASP.NET Core | [Apache-2.0](https://github.com/simplcommerce/SimplCommerce/blob/3472ba02a6f2d9b6bdca7f7fb84957176aa799dc/License.txt) | [0](https://github.com/simplcommerce/SimplCommerce/commits/3472ba02a6f2d9b6bdca7f7fb84957176aa799dc?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Jun 8, 2026 · 0 in 30 days · 4405 stars") |
| <img src="https://avatars.githubusercontent.com/u/4119260?s=96&amp;v=4" width="18" height="18" alt=""> [**Smartstore**](https://github.com/smartstore/Smartstore) | **Platform** · A modular .NET storefront with a plugin system and a visual page builder. | ASP.NET Core | [AGPL-3.0](https://github.com/smartstore/Smartstore/blob/46ceece3e73f9378ef33f01387191422d9650ea7/LICENSE) | [667](https://github.com/smartstore/Smartstore/commits/46ceece3e73f9378ef33f01387191422d9650ea7?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 18, 2026 · 87 in 30 days · 1746 stars") |

<a id="lang-elixir"></a>

### Elixir

| Project | What it provides | Stack | License | 90d commits |
| --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/43067086?s=96&amp;v=4" width="18" height="18" alt=""> [**Avia**](https://github.com/aviacommerce/avia) | **Framework** · Commerce building blocks for an Elixir application. | Phoenix | [MIT](https://github.com/aviacommerce/avia/blob/8eb0c6707886ef404194a1cef47600c020604967/LICENSE) | [0](https://github.com/aviacommerce/avia/commits/8eb0c6707886ef404194a1cef47600c020604967?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Aug 8, 2022 · 0 in 30 days · 536 stars") |

<a id="lang-go"></a>

### Go

| Project | What it provides | Stack | License | 90d commits |
| --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/1917300?s=96&amp;v=4" width="18" height="18" alt=""> [**QOR**](https://github.com/qor/qor) | **Framework** · Go packages for admin panels, media, product data and internationalization. | Go libraries | [MIT](https://github.com/qor/qor/blob/cc6069c12812e193504e8fe2b2ea036643576b64/LICENSE.txt) | [8](https://github.com/qor/qor/commits/cc6069c12812e193504e8fe2b2ea036643576b64?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 7, 2026 · 2 in 30 days · 5348 stars") |

<a id="lang-java"></a>

### Java

| Project | What it provides | Stack | License | 90d commits |
| --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/47359?s=96&amp;v=4" width="18" height="18" alt=""> [**Apache OFBiz**](https://github.com/apache/ofbiz-framework) | **Framework** · Enterprise application components for ordering, fulfillment and accounting. | OFBiz | [Apache-2.0](https://github.com/apache/ofbiz-framework/blob/7e99f12a67dc4a8690c86598b2df29e38f800673/LICENSE) | [569](https://github.com/apache/ofbiz-framework/commits/7e99f12a67dc4a8690c86598b2df29e38f800673?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 18, 2026 · 143 in 30 days · 1187 stars") |
| <img src="https://avatars.githubusercontent.com/u/2850035?s=96&amp;v=4" width="18" height="18" alt=""> [**Shopizer**](https://github.com/shopizer-ecommerce/shopizer) | **Headless** · A Spring backend for custom shopping carts and REST storefronts. | Spring | [Apache-2.0](https://github.com/shopizer-ecommerce/shopizer/blob/6a4a0a65a3408ee8f62597b51d1b3aac24b77dee/LICENSE.md) | [0](https://github.com/shopizer-ecommerce/shopizer/commits/6a4a0a65a3408ee8f62597b51d1b3aac24b77dee?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Mar 23, 2025 · 0 in 30 days · 3966 stars") |

<a id="lang-php"></a>

### PHP

| Project | What it provides | Stack | License | 90d commits |
| --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/8647429?s=96&amp;u=c943905c3166c95d4c051bc7847a05fbaa5012ed&amp;v=4" width="18" height="18" alt=""> [**Aimeos**](https://github.com/aimeos/aimeos-laravel) | **Framework** · Add a catalog, shopping basket and order management to Laravel. | Laravel | [MIT](https://github.com/aimeos/aimeos-laravel/blob/883e939684f099f646484ce5c79053aac7519e11/LICENSE) | [15](https://github.com/aimeos/aimeos-laravel/commits/883e939684f099f646484ce5c79053aac7519e11?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 15, 2026 · 5 in 30 days · 8717 stars") |
| <img src="https://avatars.githubusercontent.com/u/5361888?s=96&amp;v=4" width="18" height="18" alt=""> [**AvoRed**](https://github.com/avored/laravel-ecommerce) | **Headless** · A Laravel shopping cart backend paired with separate frontend projects. | Laravel | [MIT](https://github.com/avored/laravel-ecommerce/blob/9e58310553e15273a433c80f96ee1264978593f8/laravel-backend/composer.json "License declared by the Laravel backend. Check each frontend separately.") | [0](https://github.com/avored/laravel-ecommerce/commits/9e58310553e15273a433c80f96ee1264978593f8?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Sep 21, 2023 · 0 in 30 days · 1538 stars") |
| <img src="https://avatars.githubusercontent.com/u/43133047?s=96&amp;v=4" width="18" height="18" alt=""> [**Bagisto**](https://github.com/bagisto/bagisto) | **Platform** · A Laravel shop with channels, inventory sources and a Vue administration interface. | Laravel | [MIT](https://github.com/bagisto/bagisto/blob/ed750b027188ffe736631a3964adef07be18935b/LICENSE) | [705](https://github.com/bagisto/bagisto/commits/ed750b027188ffe736631a3964adef07be18935b?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 19, 2026 · 288 in 30 days · 28575 stars") |
| <img src="https://avatars.githubusercontent.com/u/112434999?s=96&amp;v=4" width="18" height="18" alt=""> [**Lunar**](https://github.com/lunarphp/lunar) | **Headless** · Install product, cart and order models directly in an existing Laravel app. | Laravel | [MIT](https://github.com/lunarphp/lunar/blob/a5d58a77727b7558fbf9163fbcfe25605319fa96/LICENSE.md) | [15](https://github.com/lunarphp/lunar/commits/a5d58a77727b7558fbf9163fbcfe25605319fa96?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Nov 23, 2026 · 1 in 30 days · 3792 stars") |
| <img src="https://avatars.githubusercontent.com/u/168457?s=96&amp;v=4" width="18" height="18" alt=""> [**Magento**](https://github.com/magento/magento2) | **Platform** · Magento Open Source supports multiple store views, catalog rules and layered navigation. | Magento 2 | [OSL-3.0](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/LICENSE.txt) | [697](https://github.com/magento/magento2/commits/8a698c4f04050078bc73ee03877dc550e8522191?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 17, 2026 · 154 in 30 days · 12248 stars") |
| <img src="https://avatars.githubusercontent.com/u/214225?s=96&amp;v=4" width="18" height="18" alt=""> [**OpenCart**](https://github.com/opencart/opencart) | **Platform** · A self-hosted cart with multiple stores and a shared admin. | OpenCart | [GPL-3.0](https://github.com/opencart/opencart/blob/d004b43a2aaf501e4494e08adc56725fa53adf4e/LICENSE.md) | [309](https://github.com/opencart/opencart/commits/d004b43a2aaf501e4494e08adc56725fa53adf4e?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 20, 2026 · 67 in 30 days · 8249 stars") |
| <img src="https://avatars.githubusercontent.com/u/57708?s=96&amp;v=4" width="18" height="18" alt=""> [**OpenMage**](https://github.com/OpenMage/magento-lts) | **Platform** · A long-term community continuation of Magento 1. | Magento 1 | [OSL-3.0](https://github.com/OpenMage/magento-lts/blob/4815bd9645d2c902c7274bcc33de684c2637dc63/LICENSE.txt) | [360](https://github.com/OpenMage/magento-lts/commits/4815bd9645d2c902c7274bcc33de684c2637dc63?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 19, 2026 · 160 in 30 days · 939 stars") |
| <img src="https://avatars.githubusercontent.com/u/4165718?s=96&amp;v=4" width="18" height="18" alt=""> [**OroCommerce**](https://github.com/oroinc/orocommerce) | **Platform** · A B2B engine for company hierarchies, negotiated orders and custom pricing. | Symfony | [OSL-3.0](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/LICENSE "The public commerce bundles are tracked here. Enterprise bundles are separate.") | [56](https://github.com/oroinc/orocommerce/commits/d2bd80628244d6f98592435b4f2eede1bd6024a6?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Oct 30, 2026 · 0 in 30 days · 212 stars") |
| <img src="https://avatars.githubusercontent.com/u/59529737?s=96&amp;v=4" width="18" height="18" alt=""> [**Phoenix Cart**](https://github.com/CE-PhoenixCart/PhoenixCart) | **Platform** · A lightweight PHP storefront with modules and language packs. | Phoenix Cart | [GPL](https://github.com/CE-PhoenixCart/PhoenixCart/blob/1c2161d0f1f605724efa058ecffe66f6f4bf0e55/index.php "GPL is declared in the main entry file. Check the version before reuse.") | [0](https://github.com/CE-PhoenixCart/PhoenixCart/commits/1c2161d0f1f605724efa058ecffe66f6f4bf0e55?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Sep 13, 2026 · 0 in 30 days · 41 stars") |
| <img src="https://avatars.githubusercontent.com/u/2815696?s=96&amp;v=4" width="18" height="18" alt=""> [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | **Platform** · Manage multiple shops from one back office and extend them with modules. | Symfony | [OSL-3.0](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/LICENSE.md "OSL covers core. Modules may use AFL-3.0.") | [1030](https://github.com/PrestaShop/PrestaShop/commits/3650393c0613654d26c93c45946b8a7ed4bf35c7?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 18, 2026 · 401 in 30 days · 9283 stars") |
| <img src="https://avatars.githubusercontent.com/u/360458172?s=96&amp;v=4" width="18" height="18" alt=""> [**S-Cart**](https://github.com/gp247-official/s-cart) | **Platform** · Laravel shop built on GP247. Multi-vendor and multi-store are separately offered Pro plugins. | Laravel | [MIT](https://github.com/gp247-official/s-cart/blob/3799c7a9222096c94fe625db87c0a43079fc71ef/LICENSE) | [60](https://github.com/gp247-official/s-cart/commits/3799c7a9222096c94fe625db87c0a43079fc71ef?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 2, 2026 · 23 in 30 days · 738 stars") |
| <img src="https://avatars.githubusercontent.com/u/612628?s=96&amp;v=4" width="18" height="18" alt=""> [**Shopware**](https://github.com/shopware/shopware) | **Platform** · Shopware 6 with sales channels, visual page design and native Admin and Store API MCP endpoints (experimental in 6.7). | Symfony | [MIT](https://github.com/shopware/shopware/blob/4876df234df6a2ba17af686563162394aaccffb7/LICENSE "MIT covers the core. Paid plans and extensions may have different terms.") | [1519](https://github.com/shopware/shopware/commits/4876df234df6a2ba17af686563162394aaccffb7?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 19, 2026 · 534 in 30 days · 3491 stars") |
| <img src="https://avatars.githubusercontent.com/u/719423?s=96&amp;v=4" width="18" height="18" alt=""> [**Sylius**](https://github.com/Sylius/Sylius) | **Framework** · Assemble a custom storefront and checkout from Symfony components. | Symfony | [MIT](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/LICENSE) | [318](https://github.com/Sylius/Sylius/commits/78d961deb6053046e9859a35ff8a84595a3ae169?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 17, 2026 · 75 in 30 days · 8585 stars") |
| <img src="https://avatars.githubusercontent.com/u/2196919?s=96&amp;v=4" width="18" height="18" alt=""> [**Thelia**](https://github.com/thelia/thelia) | **Framework** · Build a custom store with Symfony, API Platform and Thelia modules. | Symfony | [GPL-3.0](https://github.com/thelia/thelia/blob/767ac37bef06ea5ea3979ae6239b74b418d9c528/LICENSE) | [2178](https://github.com/thelia/thelia/commits/767ac37bef06ea5ea3979ae6239b74b418d9c528?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 18, 2026 · 798 in 30 days · 884 stars") |
| <img src="https://avatars.githubusercontent.com/u/33227344?s=96&amp;v=4" width="18" height="18" alt=""> [**Vanilo**](https://github.com/vanilophp/framework) | **Framework** · Individual Laravel packages for products, carts, orders and payments. | Laravel | [MIT](https://github.com/vanilophp/framework/blob/157489dbc10276f2ec7c65c101c52c04cc10d1a2/LICENSE.md) | [69](https://github.com/vanilophp/framework/commits/157489dbc10276f2ec7c65c101c52c04cc10d1a2?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 17, 2026 · 17 in 30 days · 879 stars") |
| <img src="https://avatars.githubusercontent.com/u/302738?s=96&amp;u=512da2f49e7c5bab3a0c75cdf3012e48978af0eb&amp;v=4" width="18" height="18" alt=""> [**Vvveb**](https://github.com/givanz/Vvveb) | **Platform** · A visual site builder and CMS with a shopping cart and product catalog. | Vvveb | [AGPL-3.0](https://github.com/givanz/Vvveb/blob/5d333228e0ef25db86a23f4130b00fbea6c7a716/LICENSE) | [25](https://github.com/givanz/Vvveb/commits/5d333228e0ef25db86a23f4130b00fbea6c7a716?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Oct 29, 2026 · 0 in 30 days · 1337 stars") |
| <img src="https://avatars.githubusercontent.com/u/473596?s=96&amp;v=4" width="18" height="18" alt=""> [**WooCommerce**](https://github.com/woocommerce/woocommerce) | **Platform** · Add products, payments and shipping to a WordPress site. | WordPress | [GPL-2.0](https://github.com/woocommerce/woocommerce/blob/a18ba0148e11d217e8a1dbbd2f665a0d58ce1a42/license.txt) | [1916](https://github.com/woocommerce/woocommerce/commits/a18ba0148e11d217e8a1dbbd2f665a0d58ce1a42?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 19, 2026 · 649 in 30 days · 10641 stars") |
| <img src="https://avatars.githubusercontent.com/u/668145?s=96&amp;v=4" width="18" height="18" alt=""> [**Yupe**](https://github.com/yupe/yupe) | **Platform** · A Yii-based CMS with storefront and catalog modules. | Yii | [BSD-3-Clause](https://github.com/yupe/yupe/blob/ba08d17f4455446e820ffeca408728e8d568b29b/LICENSE) | [0](https://github.com/yupe/yupe/commits/ba08d17f4455446e820ffeca408728e8d568b29b?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Feb 27, 2025 · 0 in 30 days · 591 stars") |

<a id="lang-python"></a>

### Python

| Project | What it provides | Stack | License | 90d commits |
| --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/9057806?s=96&amp;v=4" width="18" height="18" alt=""> [**Django Oscar**](https://github.com/django-oscar/django-oscar) | **Framework** · Replace individual Django apps to customize offers, shipping and checkout. | Django | [BSD-3-Clause](https://github.com/django-oscar/django-oscar/blob/4890ee2a01465c6a4cf0b69302081606b1ee9eac/LICENSE) | [20](https://github.com/django-oscar/django-oscar/commits/4890ee2a01465c6a4cf0b69302081606b1ee9eac?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 10, 2026 · 5 in 30 days · 6637 stars") |
| <img src="https://avatars.githubusercontent.com/u/836974?s=96&amp;v=4" width="18" height="18" alt=""> [**Frappe Webshop**](https://github.com/frappe/webshop) | **Platform** · Build an online catalog and shopping cart for an ERPNext installation. | Frappe | [GPL-3.0](https://github.com/frappe/webshop/blob/ad0830498495ebdc0d7707bd44cc02c41009e3d3/LICENSE) | [6](https://github.com/frappe/webshop/commits/ad0830498495ebdc0d7707bd44cc02c41009e3d3?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 16, 2026 · 6 in 30 days · 222 stars") |
| <img src="https://avatars.githubusercontent.com/u/13796165?s=96&amp;v=4" width="18" height="18" alt=""> [**Saleor**](https://github.com/saleor/saleor) | **Headless** · A GraphQL commerce API with channels, warehouses and event-driven apps. | Django | [BSD-3-Clause](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/LICENSE) | [87](https://github.com/saleor/saleor/commits/32422bc0e03eb6f099eaa327feba817a6a549190?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 18, 2026 · 23 in 30 days · 23675 stars") |
| <img src="https://avatars.githubusercontent.com/u/12714852?s=96&amp;v=4" width="18" height="18" alt=""> [**Shuup**](https://github.com/shuup/shuup) | **Platform** · A Django shop with support for multiple suppliers and marketplaces. | Django | [OSL-3.0](https://github.com/shuup/shuup/blob/25f78cfe370109b9885b903e503faac295c7b7f2/LICENSE) | [0](https://github.com/shuup/shuup/commits/25f78cfe370109b9885b903e503faac295c7b7f2?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Aug 18, 2021 · 0 in 30 days · 2409 stars") |

<a id="lang-ruby"></a>

### Ruby

| Project | What it provides | Stack | License | 90d commits |
| --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/2578987?s=96&amp;v=4" width="18" height="18" alt=""> [**Open Food Network**](https://github.com/openfoodfoundation/openfoodnetwork) | **Marketplace** · Coordinate local food sales across producers, distributors and food hubs. | Rails | [AGPL-3.0](https://github.com/openfoodfoundation/openfoodnetwork/blob/4cbc33041a35f54d25e1e3b6b8f70dbed46d6bbd/LICENCE.txt) | [752](https://github.com/openfoodfoundation/openfoodnetwork/commits/4cbc33041a35f54d25e1e3b6b8f70dbed46d6bbd?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 18, 2026 · 219 in 30 days · 1313 stars") |
| <img src="https://avatars.githubusercontent.com/u/11045486?s=96&amp;v=4" width="18" height="18" alt=""> [**Solidus**](https://github.com/solidusio/solidus) | **Framework** · A Rails engine for teams building custom order and fulfillment workflows. | Rails | [BSD-3-Clause](https://github.com/solidusio/solidus/blob/20ddfd0436488e0d94cc055a8adaf3df04d2ec75/LICENSE) | [362](https://github.com/solidusio/solidus/commits/20ddfd0436488e0d94cc055a8adaf3df04d2ec75?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 16, 2026 · 107 in 30 days · 5353 stars") |
| <img src="https://avatars.githubusercontent.com/u/56702?s=96&amp;v=4" width="18" height="18" alt=""> [**Spree**](https://github.com/spree/spree) | **Headless** · REST APIs and a Rails engine for direct sales, B2B stores and marketplaces. | Rails | [BSD-3-Clause](https://github.com/spree/spree/blob/0ed5cf5db24abac4262e38a3ffd971f91be95d9c/LICENSE "BSD covers the public core. Enterprise features are licensed separately.") | [1775](https://github.com/spree/spree/commits/0ed5cf5db24abac4262e38a3ffd971f91be95d9c?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 20, 2026 · 838 in 30 days · 15896 stars") |

<a id="lang-typescript"></a>

### TypeScript

| Project | What it provides | Stack | License | 90d commits |
| --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/43133047?s=96&amp;v=4" width="18" height="18" alt=""> [**Bagisto Next.js**](https://github.com/bagisto/nextjs-commerce) | **Storefront** · A headless storefront for a Bagisto backend. | Next.js | [MIT](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/license.md) | [0](https://github.com/bagisto/nextjs-commerce/commits/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Sep 14, 2026 · 0 in 30 days · 6560 stars") |
| <img src="https://avatars.githubusercontent.com/u/10012838?s=96&amp;v=4" width="18" height="18" alt=""> [**Enterprise Commerce**](https://github.com/Blazity/enterprise-commerce) | **Storefront** · A Next.js storefront starter using Shopify and Algolia. | Next.js | [MIT](https://github.com/Blazity/enterprise-commerce/blob/fda12d6858764d28fd9618b3ec71659d03da3427/LICENSE) | [0](https://github.com/Blazity/enterprise-commerce/commits/fda12d6858764d28fd9618b3ec71659d03da3427?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit May 18, 2026 · 0 in 30 days · 709 stars") |
| <img src="https://avatars.githubusercontent.com/u/83757778?s=96&amp;v=4" width="18" height="18" alt=""> [**EverShop**](https://github.com/evershopcommerce/evershop) | **Platform** · A full store with React, GraphQL and a PostgreSQL database. | Node.js | [GPL-3.0](https://github.com/evershopcommerce/evershop/blob/935c5b568c7aa281b9aa309bcf7ad6c3fb72d6fb/LICENSE) | [315](https://github.com/evershopcommerce/evershop/commits/935c5b568c7aa281b9aa309bcf7ad6c3fb72d6fb?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 1, 2026 · 39 in 30 days · 10600 stars") |
| <img src="https://avatars.githubusercontent.com/u/8085?s=96&amp;v=4" width="18" height="18" alt=""> [**Hydrogen**](https://github.com/Shopify/hydrogen) | **Storefront** · Build custom React storefronts against the Shopify Storefront API. | React | [MIT](https://github.com/Shopify/hydrogen/blob/e9462998502981c1aeadd82dfb61c17ddccbf54d/LICENSE.md) | [313](https://github.com/Shopify/hydrogen/commits/e9462998502981c1aeadd82dfb61c17ddccbf54d?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 19, 2026 · 100 in 30 days · 2195 stars") |
| <img src="https://avatars.githubusercontent.com/u/62591822?s=96&amp;v=4" width="18" height="18" alt=""> [**Medusa**](https://github.com/medusajs/medusa) | **Headless** · Compose a custom backend from modules for products, inventory, pricing and orders. | Node.js | [MIT](https://github.com/medusajs/medusa/blob/2f8579b67864da49ca9d0e5fbaf3510b5ce01315/LICENSE "MIT covers core. Enterprise materials have separate terms.") | [904](https://github.com/medusajs/medusa/commits/2f8579b67864da49ca9d0e5fbaf3510b5ce01315?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 18, 2026 · 325 in 30 days · 37782 stars") |
| <img src="https://avatars.githubusercontent.com/u/167892246?s=96&amp;v=4" width="18" height="18" alt=""> [**Mercur**](https://github.com/mercurjs/mercur) | **Marketplace** · A multi-vendor marketplace engine with vendor and operator panels. | Medusa | [MIT](https://github.com/mercurjs/mercur/blob/ca7b9977ee8bf401898c2f54b6850ff298554a07/LICENSE) | [274](https://github.com/mercurjs/mercur/commits/ca7b9977ee8bf401898c2f54b6850ff298554a07?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 18, 2026 · 96 in 30 days · 1957 stars") |
| <img src="https://avatars.githubusercontent.com/u/151450701?s=96&amp;v=4" width="18" height="18" alt=""> [**OneEntry Shop**](https://github.com/ONEENTRY-PLATFORM/nextjs-shop-demo) | **Storefront** · A reference storefront for the OneEntry cloud backend. | Next.js | [Apache-2.0](https://github.com/ONEENTRY-PLATFORM/nextjs-shop-demo/blob/75db3c641897923dea7e1e0aa6a365d38ab1e1ee/LICENSE) | [2](https://github.com/ONEENTRY-PLATFORM/nextjs-shop-demo/commits/75db3c641897923dea7e1e0aa6a365d38ab1e1ee?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Nov 24, 2026 · 1 in 30 days · 75 stars") |
| <img src="https://avatars.githubusercontent.com/u/188243336?s=96&amp;v=4" width="18" height="18" alt=""> [**ShopNex**](https://github.com/shopnex-ai/shopnex) | **Platform** · Liquid themes with embedded PGlite for evaluation and PostgreSQL for production. | Astro storefront | [MIT](https://github.com/shopnex-ai/shopnex/blob/2f743cbe43acd54dfe31ee86a09ee0e37d1b3e58/LICENSE) | [638](https://github.com/shopnex-ai/shopnex/commits/2f743cbe43acd54dfe31ee86a09ee0e37d1b3e58?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 19, 2026 · 127 in 30 days · 425 stars") |
| <img src="https://avatars.githubusercontent.com/u/612628?s=96&amp;v=4" width="18" height="18" alt=""> [**Shopware Frontends**](https://github.com/shopware/frontends) | **Storefront** · Vue composables and reference storefronts for the Shopware Store API. | Vue / Nuxt | [MIT](https://github.com/shopware/frontends/blob/d97bf4cc6fd6ba2a0d91e5d034472a916cb7a893/LICENSE) | [134](https://github.com/shopware/frontends/commits/d97bf4cc6fd6ba2a0d91e5d034472a916cb7a893?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 16, 2026 · 36 in 30 days · 231 stars") |
| <img src="https://avatars.githubusercontent.com/u/56702?s=96&amp;v=4" width="18" height="18" alt=""> [**Spree Storefront**](https://github.com/spree/storefront) | **Storefront** · Next.js storefront using the Spree SDK, with WebMCP support in compatible browsers. | Next.js | [MIT](https://github.com/spree/storefront/blob/afaa1861de1d88e2378f13c5a849bdbfeb5f328d/LICENSE) | [124](https://github.com/spree/storefront/commits/afaa1861de1d88e2378f13c5a849bdbfeb5f328d?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 20, 2026 · 81 in 30 days · 80 stars") |
| <img src="https://avatars.githubusercontent.com/u/149233588?s=96&amp;v=4" width="18" height="18" alt=""> [**SpurtCommerce**](https://github.com/spurtcommerce/spurtcommerce) | **Backend** · Node.js and TypeScript backend APIs for B2C and B2B commerce. | Node.js | [MIT](https://github.com/spurtcommerce/spurtcommerce/blob/76a5e353e40d6049e6fff84169e143a7ea4d7fc0/LICENSE) | [63](https://github.com/spurtcommerce/spurtcommerce/commits/76a5e353e40d6049e6fff84169e143a7ea4d7fc0?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 18, 2026 · 15 in 30 days · 288 stars") |
| <img src="https://avatars.githubusercontent.com/u/37238315?s=96&amp;v=4" width="18" height="18" alt=""> [**Storefront UI**](https://github.com/vuestorefront/storefront-ui) | **UI library** · Reusable React and Vue components from the Alokai ecosystem. | Vue / React | [MIT](https://github.com/vuestorefront/storefront-ui/blob/2e293b752be5c18b441aa6817d8ee47598a92b7f/LICENSE) | [7](https://github.com/vuestorefront/storefront-ui/commits/2e293b752be5c18b441aa6817d8ee47598a92b7f?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 17, 2026 · 6 in 30 days · 2827 stars") |
| <img src="https://avatars.githubusercontent.com/u/1191896?s=96&amp;u=5818ff20ca54880a5b8e8fe6b3070f38ff542026&amp;v=4" width="18" height="18" alt=""> [**Svelte Commerce**](https://github.com/itswadesh/svelte-commerce) | **Storefront** · Swap commerce backends through connectors while keeping a SvelteKit storefront. | SvelteKit | [MIT](https://github.com/itswadesh/svelte-commerce/blob/b7cce7ab7cb1537839745a9290ecd55b9767f7ca/LICENSE) | [17](https://github.com/itswadesh/svelte-commerce/commits/b7cce7ab7cb1537839745a9290ecd55b9767f7ca?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 16, 2026 · 6 in 30 days · 1837 stars") |
| <img src="https://avatars.githubusercontent.com/u/35991941?s=96&amp;v=4" width="18" height="18" alt=""> [**Unchained**](https://github.com/unchainedshop/unchained) | **Headless** · Assemble a GraphQL commerce backend with server-side plugins. | Node.js | [EUPL-1.2](https://github.com/unchainedshop/unchained/blob/81b488cb26d4daf3dab6a6d410ee38ab77f6475b/license) | [664](https://github.com/unchainedshop/unchained/commits/81b488cb26d4daf3dab6a6d410ee38ab77f6475b?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 17, 2026 · 265 in 30 days · 205 stars") |
| <img src="https://avatars.githubusercontent.com/u/39629390?s=96&amp;v=4" width="18" height="18" alt=""> [**Vendure**](https://github.com/vendurehq/vendure) | **Headless** · Extend the Shop and Admin GraphQL APIs with typed plugins. | NestJS | [GPL-3.0](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/LICENSE.md "GPLv3 covers Community Edition. A commercial option is also offered.") | [725](https://github.com/vendurehq/vendure/commits/24ae6389744fa492dcf92155717f3076898508f9?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 18, 2026 · 163 in 30 days · 8662 stars") |
| <img src="https://avatars.githubusercontent.com/u/159799280?s=96&amp;v=4" width="18" height="18" alt=""> [**Your Next Store**](https://github.com/yournextstore/yournextstore) | **Storefront** · A Next.js store template that uses Stripe for payments. | Next.js | [MIT](https://github.com/yournextstore/yournextstore/blob/1f10d3141708120f5b139941128f7316f530ca29/LICENSE.md) | [328](https://github.com/yournextstore/yournextstore/commits/1f10d3141708120f5b139941128f7316f530ca29?since=2026-09-21T10:58:54.570Z&until=2026-12-20T10:58:54.570Z "Last commit Dec 19, 2026 · 122 in 30 days · 5564 stars") |

### Older entries and licensing changes

The [original directory](https://github.com/olivrg/Awesome-Open-Source-eCommerce-Platforms/tree/8da582ba2ba8577cd3abf7a54a87b4703b5ed1b0) inspired this project. A few projects need additional context.

| Project | How it is handled here |
| --- | --- |
| [GrandNode 1](https://github.com/grandnode/grandnode) | Archived. The directory tracks GrandNode 2. |
| [Reaction](https://github.com/reactioncommerce/reaction) | The maintainers mark the project as discontinued. |
| [Vue Storefront](https://github.com/vuestorefront/vue-storefront) | The former project points to Alokai. Storefront UI is listed under its own license. |
| [Sharetribe Go](https://github.com/sharetribe/sharetribe) | The project describes itself as source-available and no longer actively maintained. |
| [nopCommerce](https://github.com/nopSolutions/nopCommerce) | The repository uses a custom public license. Review its terms separately. |

<a id="method"></a>

## Methodology and contributions

**Built-in** · Included in the public platform or its default starter. Some capabilities still need configuration, infrastructure or an external account.

**Add-on** · A separately installed module, app or connector. It may be third-party or paid. Check the linked project for compatibility.

**Commercial** · The documented route uses a commercial edition, hosted service or plan outside the public core.

**Example / custom** · A prototype, guide or custom implementation. A separately documented beta can also ship in core or as an add-on.

**Unverified** · No sufficiently specific evidence was recorded for this criterion. This does not imply the feature is missing.

Each result records one documented implementation path. A separate storefront counts as an add-on. A limited checkout entry may only hand the buyer a URL. An unmarked entry carries no stability guarantee. A link can point to source code, a vendor document, a module listing or a working example. No independent production certification is implied. Project repositories may contain multiple editions. An unverified cell never counts as a rejection.

**[Full evidence with notes](data/scorecard.json)** · [Project data](data/projects.json) · [GitHub snapshot](data/github.json) · [Suggest a project](https://github.com/sthamann/awesome-open-commerce/issues/new?template=project.yml) · [Correct a result](https://github.com/sthamann/awesome-open-commerce/issues/new?template=correction.yml)

The tables and graphics are generated from the same data. To update the Markdown locally, run `npm run build` and `npm test` with Node.js 24. No package installation is required. See [Contributing](CONTRIBUTING.md) for the evidence rules.

Inspired by [Oli Guei’s list](https://github.com/olivrg/Awesome-Open-Source-eCommerce-Platforms) and Kelly Goetsch’s *The Agentic Commerce Platform Scorecard*. Original work and adapted directory material are under the [MIT license](LICENSE). Product marks, linked screenshots and third-party research belong to their respective owners.

[↑ Back to the scorecards](#agentic)
