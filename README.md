![Open Commerce · 49 commerce projects · 12 detailed platform comparisons · 172 criteria](assets/cover.svg)

# Awesome Open Commerce

**[Full comparison](#comparison)** &nbsp; / &nbsp; **[GMV](#gmv)** &nbsp; / &nbsp; **[Use cases](#use-cases)** &nbsp; / &nbsp; **[Scorecards](#agentic)** &nbsp; / &nbsp; **[Screenshots](#screenshots)** &nbsp; / &nbsp; **[Activity](#maintenance)** &nbsp; / &nbsp; **[Directory](#directory)** &nbsp; / &nbsp; [Methodology](#method) &nbsp; / &nbsp; [Contribute](CONTRIBUTING.md)

Which platforms let an AI agent start checkout? Where can a buyer negotiate a quote? How active is the project? Compare open-source commerce platforms and extensions, with [source-available projects](#source-available) labeled separately.

**Editorial review** Dec 21, 2026 &nbsp; · &nbsp; **GitHub snapshot** Dec 28, 2026 UTC &nbsp; · &nbsp; [Machine-readable data](data/)

| Choose a platform | Evaluate a project | Find an implementation |
| --- | --- | --- |
| [01 · Agentic commerce](#agentic) | [05 · Maintenance](#maintenance) | [09 · Partner agencies](#partners) |
| [02 · Commerce features](#features) | [06 · Company & Gartner](#company) | [10 · Integrations](#integrations) |
| [03 · B2B capabilities](#b2b) | [07 · Community](#community) | [11 · Translations](#translations) |
| [04 · Scalability](#scale) | [08 · Ecosystem](#ecosystem) | [12 · Project directory](#directory) |

**50 quick checks** · Click a value for its source. 544 of 600 cells link to evidence. A dash (—) in a scorecard means no verified entry. Expand the notes below each editorial table for scope and setup.

**Core** · public platform or default starter &nbsp; **Add-on** · separate integration, possibly paid &nbsp; **Paid** · commercial edition or plan &nbsp; **Lab** · example or custom build &nbsp; **†** · experimental or beta &nbsp; **‡** · partial evidence or limited scope

Maintained by [Stefan Hamann](https://github.com/sthamann), co-founder of Shopware and creator of Veyndo. Scorecards list platforms alphabetically. The activity chart sorts by 90-day commits.

<a id="comparison"></a>

## Compare complex commerce platforms

**172 criteria across 12 platforms** · 1,076 of 2,064 fields link to evidence. The 50 quick checks are included. Missing evidence is shown as a dash. [Six commercial alternatives](guide/commercial.md) have a separate comparison.

| Chapter | Checks | What to test |
| --- | --- | --- |
| [Agentic commerce](guide/agents.md) | 22 | Can an agent discover a product, submit a cart and read the resulting order? |
| [Core commerce](guide/core.md) | 15 | Trace a discounted order from cart to shipment, refund and return. |
| [Complex commerce](guide/complex.md) | 18 | Try a distributor with two brands, three markets and shared inventory. |
| [B2B purchasing](guide/b2b.md) | 15 | Have a branch buyer request a quote and submit a purchase order above their spending limit. |
| [Extensibility](guide/extensions.md) | 14 | Add a customer field and a checkout validation, then upgrade. |
| [Enterprise readiness](guide/enterprise.md) | 15 | Request the edition, contract and operating procedures for a recovery exercise, an access review and a high-volume import. |
| [Ecosystem and adoption](guide/ecosystem.md) | 13 | Check the local implementation market and the upgrade path for required extensions. |
| [Integrations](guide/integrations.md) | 30 | Confirm version, publisher, fees and data direction. |
| [Engineering and maintenance](guide/engineering.md) | 12 | Look for recent releases and active reviewers. |
| [Company and market position](guide/company.md) | 10 | Identify the contracting entity, licensing boundaries and public track record. |
| [Internationalization](guide/international.md) | 8 | Run one catalog across two currencies, translated URLs and country-specific tax settings. |

![Selected capabilities for complex commerce](assets/complex.svg)

### Ecosystem and adoption

Community counts refer to individual channels. Hub growth compares the [2025 recap](https://www.shopware.com/en/news/recap-2025/) with December 2026. [Membership history and active authors](#community) · Network totals and public listings have different scopes. [Counting methods and release examples](guide/ecosystem.md) · Reviewed 2026-12-21.

| Project | Catalog | Version filter | Partners | Community channel | Live stores · Store Leads |
| --- | --- | --- | --- | --- | --- |
| Bagisto | [225 extension URLs](https://bagisto.com/extensions-sitemap.xml) | — | [70 website links across partner types](https://bagisto.com/en/partners/) | — | — |
| Magento | [Shared Adobe catalog](https://commercemarketplace.adobe.com/sitemap.xml) | — | — | — | [97,673 · Dec 11 2026](https://storeleads.app/reports/magento) |
| Medusa | [202 integration links](https://medusajs.com/integrations/) | — | [28 expert cards](https://medusajs.com/experts) | [≈13,672 Discord](https://discord.com/api/v10/invites/medusajs?with_counts=true) | — |
| OroCommerce | — | — | — | — | [59 · Jul 31 2026](https://storeleads.app/reports/oro) |
| PrestaShop | [2,400+ modules](https://prestashop.com/discover-prestashop/) | — | — | — | [136,733 · Dec 11 2026](https://storeleads.app/reports/prestashop) |
| Saleor | [27 app links](https://apps.saleor.io/) | — | [14 partner profiles](https://saleor.io/partners) | [≈1,869 Discord](https://discord.com/api/v10/invites/Zrfb2TEuVt?with_counts=true) | — |
| Shopware | [3,838 extensions](https://store.shopware.com/en/extensions/) | [3,337 for 6.7.17.1](https://store.shopware.com/en/extensions/?properties=83878240c0ace36ff6101da6b6672acb) | [1,200+ certified agencies](https://www.shopware.com/en/migration/to-shopware/) | [6,600+ Hub · ≥71% growth](https://hub.shopware.com/) | [29,804 · Dec 11 2026](https://storeleads.app/reports/shopware) |
| Spree | — | — | — | [≈134 Discord](https://discord.com/api/v10/invites/Xzzd3aBSKh?with_counts=true) | [1,237 · Jul 24 2026](https://storeleads.app/reports/spreecommerce) |
| Sylius | [568 plugins](https://addons.sylius.com/en_US/taxons/plugins) | [115 for 2.3](https://addons.sylius.com/en_US/taxons/plugins) | [75 worldwide](https://sylius.com/) | [7,500+ Slack](https://sylius.com/slack/) | — |
| Vendure | [47 plugins](https://docs.vendure.io/plugins) | — | [24 partners](https://vendure.io/partners) | [≈2,265 Discord](https://discord.com/api/v10/invites/4u2aSCzDDX?with_counts=true) | — |
| Veyndo | [40 bundled app manifests](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/app-library.md) | — | — | — | — |
| WooCommerce | [1,632 product URLs incl. themes](https://woocommerce.com/sitemap.xml) | — | [184 partners](https://woocommerce.com/development-services/) | — | [4,311,835 · Dec 11 2026](https://storeleads.app/reports/woocommerce) |

<a id="gmv"></a>

### Gross merchandise volume

GMV measures the value of orders flowing through a platform. Currency, reporting periods, tax treatment and coverage differ. Figures below retain the original basis. Reviewed 2026-12-21.

| Platform or group | Reported GMV | Scope |
| --- | --- | --- |
| Medusa | [US$25bn+ per year](https://medusajs.com/enterprise) | Annual figure on Medusa’s enterprise page. No calendar year or deployment split given. |
| PrestaShop | [€22bn](https://prestashop.com/about-us/) | Vendor figure for stores worldwide. Reporting period unspecified. |
| Shopware | [€30bn · 2026](https://www.shopware.com/en/shopware-vs-shopify/) | Shopware’s 2026 platform figure, published before year-end. The vendor does not isolate Community Edition. |
| Sylius | [€7bn](https://investors.cyberfolks.pl/en/news/cyber-folks-prestashop-acquisition-europes-most-powerful-ecommerce/) | Acquirer disclosure for Sylius alone. Reporting period unspecified. |
| WooCommerce | [US$50bn+ · 2023 estimate](https://metorik.com/assets/main/metorik-insights-report.pdf#page=2) | Metorik’s estimate for WooCommerce overall, extrapolated beyond its customer sample. |
| BigCommerce | [US$31.7bn · 2025 group](https://investors.commerce.com/static-files/f3d2f5b1-d54d-46cf-9d8a-471585195b54#page=27) | Commerce group platform total including shipping and taxes. No separate BigCommerce-only figure. |
| commercetools | [US$120bn+ annualized](https://commercetools.com/blog/top-commercetools-customer-stories) | Annualized run rate disclosed in December 2026. A full year of observed sales may differ. |
| Shopify | [US$378.4bn · 2025](https://www.shopify.com/blog/gross-merchandise-value) | Full-year platform GMV. |

**No separate platform total verified** · Bagisto, Magento, OroCommerce, Saleor, Spree, Vendure, Veyndo, Adobe Commerce, Salesforce Commerce Cloud, SCAYLE. Missing data does not imply zero sales.

Adobe cites [over US$101bn annually for Magento Commerce](https://business.adobe.com/content/dam/dx/us/en/resources/merchants-quick-guide-upgrading-adobe-commerce-2/merchants-quick-guide-upgrading-adobe-commerce-2.pdf#page=9) in a historical guide. It does not separate Magento Open Source or establish current Adobe Commerce GMV. OroCommerce disclosed [over US$3bn in customer revenue in 2023](https://www.prnewswire.com/news-releases/orocommerce-unveils-unified-brand-aligned-with-vision-for-the-future-of-b2b-ecommerce-302134923.html). SCAYLE reports [€2.5bn for ABOUT YOU in FY 2025](https://www.scayle.com/case-studies/about-you/), one customer. These measures are excluded from the GMV column.

### Compatibility and adoption

![Declared extension compatibility](assets/depth.svg)

![Active issue and pull request authors and detected live stores](assets/adoption.svg)

The chart uses the four projects with Store Leads reports for the same December date. Headless systems can be hard to detect. [Other reports, publishers and BuiltWith estimates](guide/ecosystem.md) · [Repository timeline](guide/company.md).

<a id="use-cases"></a>

## Find a platform by use case

Each row requires every listed capability. A commercial plan takes precedence over an add-on, which can also cost money. Missing evidence and examples alone do not qualify. Follow the row link to check versions and dependencies.

| Requirements | All in core | Includes an add-on | Requires a commercial plan |
| --- | --- | --- | --- |
| [Admin and storefront MCP](#agentic) | Shopware†, Veyndo | Bagisto‡, Magento, PrestaShop‡, Sylius, Vendure | OroCommerce‡ |
| [Product feeds and UCP](#agentic) | Veyndo, WooCommerce | Magento, Medusa, PrestaShop, Saleor, Shopware | — |
| [Multiple channels and stock locations](#features) | Bagisto, Magento, Medusa, Saleor, Spree, Vendure | PrestaShop, WooCommerce | OroCommerce, Shopware, Sylius |
| [Company accounts, quotes and purchase approvals](#b2b) | Veyndo | — | Magento, Shopware, Sylius, Vendure |
| [Background jobs, caching and external search](#scale) | Bagisto, Magento, Shopware | Medusa, Saleor, Spree, Vendure, Veyndo‡, WooCommerce | OroCommerce |
| [Stripe, PayPal and outbound webhooks](#integrations) | — | Bagisto‡, Medusa‡, OroCommerce, PrestaShop, Shopware, Spree, Sylius‡, Veyndo, WooCommerce | Magento |

† Experimental or beta · ‡ Limited scope. [Veyndo](#source-available) is source available under VSUL 1.0. Its [release checks](https://github.com/veyndo/veyndo/blob/main/docs/status.md) are still open. Core describes where the code ships, independent of production readiness.

<a id="agentic"></a>

## 01 · Agentic commerce

Admin MCP lets an assistant work for a merchant. Storefront MCP serves shoppers. WebMCP exposes tools inside a browser session. An agent that starts checkout may still need the shopper to finish payment.

![Agentic commerce implementation matrix. The following tables contain the same results with source links.](assets/agentic.svg)

### Tools and discovery

| Platform | Admin MCP | Storefront MCP | Coding | Feeds | Assistant |
| --- | --- | --- | --- | --- | --- |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Add-on](https://github.com/mefistofeles00/bagisto-mcp-server "Independent MCP server creates and updates simple products via the Bagisto admin REST API.") | [Add-on‡](https://github.com/HeyGeeks/bagisto-mcp "HeyGeeks exposes product search, cart preview and order status. Cart editing is not listed.") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/AGENTS.md "The repository includes specific contributor guidance for agents.") | [Add-on](https://bagisto.com/en/extensions/laravel-ecommerce-google-shopping-feed/ "A separate Google Shopping Feed extension exports the product catalog.") | [Add-on](https://bagisto.com/en/extensions/laravel-chatbot-using-openai-ChatGPT-llm/ "The Bagisto chatbot extension searches products and manages a cart.") |
| [**Magento**](https://github.com/magento/magento2) | [Add-on](https://github.com/magendooro/magemcp "Independent MageMCP server exposes order search, customer records and inventory tools over Magento APIs.") | [Add-on](https://github.com/wiswes/magento "The independent WisWes module offers catalog, cart and checkout tools for its assistant.") | — | [Add-on](https://github.com/wiswes/magento "This connector sends a nightly catalog update to the WisWes index.") | [Add-on](https://commercemarketplace.adobe.com/webkul-magento2-ai-chatbot.html "Webkul lists an AI chatbot for Magento.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Paid‡](https://github.com/medusajs/medusa-mcp-plugin "The hosted Medusa Cloud connector reads store data. It does not write orders or product changes.") | — | [Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/AGENTS.md "The monorepo publishes contributor instructions for AI tools.") | [Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The Finance District plugin schedules product feed synchronization with agent platforms.") | [Add-on](https://github.com/gurvancampion/nuxt-shop-medusa/blob/187a8dd3decc28bf2cd90a85bb06498a6b950fc7/README.md "The independent Nuxt storefront includes optional shopping chat using WebMCP. Enable it with a model key in a compatible browser.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Paid](https://doc.oroinc.com/6.1/bundles/commerce/CommerceMcpBundle/ "The back-office MCP bundle is documented for Enterprise 6.1.8 and later.") | [Paid‡](https://doc.oroinc.com/bundles/commerce/FrontendCommerceMcpBundle/ "OroCommerce 7.0 documents a separate Enterprise storefront MCP bundle. Check its configured tools.") | — | — | [Paid](https://doc.oroinc.com/user/back-office/system/websites/web-configuration/general-sys-config/integrations/website-ai-agent/ "The AI Smart Agent is part of the Enterprise offering.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [Add-on](https://help-center.prestashop.com/hc/en-us/articles/31179251916178-How-to-connect-an-AI-application-to-PrestaShop-MCP-Server "Connect an assistant to the PrestaShop MCP Server module in the back office.") | [Add-on‡](https://fondouk.dev/guides/implement-ucp-prestashop/ "Fondouk exposes catalog search via MCP. The cited implementation covers read-only discovery.") | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/AGENTS.md "Contributor instructions live in the source tree.") | [Add-on](https://help-center.prestashop.com/hc/en-us/articles/28399806197138--PrestaShop-Marketing-with-Google "PrestaShop Marketing with Google connects a shop to Merchant Center.") | [Add-on](https://addons.prestashop.com/de/front-office-features-prestashop-module/96898-ai-chatbot-virtual-shopping-assistant.html "A marketplace module provides a virtual shopping assistant.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Add-on‡](https://github.com/saleor/saleor-mcp "Saleor publishes a separate, read-only MCP service for products, customers and orders.") | — | [Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/AGENTS.md "Coding conventions and development checks are supplied to agents.") | [Add-on](https://docs.saleor.io/developer/app-store/apps/google-merchant-center "The Google Merchant Center app generates a feed per sales channel and requires Saleor 3.23 or later.") | — |
| [**Shopware**](https://github.com/shopware/shopware) | [Core†](https://github.com/shopware/docs/blob/main/products/tools/mcp-server/intro.md "Native /api/_mcp since 6.7.11.0. No feature flag since 6.7.14.0. Integration credentials or OAuth from 6.7.17.0. Experimental in 6.7.") | [Core†](https://github.com/shopware/docs/blob/main/products/tools/mcp-server/store-api.md "Native /store-api/_mcp confirmed in 6.7.12.0. Shopper tools run in the sales channel with Store API authentication. Experimental in 6.7.") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/.agents/skills "The core repository includes reusable agent skills.") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/ProductExport "Sales-channel product export is built in. The official extension adds OpenAI JSONL and Google Shopping XML feeds.") | [Add-on](https://store.shopware.com/en/staw302160302814m/ai-chat-advisor-for-shopware.html "Product adviser from the Shopware Store.") |
| [**Spree**](https://github.com/spree/spree) | [Core](https://github.com/spree/spree/blob/main/docs/developer/mcp/quick-start.mdx "New Spree projects include spree_mcp in the starter. Existing installations may need to add the gem.") | — | [Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/.agents/skills "The core repository distributes coding skills.") | — | — |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Add-on](https://github.com/Sylius/AdminMcpServerPlugin "The Sylius plugin exposes administrative tools using OAuth with PKCE.") | [Add-on](https://github.com/Sylius/McpServerPlugin "The storefront plugin handles product queries and sends shoppers to a checkout URL.") | [Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/AGENTS.md "The framework publishes coding agent instructions.") | [Add-on](https://github.com/Setono/SyliusFeedPlugin "Setono provides configurable product feeds for external services.") | [Add-on](https://github.com/emporiqa/sylius "The Emporiqa integration provides an embedded shopping assistant.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start "Vendure 3.8.0+ supports the optional @vendure/mcp-plugin. The admin toolset manages products, orders, customers and stock.") | [Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start "The optional shop endpoint supports anonymous and authenticated shoppers, carts and orders.") | [Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/AGENTS.md "Contributor guidelines are supplied in the project.") | [Add-on](https://github.com/oronts/vendure-data-hub-plugin "The third-party Data Hub plugin exports product feeds to Google Merchant Center, Meta and Amazon.") | — |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/connectors.md "Merchant tools can prepare changes. Applying a change requires an authorized personal session and approval.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/agent-purchase.md "Shopper tools search the catalog, build a cart and request a quote. Merchant tools require separate rights.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/AGENTS.md "The repository includes contribution instructions for coding agents.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/product-feeds.md "Channel feeds target Google Merchant Center, Meta and OpenAI.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/frontend/src/storefront/shell/ConciergeView.tsx "The storefront includes a shopper conversation view with product selection and purchase actions.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Add-on†](https://github.com/woocommerce/woocommerce/blob/trunk/docs/features/mcp/README.md "WooCommerce registers abilities. Install the WordPress MCP Adapter for direct access or connect via WordPress.com. The integration is in developer preview.") | [Demo](https://github.com/Oakhampton1111/cartagent/blob/af88e50b0b691b47df751a37eb2842570aef4f05/README.md "CartAgent documents a demo endpoint for product lookup, cart preparation and a checkout handoff. No built-in shopper endpoint is inferred.") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/AGENTS.md "The repository contains guidance for coding agents.") | [Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/Internal/ProductFeed "The product feed implementation includes a UCP product mapper. Setup and channel eligibility still apply.") | [Add-on](https://woocommerce.com/document/ai-shopping-assistant/ "The separate shopping assistant integrates with WooCommerce.") |

<details><summary>Implementation notes and sources</summary>

**Bagisto**

- [Merchant MCP server · Add-on](https://github.com/mefistofeles00/bagisto-mcp-server) — Independent MCP server creates and updates simple products via the Bagisto admin REST API.
- [Storefront MCP · Add-on‡](https://github.com/HeyGeeks/bagisto-mcp) — HeyGeeks exposes product search, cart preview and order status. Cart editing is not listed.
- [Coding agent guidance · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/AGENTS.md) — The repository includes specific contributor guidance for agents.
- [Product feeds · Add-on](https://bagisto.com/en/extensions/laravel-ecommerce-google-shopping-feed/) — A separate Google Shopping Feed extension exports the product catalog.
- [Shopping assistant · Add-on](https://bagisto.com/en/extensions/laravel-chatbot-using-openai-ChatGPT-llm/) — The Bagisto chatbot extension searches products and manages a cart.

**Magento**

- [Merchant MCP server · Add-on](https://github.com/magendooro/magemcp) — Independent MageMCP server exposes order search, customer records and inventory tools over Magento APIs.
- [Storefront MCP · Add-on](https://github.com/wiswes/magento) — The independent WisWes module offers catalog, cart and checkout tools for its assistant.
- [Product feeds · Add-on](https://github.com/wiswes/magento) — This connector sends a nightly catalog update to the WisWes index.
- [Shopping assistant · Add-on](https://commercemarketplace.adobe.com/webkul-magento2-ai-chatbot.html) — Webkul lists an AI chatbot for Magento.

**Medusa**

- [Merchant MCP server · Paid‡](https://github.com/medusajs/medusa-mcp-plugin) — The hosted Medusa Cloud connector reads store data. It does not write orders or product changes.
- [Coding agent guidance · Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/AGENTS.md) — The monorepo publishes contributor instructions for AI tools.
- [Product feeds · Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce) — The Finance District plugin schedules product feed synchronization with agent platforms.
- [Shopping assistant · Add-on](https://github.com/gurvancampion/nuxt-shop-medusa/blob/187a8dd3decc28bf2cd90a85bb06498a6b950fc7/README.md) — The independent Nuxt storefront includes optional shopping chat using WebMCP. Enable it with a model key in a compatible browser.

**OroCommerce**

- [Merchant MCP server · Paid](https://doc.oroinc.com/6.1/bundles/commerce/CommerceMcpBundle/) — The back-office MCP bundle is documented for Enterprise 6.1.8 and later.
- [Storefront MCP · Paid‡](https://doc.oroinc.com/bundles/commerce/FrontendCommerceMcpBundle/) — OroCommerce 7.0 documents a separate Enterprise storefront MCP bundle. Check its configured tools.
- [Shopping assistant · Paid](https://doc.oroinc.com/user/back-office/system/websites/web-configuration/general-sys-config/integrations/website-ai-agent/) — The AI Smart Agent is part of the Enterprise offering.

**PrestaShop**

- [Merchant MCP server · Add-on](https://help-center.prestashop.com/hc/en-us/articles/31179251916178-How-to-connect-an-AI-application-to-PrestaShop-MCP-Server) — Connect an assistant to the PrestaShop MCP Server module in the back office.
- [Storefront MCP · Add-on‡](https://fondouk.dev/guides/implement-ucp-prestashop/) — Fondouk exposes catalog search via MCP. The cited implementation covers read-only discovery.
- [Coding agent guidance · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/AGENTS.md) — Contributor instructions live in the source tree.
- [Product feeds · Add-on](https://help-center.prestashop.com/hc/en-us/articles/28399806197138--PrestaShop-Marketing-with-Google) — PrestaShop Marketing with Google connects a shop to Merchant Center.
- [Shopping assistant · Add-on](https://addons.prestashop.com/de/front-office-features-prestashop-module/96898-ai-chatbot-virtual-shopping-assistant.html) — A marketplace module provides a virtual shopping assistant.

**Saleor**

- [Merchant MCP server · Add-on‡](https://github.com/saleor/saleor-mcp) — Saleor publishes a separate, read-only MCP service for products, customers and orders.
- [Coding agent guidance · Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/AGENTS.md) — Coding conventions and development checks are supplied to agents.
- [Product feeds · Add-on](https://docs.saleor.io/developer/app-store/apps/google-merchant-center) — The Google Merchant Center app generates a feed per sales channel and requires Saleor 3.23 or later.

**Shopware**

- [Merchant MCP server · Core†](https://github.com/shopware/docs/blob/main/products/tools/mcp-server/intro.md) — Native /api/_mcp since 6.7.11.0. No feature flag since 6.7.14.0. Integration credentials or OAuth from 6.7.17.0. Experimental in 6.7.
- [Storefront MCP · Core†](https://github.com/shopware/docs/blob/main/products/tools/mcp-server/store-api.md) — Native /store-api/_mcp confirmed in 6.7.12.0. Shopper tools run in the sales channel with Store API authentication. Experimental in 6.7.
- [Coding agent guidance · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/.agents/skills) — The core repository includes reusable agent skills.
- [Product feeds · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/ProductExport) — Sales-channel product export is built in. The official extension adds OpenAI JSONL and Google Shopping XML feeds.
- [Shopping assistant · Add-on](https://store.shopware.com/en/staw302160302814m/ai-chat-advisor-for-shopware.html) — Product adviser from the Shopware Store.

**Spree**

- [Merchant MCP server · Core](https://github.com/spree/spree/blob/main/docs/developer/mcp/quick-start.mdx) — New Spree projects include spree_mcp in the starter. Existing installations may need to add the gem.
- [Coding agent guidance · Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/.agents/skills) — The core repository distributes coding skills.

**Sylius**

- [Merchant MCP server · Add-on](https://github.com/Sylius/AdminMcpServerPlugin) — The Sylius plugin exposes administrative tools using OAuth with PKCE.
- [Storefront MCP · Add-on](https://github.com/Sylius/McpServerPlugin) — The storefront plugin handles product queries and sends shoppers to a checkout URL.
- [Coding agent guidance · Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/AGENTS.md) — The framework publishes coding agent instructions.
- [Product feeds · Add-on](https://github.com/Setono/SyliusFeedPlugin) — Setono provides configurable product feeds for external services.
- [Shopping assistant · Add-on](https://github.com/emporiqa/sylius) — The Emporiqa integration provides an embedded shopping assistant.

**Vendure**

- [Merchant MCP server · Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start) — Vendure 3.8.0+ supports the optional @vendure/mcp-plugin. The admin toolset manages products, orders, customers and stock.
- [Storefront MCP · Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start) — The optional shop endpoint supports anonymous and authenticated shoppers, carts and orders.
- [Coding agent guidance · Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/AGENTS.md) — Contributor guidelines are supplied in the project.
- [Product feeds · Add-on](https://github.com/oronts/vendure-data-hub-plugin) — The third-party Data Hub plugin exports product feeds to Google Merchant Center, Meta and Amazon.

**Veyndo**

- [Merchant MCP server · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/connectors.md) — Merchant tools can prepare changes. Applying a change requires an authorized personal session and approval.
- [Storefront MCP · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/agent-purchase.md) — Shopper tools search the catalog, build a cart and request a quote. Merchant tools require separate rights.
- [Coding agent guidance · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/AGENTS.md) — The repository includes contribution instructions for coding agents.
- [Product feeds · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/product-feeds.md) — Channel feeds target Google Merchant Center, Meta and OpenAI.
- [Shopping assistant · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/frontend/src/storefront/shell/ConciergeView.tsx) — The storefront includes a shopper conversation view with product selection and purchase actions.

**WooCommerce**

- [Merchant MCP server · Add-on†](https://github.com/woocommerce/woocommerce/blob/trunk/docs/features/mcp/README.md) — WooCommerce registers abilities. Install the WordPress MCP Adapter for direct access or connect via WordPress.com. The integration is in developer preview.
- [Storefront MCP · Lab](https://github.com/Oakhampton1111/cartagent/blob/af88e50b0b691b47df751a37eb2842570aef4f05/README.md) — CartAgent documents a demo endpoint for product lookup, cart preparation and a checkout handoff. No built-in shopper endpoint is inferred.
- [Coding agent guidance · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/AGENTS.md) — The repository contains guidance for coding agents.
- [Product feeds · Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/Internal/ProductFeed) — The product feed implementation includes a UCP product mapper. Setup and channel eligibility still apply.
- [Shopping assistant · Add-on](https://woocommerce.com/document/ai-shopping-assistant/) — The separate shopping assistant integrates with WooCommerce.

</details>

### Protocols and checkout

| Platform | UCP | ACP | WebMCP | MCP Apps | Start checkout |
| --- | --- | --- | --- | --- | --- |
| [**Bagisto**](https://github.com/bagisto/bagisto) | — | — | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Shop/src/Resources/views/components/layouts/webmcp.blade.php "The bundled storefront declares browser tools. The browser also needs to implement WebMCP.") | — | — |
| [**Magento**](https://github.com/magento/magento2) | [xpay](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/README.md "Independent xpay sidecar supports catalog, carts, checkout and order lookup. The storefront handles payment.") | [xpay‡](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/README.md "The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.") | [Add-on](https://github.com/angeo-dev/module-webmcp/blob/7b87be89d36ae59f6d419252427af089f34244f8/README.md "The independent Angeo module provides catalog search and cart tools in a compatible browser.") | — | [Handoff‡](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/src/adapter.ts "The sidecar hands off a prefilled cart to the storefront for payment.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The independent Finance District plugin documents catalog search, checkout sessions, payment handlers and order tracking.") | [Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The Finance District plugin implements checkout sessions. It is an independent integration.") | [Storefront](https://github.com/gurvancampion/nuxt-shop-medusa/blob/187a8dd3decc28bf2cd90a85bb06498a6b950fc7/README.md "Independent Nuxt storefront for Medusa v2. Browser tools act within the shopper session.") | — | [Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The plugin provides checkout endpoints, subject to merchant configuration.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | — | — | — | — | — |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [xpay](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/README.md "The independent xpay service documents catalog search, cart, checkout and order lookup. It returns a storefront URL for payment.") | [xpay‡](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/README.md "The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.") | [Add-on](https://github.com/feedtrix/feedtrix-prestashop/blob/8d53fa5d0370a5dcdf03cc598f235fbc08c07c8a/README.md "FeedTrix exposes product and cart tools in the browser. The author reports testing on 8.2.9 and lists PrestaShop 9 testing as pending.") | — | [Handoff‡](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/src/adapter.ts "The xpay adapter prepares a cart and returns the storefront checkout URL for payment.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Nimara](https://github.com/mirumee/nimara-ecommerce/blob/main/apps/docs/versioned_docs/version-1.15.0/ucp-integration.md "Nimara implements catalog, cart, checkout sessions and order lookup in its Saleor storefront.") | [xpay‡](https://github.com/xpaysh/agentic-commerce-for-saleor/blob/eb190dd04b9abc67e82c3b28b58f405e473b9ae2/README.md "The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.") | [Demo](https://github.com/signettai/storefront-webmcp/blob/143740ec13eedf86062c861194ad2038599fe4b6/README.md "Signett demo on Saleor Paper. An agent prepares a checkout for merchant review.") | — | [Add-on](https://github.com/mirumee/nimara-ecommerce/blob/main/apps/docs/versioned_docs/version-1.15.0/ucp-integration.md "Nimara implements checkout creation, updates, completion and cancellation in the storefront.") |
| [**Shopware**](https://github.com/shopware/shopware) | [Official add-on](https://github.com/shopware/agentic-commerce/tree/1.6.0/src/Ucp/Capability "Official Agentic Commerce 1.6.0 implements UCP 2026-08-25 for catalog, cart, checkout, orders, discounts and identity linking. Tokenization requires a compatible payment handler.") | [2025 API‡](https://github.com/sthamann/ACP-shopware/blob/ded4ce8400abe017d0169c5284f7997fd3c4774b/README.md "Separate plugin by the directory maintainer. It targets the 2025-09-29 API version and documents checkout session creation, updates, completion and cancellation. Current client compatibility is unverified.") | [Add-on†](https://github.com/agentic-commerce-lab/webmcp-plugin "The WebMCP research plugin exposes catalog, category and cart tools in a browser session. It excludes checkout and payment.") | [Lab](https://github.com/agentic-commerce-lab/swag-mcp-app "The demo presents products and a cart in the MCP host. The shopper completes checkout in a browser.") | [Add-on](https://github.com/shopware/agentic-commerce/blob/1.6.0/src/Resources/config/services.php "Checkout can place orders. The plugin registers invoice, prepayment and cash-on-delivery handlers. The sales channel determines which can be used.") |
| [**Spree**](https://github.com/spree/spree) | — | — | [Storefront](https://github.com/spree/storefront/blob/952ad9e101c2bdb72e02f6b9a8dfb3fa34885011/README.md "The separate first-party Next.js storefront registers snapshot, query and act tools. Payment and placing the order remain with the shopper.") | — | — |
| [**Sylius**](https://github.com/Sylius/Sylius) | — | — | [Add-on‡](https://github.com/ohartwig/sylius-webmcp/blob/c207de053e5e87a9deb15a9aaf7e2a99a5f05fe3/README.md "Independent storefront plugin for Sylius 2.2/2.3. Product search requires a separate feed endpoint.") | — | [Handoff‡](https://github.com/Sylius/McpServerPlugin "The plugin starts checkout and returns a URL for the shopper to finish.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | — | — | — | — | [Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start "The shop toolset covers a cart and placing orders.") |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/src/ucp/README.md "Veyndo maps UCP 2026-08-25 discovery, cart transfer, checkout and consent to its own operations. B2B negotiation is a Veyndo extension.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/src/acp/mod.rs "The checkout adapter targets ACP 2026-04-17 and handles session creation, updates, completion and cancellation.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/agentic-commerce.md "Storefront browser tools share the native catalog and cart operations. Browser support is required.") | [Lab‡](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/product-guide-mcp-app.md "The Product Guide example displays product cards inside Veyndo chat. Portability to other hosts is unverified.") | [Core‡](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/agent-purchase.md "An MCP client can submit checkout.complete. The documented demo simulates payment.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/StoreApi/Routes/V1/Ucp "WooCommerce ships catalog, cart and checkout session routes. Enable AI shopping and connect a compatible service.") | [Add-on](https://github.com/webvijayi/instant-checkout-via-acp-agentic-commerce-for-woocommerce/blob/1e8e33a22ef631ed582fa6ba52443390fb53725e/includes/class-icvaac-api-endpoints.php "Independent WooCommerce plugin registers ACP checkout session routes. Service onboarding and payment processing require separate verification.") | [Add-on](https://github.com/kulkarnitech/WP-WebMCP "This independent WordPress plugin includes WooCommerce tools.") | — | [Handoff‡](https://woocommerce.com/document/woocommerce-ai/agentic-commerce/ "The assistant can start checkout. The documented shopping flow sends the shopper to the store to complete the order.") |

<details><summary>Implementation notes and sources</summary>

**Bagisto**

- [WebMCP · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Shop/src/Resources/views/components/layouts/webmcp.blade.php) — The bundled storefront declares browser tools. The browser also needs to implement WebMCP.

**Magento**

- [UCP · Add-on](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/README.md) — Independent xpay sidecar supports catalog, carts, checkout and order lookup. The storefront handles payment.
- [ACP · Add-on‡](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/README.md) — The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.
- [WebMCP · Add-on](https://github.com/angeo-dev/module-webmcp/blob/7b87be89d36ae59f6d419252427af089f34244f8/README.md) — The independent Angeo module provides catalog search and cart tools in a compatible browser.
- [Agent checkout · Add-on‡](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/src/adapter.ts) — The sidecar hands off a prefilled cart to the storefront for payment.

**Medusa**

- [UCP · Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce) — The independent Finance District plugin documents catalog search, checkout sessions, payment handlers and order tracking.
- [ACP · Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce) — The Finance District plugin implements checkout sessions. It is an independent integration.
- [WebMCP · Add-on](https://github.com/gurvancampion/nuxt-shop-medusa/blob/187a8dd3decc28bf2cd90a85bb06498a6b950fc7/README.md) — Independent Nuxt storefront for Medusa v2. Browser tools act within the shopper session.
- [Agent checkout · Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce) — The plugin provides checkout endpoints, subject to merchant configuration.

**PrestaShop**

- [UCP · Add-on](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/README.md) — The independent xpay service documents catalog search, cart, checkout and order lookup. It returns a storefront URL for payment.
- [ACP · Add-on‡](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/README.md) — The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.
- [WebMCP · Add-on](https://github.com/feedtrix/feedtrix-prestashop/blob/8d53fa5d0370a5dcdf03cc598f235fbc08c07c8a/README.md) — FeedTrix exposes product and cart tools in the browser. The author reports testing on 8.2.9 and lists PrestaShop 9 testing as pending.
- [Agent checkout · Add-on‡](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/src/adapter.ts) — The xpay adapter prepares a cart and returns the storefront checkout URL for payment.

**Saleor**

- [UCP · Add-on](https://github.com/mirumee/nimara-ecommerce/blob/main/apps/docs/versioned_docs/version-1.15.0/ucp-integration.md) — Nimara implements catalog, cart, checkout sessions and order lookup in its Saleor storefront.
- [ACP · Add-on‡](https://github.com/xpaysh/agentic-commerce-for-saleor/blob/eb190dd04b9abc67e82c3b28b58f405e473b9ae2/README.md) — The independent xpay service exposes ACP checkout sessions. Its adapter hands payment to the storefront.
- [WebMCP · Lab](https://github.com/signettai/storefront-webmcp/blob/143740ec13eedf86062c861194ad2038599fe4b6/README.md) — Signett demo on Saleor Paper. An agent prepares a checkout for merchant review.
- [Agent checkout · Add-on](https://github.com/mirumee/nimara-ecommerce/blob/main/apps/docs/versioned_docs/version-1.15.0/ucp-integration.md) — Nimara implements checkout creation, updates, completion and cancellation in the storefront.

**Shopware**

- [UCP · Add-on](https://github.com/shopware/agentic-commerce/tree/1.6.0/src/Ucp/Capability) — Official Agentic Commerce 1.6.0 implements UCP 2026-08-25 for catalog, cart, checkout, orders, discounts and identity linking. Tokenization requires a compatible payment handler.
- [ACP · Add-on‡](https://github.com/sthamann/ACP-shopware/blob/ded4ce8400abe017d0169c5284f7997fd3c4774b/README.md) — Separate plugin by the directory maintainer. It targets the 2025-09-29 API version and documents checkout session creation, updates, completion and cancellation. Current client compatibility is unverified.
- [WebMCP · Add-on†](https://github.com/agentic-commerce-lab/webmcp-plugin) — The WebMCP research plugin exposes catalog, category and cart tools in a browser session. It excludes checkout and payment.
- [MCP Apps · Lab](https://github.com/agentic-commerce-lab/swag-mcp-app) — The demo presents products and a cart in the MCP host. The shopper completes checkout in a browser.
- [Agent checkout · Add-on](https://github.com/shopware/agentic-commerce/blob/1.6.0/src/Resources/config/services.php) — Checkout can place orders. The plugin registers invoice, prepayment and cash-on-delivery handlers. The sales channel determines which can be used.

**Spree**

- [WebMCP · Add-on](https://github.com/spree/storefront/blob/952ad9e101c2bdb72e02f6b9a8dfb3fa34885011/README.md) — The separate first-party Next.js storefront registers snapshot, query and act tools. Payment and placing the order remain with the shopper.

**Sylius**

- [WebMCP · Add-on‡](https://github.com/ohartwig/sylius-webmcp/blob/c207de053e5e87a9deb15a9aaf7e2a99a5f05fe3/README.md) — Independent storefront plugin for Sylius 2.2/2.3. Product search requires a separate feed endpoint.
- [Agent checkout · Add-on‡](https://github.com/Sylius/McpServerPlugin) — The plugin starts checkout and returns a URL for the shopper to finish.

**Vendure**

- [Agent checkout · Add-on](https://docs.vendure.io/current/framework/mcp-server/quick-start) — The shop toolset covers a cart and placing orders.

**Veyndo**

- [UCP · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/src/ucp/README.md) — Veyndo maps UCP 2026-08-25 discovery, cart transfer, checkout and consent to its own operations. B2B negotiation is a Veyndo extension.
- [ACP · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/src/acp/mod.rs) — The checkout adapter targets ACP 2026-04-17 and handles session creation, updates, completion and cancellation.
- [WebMCP · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/agentic-commerce.md) — Storefront browser tools share the native catalog and cart operations. Browser support is required.
- [MCP Apps · Lab‡](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/product-guide-mcp-app.md) — The Product Guide example displays product cards inside Veyndo chat. Portability to other hosts is unverified.
- [Agent checkout · Core‡](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/agent-purchase.md) — An MCP client can submit checkout.complete. The documented demo simulates payment.

**WooCommerce**

- [UCP · Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/StoreApi/Routes/V1/Ucp) — WooCommerce ships catalog, cart and checkout session routes. Enable AI shopping and connect a compatible service.
- [ACP · Add-on](https://github.com/webvijayi/instant-checkout-via-acp-agentic-commerce-for-woocommerce/blob/1e8e33a22ef631ed582fa6ba52443390fb53725e/includes/class-icvaac-api-endpoints.php) — Independent WooCommerce plugin registers ACP checkout session routes. Service onboarding and payment processing require separate verification.
- [WebMCP · Add-on](https://github.com/kulkarnitech/WP-WebMCP) — This independent WordPress plugin includes WooCommerce tools.
- [Agent checkout · Core‡](https://woocommerce.com/document/woocommerce-ai/agentic-commerce/) — The assistant can start checkout. The documented shopping flow sends the shopper to the store to complete the order.

</details>

### UCP coverage

The published integrations differ in scope. Each entry describes the linked implementation. Payment availability depends on the shop, provider and connecting service.

| UCP platform | Integration | Documented scope |
| --- | --- | --- |
| [**Magento**](https://github.com/magento/magento2) | [xpay](https://github.com/xpaysh/agentic-commerce-for-magento/blob/37aefa17321374d6fff6af867fe45df03f2826f7/README.md "Independent xpay sidecar supports catalog, carts, checkout and order lookup. The storefront handles payment.") | Independent xpay sidecar supports catalog, carts, checkout and order lookup. The storefront handles payment. |
| [**Medusa**](https://github.com/medusajs/medusa) | [Add-on](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The independent Finance District plugin documents catalog search, checkout sessions, payment handlers and order tracking.") | The independent Finance District plugin documents catalog search, checkout sessions, payment handlers and order tracking. |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [xpay](https://github.com/xpaysh/agentic-commerce-for-prestashop/blob/df19c7b932f18ddacd6551c4bf45f899abd528eb/README.md "The independent xpay service documents catalog search, cart, checkout and order lookup. It returns a storefront URL for payment.") | The independent xpay service documents catalog search, cart, checkout and order lookup. It returns a storefront URL for payment. |
| [**Saleor**](https://github.com/saleor/saleor) | [Nimara](https://github.com/mirumee/nimara-ecommerce/blob/main/apps/docs/versioned_docs/version-1.15.0/ucp-integration.md "Nimara implements catalog, cart, checkout sessions and order lookup in its Saleor storefront.") | Nimara implements catalog, cart, checkout sessions and order lookup in its Saleor storefront. |
| [**Shopware**](https://github.com/shopware/shopware) | [Official add-on](https://github.com/shopware/agentic-commerce/tree/1.6.0/src/Ucp/Capability "Official Agentic Commerce 1.6.0 implements UCP 2026-08-25 for catalog, cart, checkout, orders, discounts and identity linking. Tokenization requires a compatible payment handler.") | Official Agentic Commerce 1.6.0 implements UCP 2026-08-25 for catalog, cart, checkout, orders, discounts and identity linking. Tokenization requires a compatible payment handler. |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/src/ucp/README.md "Veyndo maps UCP 2026-08-25 discovery, cart transfer, checkout and consent to its own operations. B2B negotiation is a Veyndo extension.") | Veyndo maps UCP 2026-08-25 discovery, cart transfer, checkout and consent to its own operations. B2B negotiation is a Veyndo extension. |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/StoreApi/Routes/V1/Ucp "WooCommerce ships catalog, cart and checkout session routes. Enable AI shopping and connect a compatible service.") | WooCommerce ships catalog, cart and checkout session routes. Enable AI shopping and connect a compatible service. |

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
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Type/Configurable.php "Configurable products") | [Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/CartRule "Cart rule package") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Core/src/Models/Channel.php "Channel model") | [Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Inventory "Inventory sources") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Inventory/src/Models/InventorySource.php "Inventory sources") |
| [**Magento**](https://github.com/magento/magento2) | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/ConfigurableProduct "Configurable products") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/SalesRule "Cart price rules") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Store "Websites, stores and store views") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/CatalogInventory "Catalog inventory contracts") | [Core](https://github.com/magento/inventory "Magento Inventory Management supports sources and stocks as separate modules.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/product/src/models/product-variant.ts "Variant model") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/promotion "Promotion module") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/sales-channel "Sales channel module") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/inventory "Inventory module") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/stock-location "Stock locations") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Entity/Product.php "Configurable products and variants") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PromotionBundle "Promotion bundle") | [Paid](https://doc.oroinc.com/user/back-office/system/websites/manage/ "Multi-website management requires Enterprise.") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/InventoryBundle "Inventory bundle") | [Paid](https://doc.oroinc.com/user/back-office/products/products/manage/manage-inventory/ "The multi-warehouse feature requires Enterprise.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Combination.php "Product combinations") | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/CartRule.php "Cart rules") | [Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/src/Core/Multistore "Multistore management") | [Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/stock "Stock classes") | [Add-on](https://addons.prestashop.com/en/stock-inventory-management/99630-multi-warehouse-stock-management-stock-per-location.html "A marketplace module tracks stock per warehouse and location.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/product/models.py "ProductVariant model") | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/discount "Discount models and rules") | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/channel "Channel configuration") | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/warehouse "Warehouse stocks") | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/warehouse "Warehouses") |
| [**Shopware**](https://github.com/shopware/shopware) | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductConfiguratorSetting "Configurator options") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Checkout/Promotion "Promotion rules") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/System/SalesChannel "Sales channels") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Stock "Product stock storage") | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-beyond/multi-inventory/ "Multi-inventory is documented for Beyond.") |
| [**Spree**](https://github.com/spree/spree) | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/app/models/spree/variant.rb "Variant model") | [Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/user/promotions "Promotion rules in the admin") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/channels.mdx "Sales channels") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/inventory.mdx "Stock items") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/inventory.mdx "Stock locations") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Product/Model/ProductVariant.php "Product variant model") | [Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/PromotionBundle "Promotion bundle") | [Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/ChannelBundle "Channel bundle") | [Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Inventory "Inventory component") | [Paid](https://sylius.com/plus/ "Multi-source inventory is part of Sylius Plus.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/product-variant "Product variant entity") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/promotion "Promotion entity") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/channel "Channel entity") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/stock-level "Stock levels") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/stock-location "Stock locations") |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/features.md "Child SKUs have separate prices and stock.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/features.md "Checkout supports coupon entry and server-calculated discounts.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/channel-management.md "Multiple sales channels can use different storefront and catalog settings in one tenant.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/features.md "The catalog tracks SKU inventory and checks availability.") | — |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-product-variable.php "Variable products") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-coupon.php "Coupon codes") | [Add-on](https://woocommerce.com/document/multi-store-manager/ "Multi Store Manager creates location-based stores with separate products, prices, stock and orders on one site.") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/wc-stock-functions.php "Stock functions") | [Add-on](https://woocommerce.com/products/multi-location-inventory-management/ "Extendons provides location-specific inventory.") |

<details><summary>Implementation notes and sources</summary>

**Bagisto**

- [Product variants · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Type/Configurable.php) — Configurable products
- [Promotions · Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/CartRule) — Cart rule package
- [Multiple channels · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Core/src/Models/Channel.php) — Channel model
- [Stock tracking · Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Inventory) — Inventory sources
- [Multiple stock locations · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Inventory/src/Models/InventorySource.php) — Inventory sources

**Magento**

- [Product variants · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/ConfigurableProduct) — Configurable products
- [Promotions · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/SalesRule) — Cart price rules
- [Multiple channels · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Store) — Websites, stores and store views
- [Stock tracking · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/CatalogInventory) — Catalog inventory contracts
- [Multiple stock locations · Core](https://github.com/magento/inventory) — Magento Inventory Management supports sources and stocks as separate modules.

**Medusa**

- [Product variants · Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/product/src/models/product-variant.ts) — Variant model
- [Promotions · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/promotion) — Promotion module
- [Multiple channels · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/sales-channel) — Sales channel module
- [Stock tracking · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/inventory) — Inventory module
- [Multiple stock locations · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/stock-location) — Stock locations

**OroCommerce**

- [Product variants · Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Entity/Product.php) — Configurable products and variants
- [Promotions · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PromotionBundle) — Promotion bundle
- [Multiple channels · Paid](https://doc.oroinc.com/user/back-office/system/websites/manage/) — Multi-website management requires Enterprise.
- [Stock tracking · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/InventoryBundle) — Inventory bundle
- [Multiple stock locations · Paid](https://doc.oroinc.com/user/back-office/products/products/manage/manage-inventory/) — The multi-warehouse feature requires Enterprise.

**PrestaShop**

- [Product variants · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Combination.php) — Product combinations
- [Promotions · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/CartRule.php) — Cart rules
- [Multiple channels · Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/src/Core/Multistore) — Multistore management
- [Stock tracking · Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/stock) — Stock classes
- [Multiple stock locations · Add-on](https://addons.prestashop.com/en/stock-inventory-management/99630-multi-warehouse-stock-management-stock-per-location.html) — A marketplace module tracks stock per warehouse and location.

**Saleor**

- [Product variants · Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/product/models.py) — ProductVariant model
- [Promotions · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/discount) — Discount models and rules
- [Multiple channels · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/channel) — Channel configuration
- [Stock tracking · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/warehouse) — Warehouse stocks
- [Multiple stock locations · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/warehouse) — Warehouses

**Shopware**

- [Product variants · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductConfiguratorSetting) — Configurator options
- [Promotions · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Checkout/Promotion) — Promotion rules
- [Multiple channels · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/System/SalesChannel) — Sales channels
- [Stock tracking · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Stock) — Product stock storage
- [Multiple stock locations · Paid](https://docs.shopware.com/en/shopware-6/features/shopware-beyond/multi-inventory/) — Multi-inventory is documented for Beyond.

**Spree**

- [Product variants · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/app/models/spree/variant.rb) — Variant model
- [Promotions · Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/user/promotions) — Promotion rules in the admin
- [Multiple channels · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/channels.mdx) — Sales channels
- [Stock tracking · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/inventory.mdx) — Stock items
- [Multiple stock locations · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/inventory.mdx) — Stock locations

**Sylius**

- [Product variants · Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Product/Model/ProductVariant.php) — Product variant model
- [Promotions · Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/PromotionBundle) — Promotion bundle
- [Multiple channels · Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/ChannelBundle) — Channel bundle
- [Stock tracking · Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Inventory) — Inventory component
- [Multiple stock locations · Paid](https://sylius.com/plus/) — Multi-source inventory is part of Sylius Plus.

**Vendure**

- [Product variants · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/product-variant) — Product variant entity
- [Promotions · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/promotion) — Promotion entity
- [Multiple channels · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/channel) — Channel entity
- [Stock tracking · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/stock-level) — Stock levels
- [Multiple stock locations · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/stock-location) — Stock locations

**Veyndo**

- [Product variants · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/features.md) — Child SKUs have separate prices and stock.
- [Promotions · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/features.md) — Checkout supports coupon entry and server-calculated discounts.
- [Multiple channels · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/channel-management.md) — Multiple sales channels can use different storefront and catalog settings in one tenant.
- [Stock tracking · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/features.md) — The catalog tracks SKU inventory and checks availability.

**WooCommerce**

- [Product variants · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-product-variable.php) — Variable products
- [Promotions · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-coupon.php) — Coupon codes
- [Multiple channels · Add-on](https://woocommerce.com/document/multi-store-manager/) — Multi Store Manager creates location-based stores with separate products, prices, stock and orders on one site.
- [Stock tracking · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/wc-stock-functions.php) — Stock functions
- [Multiple stock locations · Add-on](https://woocommerce.com/products/multi-location-inventory-management/) — Extendons provides location-specific inventory.

</details>

A channel can mean a store view, sales context or website. These models differ in how they share catalogs, customers and inventory. Stock tracking alone says nothing about multi-warehouse allocation.

<a id="b2b"></a>

## 03 · B2B capabilities

| Platform | Companies | Quotes | Approvals | Buyer pricing |
| --- | --- | --- | --- | --- |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Add-on](https://docs.bagisto.com/b2b-ecommerce-platform/introduction.html "Bagisto B2B Suite adds company accounts and team access.") | [Add-on](https://docs.bagisto.com/b2b-ecommerce-platform/request-for-quote "The B2B Suite adds a request for quote workflow.") | — | [Core · groups‡](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Models/ProductCustomerGroupPrice.php "Product prices can target a customer group.") |
| [**Magento**](https://github.com/magento/magento2) | [Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction "Company accounts require Adobe Commerce B2B, a separate commercial edition.") | [Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction "Negotiable quotes belong to Adobe Commerce B2B.") | [Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction "Company purchase orders and approvals require Adobe Commerce B2B.") | [Core · groups‡](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Catalog/Model/Product/Attribute/Backend/Tierprice.php "Tier pricing includes customer group scope.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Lab](https://docs.medusajs.com/resources/recipes/b2b "The B2B recipe describes building company structures with modules and custom data.") | [Lab](https://docs.medusajs.com/resources/examples/guides/quote-management "An implementation guide supplies custom models and workflows.") | — | [Core · groups‡](https://docs.medusajs.com/resources/recipes/b2b "Price lists can target a customer group.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Core](https://github.com/oroinc/customer-portal/tree/HEAD/src/Oro/Bundle/CustomerBundle "The public customer portal models customers and their individual users.") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/RFPBundle "The public bundle implements requests for proposals alongside the quote model.") | — | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle "The pricing bundle provides price lists and customer pricing.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | — | [Add-on](https://prestashop.com/blog/resources/b2b-guide-prestashop/ "PrestaShop describes third-party modules for quote requests.") | — | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/SpecificPrice.php "Specific prices can target customers or customer groups.") |
| [**Saleor**](https://github.com/saleor/saleor) | — | — | — | — |
| [**Shopware**](https://github.com/shopware/shopware) | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/ "Employee Management supports company roles and subaccounts. Requires Shopware Commercial on Evolve or higher.") | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/ "Merchants can prepare quotes for buyers to review. Requires Shopware Commercial on Evolve or higher.") | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/ "Purchasing permissions and approval workflows are configurable. Requires Shopware Commercial on Evolve or higher.") | [Core · groups‡](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductPrice "Core rules support customer groups. The separate customer-specific pricing feature is in Beyond.") |
| [**Spree**](https://github.com/spree/spree) | [Core](https://spreecommerce.org/docs/developer/core-concepts/companies "Spree core models companies, contacts and locations.") | — | [Paid](https://github.com/spree/spree "The Enterprise edition adds role-based approval chains.") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/pricing.mdx "Price lists include group and quantity rules.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/ "Sylius B2B Suite adds organizations and delegated administration.") | [Paid](https://sylius.com/blog/news/requests-for-quotation-rfq/ "RFQ is a module of Sylius Plus.") | [Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/ "B2B Suite 4.0 adds order approval rules.") | [Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/ "B2B Suite offers price lists per organization.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Paid](https://docs.vendure.io/capabilities/company-accounts "Company accounts and scoped memberships are offered in Vendure’s paid plans.") | [Paid](https://docs.vendure.io/current/guides/capabilities/quote-requests "The commercial B2B offering supports quote requests.") | [Paid](https://docs.vendure.io/capabilities/order-approvals "Paid B2B plans support approval rules for company orders.") | [Paid](https://docs.vendure.io/capabilities/contract-pricing "Contract pricing is listed under the paid B2B offering.") |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/b2b-commerce.md "Purchasing units group company users with separate permissions.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/b2b-commerce.md "A merchant can offer time-limited prices on a company cart.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/b2b-commerce.md "A different authorized employee reviews the cart when a threshold is reached.") | [Core · groups‡](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/features.md "Customer groups can have different price tiers.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/ "Extend B2B adds company profiles, users and roles.") | [Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/ "Extend B2B adds a request and negotiation workflow.") | — | [Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/ "The extension adds personalized price lists.") |

<details><summary>Implementation notes and sources</summary>

**Bagisto**

- [Company accounts · Add-on](https://docs.bagisto.com/b2b-ecommerce-platform/introduction.html) — Bagisto B2B Suite adds company accounts and team access.
- [Negotiated quotes · Add-on](https://docs.bagisto.com/b2b-ecommerce-platform/request-for-quote) — The B2B Suite adds a request for quote workflow.
- [Buyer-specific pricing · Core‡](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Models/ProductCustomerGroupPrice.php) — Product prices can target a customer group.

**Magento**

- [Company accounts · Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction) — Company accounts require Adobe Commerce B2B, a separate commercial edition.
- [Negotiated quotes · Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction) — Negotiable quotes belong to Adobe Commerce B2B.
- [Order approvals · Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction) — Company purchase orders and approvals require Adobe Commerce B2B.
- [Buyer-specific pricing · Core‡](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Catalog/Model/Product/Attribute/Backend/Tierprice.php) — Tier pricing includes customer group scope.

**Medusa**

- [Company accounts · Lab](https://docs.medusajs.com/resources/recipes/b2b) — The B2B recipe describes building company structures with modules and custom data.
- [Negotiated quotes · Lab](https://docs.medusajs.com/resources/examples/guides/quote-management) — An implementation guide supplies custom models and workflows.
- [Buyer-specific pricing · Core‡](https://docs.medusajs.com/resources/recipes/b2b) — Price lists can target a customer group.

**OroCommerce**

- [Company accounts · Core](https://github.com/oroinc/customer-portal/tree/HEAD/src/Oro/Bundle/CustomerBundle) — The public customer portal models customers and their individual users.
- [Negotiated quotes · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/RFPBundle) — The public bundle implements requests for proposals alongside the quote model.
- [Buyer-specific pricing · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle) — The pricing bundle provides price lists and customer pricing.

**PrestaShop**

- [Negotiated quotes · Add-on](https://prestashop.com/blog/resources/b2b-guide-prestashop/) — PrestaShop describes third-party modules for quote requests.
- [Buyer-specific pricing · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/SpecificPrice.php) — Specific prices can target customers or customer groups.

**Shopware**

- [Company accounts · Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/) — Employee Management supports company roles and subaccounts. Requires Shopware Commercial on Evolve or higher.
- [Negotiated quotes · Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/) — Merchants can prepare quotes for buyers to review. Requires Shopware Commercial on Evolve or higher.
- [Order approvals · Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/) — Purchasing permissions and approval workflows are configurable. Requires Shopware Commercial on Evolve or higher.
- [Buyer-specific pricing · Core‡](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductPrice) — Core rules support customer groups. The separate customer-specific pricing feature is in Beyond.

**Spree**

- [Company accounts · Core](https://spreecommerce.org/docs/developer/core-concepts/companies) — Spree core models companies, contacts and locations.
- [Order approvals · Paid](https://github.com/spree/spree) — The Enterprise edition adds role-based approval chains.
- [Buyer-specific pricing · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/pricing.mdx) — Price lists include group and quantity rules.

**Sylius**

- [Company accounts · Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/) — Sylius B2B Suite adds organizations and delegated administration.
- [Negotiated quotes · Paid](https://sylius.com/blog/news/requests-for-quotation-rfq/) — RFQ is a module of Sylius Plus.
- [Order approvals · Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/) — B2B Suite 4.0 adds order approval rules.
- [Buyer-specific pricing · Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/) — B2B Suite offers price lists per organization.

**Vendure**

- [Company accounts · Paid](https://docs.vendure.io/capabilities/company-accounts) — Company accounts and scoped memberships are offered in Vendure’s paid plans.
- [Negotiated quotes · Paid](https://docs.vendure.io/current/guides/capabilities/quote-requests) — The commercial B2B offering supports quote requests.
- [Order approvals · Paid](https://docs.vendure.io/capabilities/order-approvals) — Paid B2B plans support approval rules for company orders.
- [Buyer-specific pricing · Paid](https://docs.vendure.io/capabilities/contract-pricing) — Contract pricing is listed under the paid B2B offering.

**Veyndo**

- [Company accounts · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/b2b-commerce.md) — Purchasing units group company users with separate permissions.
- [Negotiated quotes · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/b2b-commerce.md) — A merchant can offer time-limited prices on a company cart.
- [Order approvals · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/b2b-commerce.md) — A different authorized employee reviews the cart when a threshold is reached.
- [Buyer-specific pricing · Core‡](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/features.md) — Customer groups can have different price tiers.

**WooCommerce**

- [Company accounts · Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/) — Extend B2B adds company profiles, users and roles.
- [Negotiated quotes · Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/) — Extend B2B adds a request and negotiation workflow.
- [Buyer-specific pricing · Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/) — The extension adds personalized price lists.

</details>

**Procurement example** · A company wants several buyers to negotiate prices and a manager to approve the order. [Spree](https://github.com/spree/spree) publishes company accounts and price lists in its public project, with approval workflows in Enterprise. [Oro](https://github.com/oroinc/orocommerce) publishes the request and quote models. [Adobe B2B](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction) belongs to Adobe Commerce. Its paid features are marked separately from Magento Open Source.

Approvals require review by someone at the buying company. [WooCommerce merchant approval](https://woocommerce.com/products/order-approval-for-woocommerce/) covers the seller’s review. [Saleor’s B2B overview](https://saleor.io/solutions/b2b-commerce) outlines possible workflows without specifying an implementation for these four criteria.

Group pricing is marked separately from negotiated account prices. Shopware core can match a [customer group](https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Checkout/Customer/Rule/CustomerGroupRule.php). Its dedicated [customer-specific pricing](https://docs.shopware.com/en/shopware-6/features/shopware-beyond/customer-specific-pricing/) requires Beyond.

<a id="scale"></a>

## 04 · Scalability

| Platform | Async jobs | Cache | External search | Job infrastructure |
| --- | --- | --- | --- | --- |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/queue.php "Laravel queue connections") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/cache.php "Laravel cache configuration") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/elasticsearch.php "Elasticsearch configuration") | [Laravel](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/queue.php "Select and configure a queue connection.") |
| [**Magento**](https://github.com/magento/magento2) | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/MessageQueue "Message queue module") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/PageCache "Full-page caching") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/OpenSearch "OpenSearch integration") | [Consumers](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/MessageQueue "Message queue consumers process jobs.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/workflow-engine-redis "Redis-backed workflow engine") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/cache-redis "Redis cache module") | [Add-on](https://medusajs.com/blog/meilisearch-integration "Meilisearch integration. Check version compatibility.") | [Redis](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/workflow-engine-redis "A Redis-backed engine runs distributed workflows.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Async "Asynchronous price processing") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Cache "Pricing cache") | [Paid](https://doc.oroinc.com/bundles/platform/ElasticSearchBundle/ "Elasticsearch is documented for the Enterprise edition.") | [Oro MQ](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Async "Asynchronous consumers handle pricing work.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | — | [Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/cache "Configured cache adapters") | [Add-on](https://addons.prestashop.com/es/busquedas-filtros/30818-doofinder-search-discovery.html "The Doofinder integration connects the shop to a hosted search service. Verify plan and module compatibility.") | [Host cron](https://help-center.prestashop.com/hc/en-us/articles/16271958357394-Manage-scheduled-tasks-cronjobs "PrestaShop documents user crontab setup on the host. This schedules tasks and does not establish a built-in queue worker.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/celeryconf.py "Celery configuration") | [Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/core/utils/cache.py "Cache helpers") | [Add-on](https://apps.saleor.io/apps/search "The Search app synchronizes products to Algolia.") | [Celery](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/celeryconf.py "Configure Celery workers and task routing.") |
| [**Shopware**](https://github.com/shopware/shopware) | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/MessageQueue "Symfony message queue") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/Adapter/Cache "HTTP and application cache") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Elasticsearch "Elasticsearch integration, additional infrastructure required") | [Messenger](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/MessageQueue "Symfony Messenger handlers and queue infrastructure.") |
| [**Spree**](https://github.com/spree/spree) | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/background_jobs.mdx "Rails background jobs") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/caching.mdx "Rails caching guidance") | [Add-on](https://spreecommerce.org/ecommerce-site-search-meilisearch/ "Spree describes a separate Meilisearch integration.") | [Rails jobs](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/background_jobs.mdx "The deployment guide details the worker setup.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/CoreBundle/Resources/config/app/messenger.yaml "Messenger routing, asynchronous transport requires configuration") | — | [Add-on](https://addons.sylius.com/en_US/products/bitbag-elasticsearch-plugin "BitBag Elasticsearch plugin.") | [Messenger](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/CoreBundle/Resources/config/app/messenger.yaml "Configure Symfony Messenger and its transports.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/job-queue "Job queue package") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/cache "Configurable cache") | [Add-on](https://docs.vendure.io/current/community-plugins/elasticsearch-plugin "Elasticsearch community plugin.") | [Worker](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/worker "Vendure provides a dedicated worker process.") |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/pricing/src/service/price_job_worker.rs "A background worker processes queued price changes with restart checkpoints.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/core/src/cache.rs "A bounded in-process LRU cache holds decoded read models.") | [Add-on‡](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/service-integrations.md "The Algolia connector submits up to 50 selected catalog records per request. It does not automatically sync the full catalog or confirm indexing completion.") | [Price worker](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/pricing/src/service/price_job_worker.rs "Price jobs persist checkpoints in PostgreSQL.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/queue "WooCommerce queue integration") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/Caching/ObjectCache.php "Object cache abstraction") | [Add-on](https://www.elasticpress.io/features/ "ElasticPress offers WooCommerce product search through an external search index.") | [Scheduler](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/queue "The WooCommerce queue wraps Action Scheduler.") |

<details><summary>Implementation notes and sources</summary>

**Bagisto**

- [Background jobs · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/queue.php) — Laravel queue connections
- [Cache layer · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/cache.php) — Laravel cache configuration
- [External search index · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/elasticsearch.php) — Elasticsearch configuration
- [Background processing](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/config/queue.php) — Select and configure a queue connection.

**Magento**

- [Background jobs · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/MessageQueue) — Message queue module
- [Cache layer · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/PageCache) — Full-page caching
- [External search index · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/OpenSearch) — OpenSearch integration
- [Background processing](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/MessageQueue) — Message queue consumers process jobs.

**Medusa**

- [Background jobs · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/workflow-engine-redis) — Redis-backed workflow engine
- [Cache layer · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/cache-redis) — Redis cache module
- [External search index · Add-on](https://medusajs.com/blog/meilisearch-integration) — Meilisearch integration. Check version compatibility.
- [Background processing](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/workflow-engine-redis) — A Redis-backed engine runs distributed workflows.

**OroCommerce**

- [Background jobs · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Async) — Asynchronous price processing
- [Cache layer · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Cache) — Pricing cache
- [External search index · Paid](https://doc.oroinc.com/bundles/platform/ElasticSearchBundle/) — Elasticsearch is documented for the Enterprise edition.
- [Background processing](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Async) — Asynchronous consumers handle pricing work.

**PrestaShop**

- [Cache layer · Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/cache) — Configured cache adapters
- [External search index · Add-on](https://addons.prestashop.com/es/busquedas-filtros/30818-doofinder-search-discovery.html) — The Doofinder integration connects the shop to a hosted search service. Verify plan and module compatibility.
- [Background processing](https://help-center.prestashop.com/hc/en-us/articles/16271958357394-Manage-scheduled-tasks-cronjobs) — PrestaShop documents user crontab setup on the host. This schedules tasks and does not establish a built-in queue worker.

**Saleor**

- [Background jobs · Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/celeryconf.py) — Celery configuration
- [Cache layer · Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/core/utils/cache.py) — Cache helpers
- [External search index · Add-on](https://apps.saleor.io/apps/search) — The Search app synchronizes products to Algolia.
- [Background processing](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/celeryconf.py) — Configure Celery workers and task routing.

**Shopware**

- [Background jobs · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/MessageQueue) — Symfony message queue
- [Cache layer · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/Adapter/Cache) — HTTP and application cache
- [External search index · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Elasticsearch) — Elasticsearch integration, additional infrastructure required
- [Background processing](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/MessageQueue) — Symfony Messenger handlers and queue infrastructure.

**Spree**

- [Background jobs · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/background_jobs.mdx) — Rails background jobs
- [Cache layer · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/caching.mdx) — Rails caching guidance
- [External search index · Add-on](https://spreecommerce.org/ecommerce-site-search-meilisearch/) — Spree describes a separate Meilisearch integration.
- [Background processing](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/deployment/background_jobs.mdx) — The deployment guide details the worker setup.

**Sylius**

- [Background jobs · Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/CoreBundle/Resources/config/app/messenger.yaml) — Messenger routing, asynchronous transport requires configuration
- [External search index · Add-on](https://addons.sylius.com/en_US/products/bitbag-elasticsearch-plugin) — BitBag Elasticsearch plugin.
- [Background processing](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/CoreBundle/Resources/config/app/messenger.yaml) — Configure Symfony Messenger and its transports.

**Vendure**

- [Background jobs · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/job-queue) — Job queue package
- [Cache layer · Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/cache) — Configurable cache
- [External search index · Add-on](https://docs.vendure.io/current/community-plugins/elasticsearch-plugin) — Elasticsearch community plugin.
- [Background processing](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/worker) — Vendure provides a dedicated worker process.

**Veyndo**

- [Background jobs · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/pricing/src/service/price_job_worker.rs) — A background worker processes queued price changes with restart checkpoints.
- [Cache layer · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/core/src/cache.rs) — A bounded in-process LRU cache holds decoded read models.
- [External search index · Add-on‡](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/service-integrations.md) — The Algolia connector submits up to 50 selected catalog records per request. It does not automatically sync the full catalog or confirm indexing completion.
- [Background processing](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/pricing/src/service/price_job_worker.rs) — Price jobs persist checkpoints in PostgreSQL.

**WooCommerce**

- [Background jobs · Core](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/queue) — WooCommerce queue integration
- [Cache layer · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/src/Caching/ObjectCache.php) — Object cache abstraction
- [External search index · Add-on](https://www.elasticpress.io/features/) — ElasticPress offers WooCommerce product search through an external search index.
- [Background processing](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/queue) — The WooCommerce queue wraps Action Scheduler.

</details>

PrestaShop [retired its webcron service](https://cron.prestashop.com/) in December 2025. Host cron schedules tasks at intervals. A separate worker can process a backlog while the shop serves requests. External search can move queries off the transactional database. Each introduces its own operating cost.

**No throughput ranking.** Requests per second depend on product count, pricing rules, cache state, write volume, hardware and latency targets. These rows document mechanisms. No common load test was performed.

<a id="maintenance"></a>

## 05 · Maintenance

![Default branch commits over 30 and 90 days. The darker segment is included in the 90-day total.](assets/activity.svg)

| Platform | 30 days | 90 days | Last commit | GitHub release | Published |
| --- | --- | --- | --- | --- | --- |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [416](https://github.com/bagisto/bagisto/commits/4be81120c8b133a7732ff1cf1f28c74ea7b8d7e3?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "416 commits on 2.5 in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [809](https://github.com/bagisto/bagisto/commits/4be81120c8b133a7732ff1cf1f28c74ea7b8d7e3?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "809 commits on 2.5 in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 25, 2026](https://github.com/bagisto/bagisto/commit/4be81120c8b133a7732ff1cf1f28c74ea7b8d7e3 "The latest commit on 2.5 as of the snapshot. Includes work by automation.") | [v2.5.3](https://github.com/bagisto/bagisto/releases/tag/v2.5.3 "GitHub marked v2.5.3 as latest, published Dec 21, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 21, 2026](https://github.com/bagisto/bagisto/releases/tag/v2.5.3 "GitHub marked v2.5.3 as latest, published Dec 21, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Magento**](https://github.com/magento/magento2) | [83](https://github.com/magento/magento2/commits/8a698c4f04050078bc73ee03877dc550e8522191?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "83 commits on 2.4-develop in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [649](https://github.com/magento/magento2/commits/8a698c4f04050078bc73ee03877dc550e8522191?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "649 commits on 2.4-develop in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 17, 2026](https://github.com/magento/magento2/commit/8a698c4f04050078bc73ee03877dc550e8522191 "The latest commit on 2.4-develop as of the snapshot. Includes work by automation.") | [2.4.10-alpha1](https://github.com/magento/magento2/releases/tag/2.4.10-alpha1 "GitHub marked 2.4.10-alpha1 as latest, published Oct 13, 2026. This can differ from the latest stable package. Verify the release channel.") | [Oct 13, 2026](https://github.com/magento/magento2/releases/tag/2.4.10-alpha1 "GitHub marked 2.4.10-alpha1 as latest, published Oct 13, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [398](https://github.com/medusajs/medusa/commits/c6bcf8c2fe132e44e9dbe807e69e19f5361fca11?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "398 commits on develop in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [955](https://github.com/medusajs/medusa/commits/c6bcf8c2fe132e44e9dbe807e69e19f5361fca11?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "955 commits on develop in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 28, 2026](https://github.com/medusajs/medusa/commit/c6bcf8c2fe132e44e9dbe807e69e19f5361fca11 "The latest commit on develop as of the snapshot. Includes work by automation.") | [v2.25.6](https://github.com/medusajs/medusa/releases/tag/v2.25.6 "GitHub marked v2.25.6 as latest, published Dec 28, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 28, 2026](https://github.com/medusajs/medusa/releases/tag/v2.25.6 "GitHub marked v2.25.6 as latest, published Dec 28, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [0](https://github.com/oroinc/orocommerce/commits/d2bd80628244d6f98592435b4f2eede1bd6024a6?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "0 commits on master in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [44](https://github.com/oroinc/orocommerce/commits/d2bd80628244d6f98592435b4f2eede1bd6024a6?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "44 commits on master in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Oct 30, 2026](https://github.com/oroinc/orocommerce/commit/d2bd80628244d6f98592435b4f2eede1bd6024a6 "The latest commit on master as of the snapshot. Includes work by automation.") | [1.2.0](https://github.com/oroinc/orocommerce/releases/tag/1.2.0 "GitHub marked 1.2.0 as latest, published May 31, 2017. This can differ from the latest stable package. Verify the release channel.") | [May 31, 2017](https://github.com/oroinc/orocommerce/releases/tag/1.2.0 "GitHub marked 1.2.0 as latest, published May 31, 2017. This can differ from the latest stable package. Verify the release channel.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [467](https://github.com/PrestaShop/PrestaShop/commits/83238b8f6c452b4ca9c0b4f76a666a01631aada6?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "467 commits on develop in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [1,051](https://github.com/PrestaShop/PrestaShop/commits/83238b8f6c452b4ca9c0b4f76a666a01631aada6?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "1051 commits on develop in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 27, 2026](https://github.com/PrestaShop/PrestaShop/commit/83238b8f6c452b4ca9c0b4f76a666a01631aada6 "The latest commit on develop as of the snapshot. Includes work by automation.") | [9.2.2](https://github.com/PrestaShop/PrestaShop/releases/tag/9.2.2 "GitHub marked 9.2.2 as latest, published Dec 17, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 17, 2026](https://github.com/PrestaShop/PrestaShop/releases/tag/9.2.2 "GitHub marked 9.2.2 as latest, published Dec 17, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Saleor**](https://github.com/saleor/saleor) | [23](https://github.com/saleor/saleor/commits/30e96205b5ec2045a8f298aea62f831a296eecfe?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "23 commits on main in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [82](https://github.com/saleor/saleor/commits/30e96205b5ec2045a8f298aea62f831a296eecfe?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "82 commits on main in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 22, 2026](https://github.com/saleor/saleor/commit/30e96205b5ec2045a8f298aea62f831a296eecfe "The latest commit on main as of the snapshot. Includes work by automation.") | [3.23.56](https://github.com/saleor/saleor/releases/tag/3.23.56 "GitHub marked 3.23.56 as latest, published Dec 18, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 18, 2026](https://github.com/saleor/saleor/releases/tag/3.23.56 "GitHub marked 3.23.56 as latest, published Dec 18, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Shopware**](https://github.com/shopware/shopware) | [559](https://github.com/shopware/shopware/commits/92382e4a3e4ca5d28da7b19c6e038d36fd41d782?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "559 commits on trunk in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [1,513](https://github.com/shopware/shopware/commits/92382e4a3e4ca5d28da7b19c6e038d36fd41d782?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "1513 commits on trunk in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 28, 2026](https://github.com/shopware/shopware/commit/92382e4a3e4ca5d28da7b19c6e038d36fd41d782 "The latest commit on trunk as of the snapshot. Includes work by automation.") | [v6.7.17.1](https://github.com/shopware/shopware/releases/tag/v6.7.17.1 "GitHub marked v6.7.17.1 as latest, published Dec 15, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 15, 2026](https://github.com/shopware/shopware/releases/tag/v6.7.17.1 "GitHub marked v6.7.17.1 as latest, published Dec 15, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Spree**](https://github.com/spree/spree) | [925](https://github.com/spree/spree/commits/c26358a027dffaf7963298a3f6bb332d0bac232f?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "925 commits on main in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [1,884](https://github.com/spree/spree/commits/c26358a027dffaf7963298a3f6bb332d0bac232f?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "1884 commits on main in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 28, 2026](https://github.com/spree/spree/commit/c26358a027dffaf7963298a3f6bb332d0bac232f "The latest commit on main as of the snapshot. Includes work by automation.") | [v6.1.1](https://github.com/spree/spree/releases/tag/v6.1.1 "GitHub marked v6.1.1 as latest, published Dec 16, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 16, 2026](https://github.com/spree/spree/releases/tag/v6.1.1 "GitHub marked v6.1.1 as latest, published Dec 16, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [100](https://github.com/Sylius/Sylius/commits/f7e0884f1bb149ea4e3a84097ec377acbb4bad22?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "100 commits on 2.3 in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [290](https://github.com/Sylius/Sylius/commits/f7e0884f1bb149ea4e3a84097ec377acbb4bad22?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "290 commits on 2.3 in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 23, 2026](https://github.com/Sylius/Sylius/commit/f7e0884f1bb149ea4e3a84097ec377acbb4bad22 "The latest commit on 2.3 as of the snapshot. Includes work by automation.") | [v2.3.6](https://github.com/Sylius/Sylius/releases/tag/v2.3.6 "GitHub marked v2.3.6 as latest, published Dec 21, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 21, 2026](https://github.com/Sylius/Sylius/releases/tag/v2.3.6 "GitHub marked v2.3.6 as latest, published Dec 21, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [127](https://github.com/vendurehq/vendure/commits/1d61dbc3ae1fcb9a399fbbd4a10e44007397b2ea?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "127 commits on master in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [716](https://github.com/vendurehq/vendure/commits/1d61dbc3ae1fcb9a399fbbd4a10e44007397b2ea?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "716 commits on master in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 27, 2026](https://github.com/vendurehq/vendure/commit/1d61dbc3ae1fcb9a399fbbd4a10e44007397b2ea "The latest commit on master as of the snapshot. Includes work by automation.") | [v3.9.0](https://github.com/vendurehq/vendure/releases/tag/v3.9.0 "GitHub marked v3.9.0 as latest, published Dec 18, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 18, 2026](https://github.com/vendurehq/vendure/releases/tag/v3.9.0 "GitHub marked v3.9.0 as latest, published Dec 18, 2026. This can differ from the latest stable package. Verify the release channel.") |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [358](https://github.com/veyndo/veyndo/commits/66cfeca1cf3613ebe2efb716558dd0826962a1fd?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "358 commits on main in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [1,687](https://github.com/veyndo/veyndo/commits/66cfeca1cf3613ebe2efb716558dd0826962a1fd?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "1687 commits on main in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 21, 2026](https://github.com/veyndo/veyndo/commit/66cfeca1cf3613ebe2efb716558dd0826962a1fd "The latest commit on main as of the snapshot. Includes work by automation.") | [No GitHub release](https://github.com/veyndo/veyndo/releases "No latest GitHub release was returned. Check tags or the project package registry.") | [No GitHub release](https://github.com/veyndo/veyndo/releases "No latest GitHub release was returned. Check tags or the project package registry.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [531](https://github.com/woocommerce/woocommerce/commits/a6152ba7ebcf5cae63d44db160f20555f31717c3?since=2026-11-28T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "531 commits on trunk in the 30 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [1,875](https://github.com/woocommerce/woocommerce/commits/a6152ba7ebcf5cae63d44db160f20555f31717c3?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "1875 commits on trunk in the 90 days ending Dec 28, 2026. Includes merges, bot commits and documentation. These counts measure repository activity.") | [Dec 28, 2026](https://github.com/woocommerce/woocommerce/commit/a6152ba7ebcf5cae63d44db160f20555f31717c3 "The latest commit on trunk as of the snapshot. Includes work by automation.") | [11.4.1](https://github.com/woocommerce/woocommerce/releases/tag/11.4.1 "GitHub marked 11.4.1 as latest, published Dec 17, 2026. This can differ from the latest stable package. Verify the release channel.") | [Dec 17, 2026](https://github.com/woocommerce/woocommerce/releases/tag/11.4.1 "GitHub marked 11.4.1 as latest, published Dec 17, 2026. This can differ from the latest stable package. Verify the release channel.") |

The GitHub refresh is scheduled for Mondays. The selected branch includes merges and automation. Repositories that squash changes, mirror other systems or publish in batches can look less busy. “GitHub release” means the release GitHub marks as latest, which may be older than a tag or include preview code.

<a id="company"></a>

## 06 · Company and analyst coverage

| Platform | Steward | Core license | Gartner 2026 | Commercial offer |
| --- | --- | --- | --- | --- |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Webkul](https://bagisto.com/en/ "Webkul · Bagisto. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [MIT](https://github.com/bagisto/bagisto/blob/4be81120c8b133a7732ff1cf1f28c74ea7b8d7e3/LICENSE "Check the license file for the exact terms of the public code.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Services](https://bagisto.com/en/services/ "Consulting and implementation services.") |
| [**Magento**](https://github.com/magento/magento2) | [Adobe](https://experienceleague.adobe.com/en/docs/commerce-operations/release/packages/magento-open-source "Adobe · Magento. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [OSL-3.0](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/LICENSE.txt "Check the license file for the exact terms of the public code.") | [Adobe · Leader¹](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Adobe is a Leader. This is the vendor position for Adobe Commerce. Magento Open Source has no separate position.") | [Commerce](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction "Adobe Commerce B2B is separate from Magento Open Source.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Medusa](https://medusajs.com/ "Medusa · Medusa. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [MIT](https://github.com/medusajs/medusa/blob/c6bcf8c2fe132e44e9dbe807e69e19f5361fca11/LICENSE "MIT covers core. Enterprise materials have separate terms.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Cloud](https://github.com/medusajs/medusa-mcp-plugin "Medusa Cloud provides managed environments and a hosted MCP connector.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Oro Inc.](https://oroinc.com/ "Oro Inc. · OroCommerce. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [OSL-3.0](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/LICENSE "The public commerce bundles are tracked here. Enterprise bundles are separate.") | [Niche Player](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Oro was positioned as a Niche Player. The vendor assessment covers more than the public codebase.") | [Enterprise](https://oroinc.com/b2b-ecommerce/orocommerce-pricing/ "Oro offers commercial editions alongside the public bundles.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [PrestaShop](https://prestashop.com/ "PrestaShop · PrestaShop. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [OSL-3.0](https://github.com/PrestaShop/PrestaShop/blob/83238b8f6c452b4ca9c0b4f76a666a01631aada6/LICENSE.md "OSL covers core. Modules may use AFL-3.0.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Modules](https://addons.prestashop.com/ "The Addons store lists paid modules.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Saleor Commerce](https://saleor.io/ "Saleor Commerce · Saleor. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [BSD-3-Clause](https://github.com/saleor/saleor/blob/30e96205b5ec2045a8f298aea62f831a296eecfe/LICENSE "Check the license file for the exact terms of the public code.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Cloud](https://saleor.io/pricing "Saleor offers hosted infrastructure and support.") |
| [**Shopware**](https://github.com/shopware/shopware) | [shopware AG](https://www.shopware.com/en/ "shopware AG · Shopware. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [MIT](https://github.com/shopware/shopware/blob/92382e4a3e4ca5d28da7b19c6e038d36fd41d782/LICENSE "MIT covers the core. Paid plans and extensions may have different terms.") | [Visionary](https://www.shopware.com/en/gartner-magic-quadrant/ "Shopware was positioned as a Visionary. This is a vendor assessment covering its commercial offering.") | [Plans](https://www.shopware.com/en/products/b2b-components/ "Eligible plans include B2B Components.") |
| [**Spree**](https://github.com/spree/spree) | [Vendo](https://spreecommerce.org/ "Vendo · Spree. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [BSD-3-Clause](https://github.com/spree/spree/blob/c26358a027dffaf7963298a3f6bb332d0bac232f/LICENSE "BSD covers the public core. Enterprise features are licensed separately.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Enterprise](https://github.com/spree/spree "Enterprise adds approvals, support and connectors.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Sylius](https://sylius.com/ "Sylius · Sylius. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [MIT](https://github.com/Sylius/Sylius/blob/f7e0884f1bb149ea4e3a84097ec377acbb4bad22/LICENSE "Check the license file for the exact terms of the public code.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Plus](https://sylius.com/plus/ "Sylius Plus adds commercial modules.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Vendure GmbH](https://vendure.io/ "Vendure GmbH · Vendure. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [GPL-3.0](https://github.com/vendurehq/vendure/blob/1d61dbc3ae1fcb9a399fbbd4a10e44007397b2ea/LICENSE.md "GPLv3 covers Community Edition. A commercial option is also offered.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Plans](https://vendure.io/pricing "Commercial plans add B2B functionality.") |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [Stefan Hamann et al.](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/LICENSE "The license names Stefan Hamann and contributors.") | [VSUL 1.0](https://github.com/veyndo/veyndo/blob/66cfeca1cf3613ebe2efb716558dd0826962a1fd/LICENSE "Source available. Review the restrictions on commercial hosting and redistribution.") | [Not listed](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.") | [Commercial license](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/licensing.md "The project requires a separate agreement for commercial hosting of unrelated merchants.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Automattic](https://woocommerce.com/about/ "Automattic · WooCommerce. The named organization develops or sponsors the product. Community contributions are tracked separately.") | [GPL-2.0](https://github.com/woocommerce/woocommerce/blob/a6152ba7ebcf5cae63d44db160f20555f31717c3/license.txt "Check the license file for the exact terms of the public code.") | [Niche Player](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026 "WooCommerce was positioned as a Niche Player. The vendor assessment covers more than the public codebase.") | [Extensions](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/ "The marketplace sells B2B extensions.") |

<details><summary>Implementation notes and sources</summary>

**Bagisto**

- [Company behind the project](https://bagisto.com/en/) — Webkul · Bagisto. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://bagisto.com/en/services/) — Consulting and implementation services.

**Magento**

- [Company behind the project](https://experienceleague.adobe.com/en/docs/commerce-operations/release/packages/magento-open-source) — Adobe · Magento. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Adobe is a Leader. This is the vendor position for Adobe Commerce. Magento Open Source has no separate position.
- [Commercial offering](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction) — Adobe Commerce B2B is separate from Magento Open Source.

**Medusa**

- [Company behind the project](https://medusajs.com/) — Medusa · Medusa. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://github.com/medusajs/medusa-mcp-plugin) — Medusa Cloud provides managed environments and a hosted MCP connector.

**OroCommerce**

- [Company behind the project](https://oroinc.com/) — Oro Inc. · OroCommerce. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Oro was positioned as a Niche Player. The vendor assessment covers more than the public codebase.
- [Commercial offering](https://oroinc.com/b2b-ecommerce/orocommerce-pricing/) — Oro offers commercial editions alongside the public bundles.

**PrestaShop**

- [Company behind the project](https://prestashop.com/) — PrestaShop · PrestaShop. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://addons.prestashop.com/) — The Addons store lists paid modules.

**Saleor**

- [Company behind the project](https://saleor.io/) — Saleor Commerce · Saleor. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://saleor.io/pricing) — Saleor offers hosted infrastructure and support.

**Shopware**

- [Company behind the project](https://www.shopware.com/en/) — shopware AG · Shopware. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.shopware.com/en/gartner-magic-quadrant/) — Shopware was positioned as a Visionary. This is a vendor assessment covering its commercial offering.
- [Commercial offering](https://www.shopware.com/en/products/b2b-components/) — Eligible plans include B2B Components.

**Spree**

- [Company behind the project](https://spreecommerce.org/) — Vendo · Spree. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://github.com/spree/spree) — Enterprise adds approvals, support and connectors.

**Sylius**

- [Company behind the project](https://sylius.com/) — Sylius · Sylius. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://sylius.com/plus/) — Sylius Plus adds commercial modules.

**Vendure**

- [Company behind the project](https://vendure.io/) — Vendure GmbH · Vendure. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://vendure.io/pricing) — Commercial plans add B2B functionality.

**Veyndo**

- [Company behind the project](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/LICENSE) — The license names Stefan Hamann and contributors.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — Absent from the 14 vendor placements in the cited public summary. Honorable mentions are outside this comparison.
- [Commercial offering](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/licensing.md) — The project requires a separate agreement for commercial hosting of unrelated merchants.

**WooCommerce**

- [Company behind the project](https://woocommerce.com/about/) — Automattic · WooCommerce. The named organization develops or sponsors the product. Community contributions are tracked separately.
- [Gartner® Magic Quadrant™](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) — WooCommerce was positioned as a Niche Player. The vendor assessment covers more than the public codebase.
- [Commercial offering](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/) — The marketplace sells B2B extensions.

</details>

¹ **Scope matters.** The [Gartner® Magic Quadrant™ for Digital Commerce Platforms](https://www.gartner.com/en/documents/8518677) dated October 19, 2026 covers vendors. The [public position summary](https://www.bestit.de/de/insights/gartner-magic-quadrant-2026) describes Adobe as a Leader. Magento Open Source has no separate placement. “Not listed” means absent from the 14 placements in that summary. It is not a negative assessment or a statement about honorable mentions.

The steward column names the project team or sponsor. License labels describe the public core. Check [Medusa’s enterprise exclusions](https://github.com/medusajs/medusa/blob/HEAD/LICENSE), [Vendure’s dual license](https://github.com/vendurehq/vendure/blob/HEAD/LICENSE.md) and [PrestaShop’s module terms](https://github.com/PrestaShop/PrestaShop/blob/HEAD/LICENSE.md) when evaluating an edition.

<a id="community"></a>

## 07 · Community

**Public participation** · Unique accounts that opened an issue or pull request in each 90-day period. Previous 2026-07-01 to 2026-09-28. Current 2026-09-29 to 2026-12-27 UTC. Change compares the number of active authors. Click through for the underlying GitHub searches.

| Platform | Previous 90d | Current 90d · change | PR authors · 90d | Community |
| --- | --- | --- | --- | --- |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [37](https://github.com/bagisto/bagisto/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [54 (+45.9%)](https://github.com/bagisto/bagisto/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 9 also participated in the preceding period.") | [33](https://github.com/bagisto/bagisto/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [Forum](https://forums.bagisto.com/ "Bagisto community forum.") |
| [**Magento**](https://github.com/magento/magento2) | [114](https://github.com/magento/magento2/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [123 (+7.9%)](https://github.com/magento/magento2/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 21 also participated in the preceding period.") | [73](https://github.com/magento/magento2/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [Slack](https://github.com/magento/magento2/wiki/Slack-Channels "Magento Community Engineering Slack channels for contributors.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [271](https://github.com/medusajs/medusa/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [261 (-3.7%)](https://github.com/medusajs/medusa/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 37 also participated in the preceding period.") | [146](https://github.com/medusajs/medusa/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [Discord](https://discord.gg/medusajs "Medusa developer chat.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [0](https://github.com/oroinc/orocommerce/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [0 (0 → 0)](https://github.com/oroinc/orocommerce/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 0 also participated in the preceding period.") | [0](https://github.com/oroinc/orocommerce/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [GitHub](https://github.com/oroinc/orocommerce "Public source and contributions.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [134](https://github.com/PrestaShop/PrestaShop/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [206 (+53.7%)](https://github.com/PrestaShop/PrestaShop/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 50 also participated in the preceding period.") | [122](https://github.com/PrestaShop/PrestaShop/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [Slack](https://www.prestashop-project.org/slack/ "PrestaShop project Slack.") |
| [**Saleor**](https://github.com/saleor/saleor) | [37](https://github.com/saleor/saleor/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [52 (+40.5%)](https://github.com/saleor/saleor/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 9 also participated in the preceding period.") | [35](https://github.com/saleor/saleor/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [Discord](https://saleor.io/discord "Saleor developer chat.") |
| [**Shopware**](https://github.com/shopware/shopware) | [290](https://github.com/shopware/shopware/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [295 (+1.7%)](https://github.com/shopware/shopware/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 136 also participated in the preceding period.") | [141](https://github.com/shopware/shopware/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [Community Hub · 6,600+](https://hub.shopware.com/ "The Community Hub reports 6,600+ members and 700+ contributors in December 2026. Discord and forum accounts may overlap.") |
| [**Spree**](https://github.com/spree/spree) | [25](https://github.com/spree/spree/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [44 (+76.0%)](https://github.com/spree/spree/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 9 also participated in the preceding period.") | [31](https://github.com/spree/spree/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [Discord](https://discord.spreecommerce.org "Spree community chat.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [37](https://github.com/Sylius/Sylius/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [57 (+54.1%)](https://github.com/Sylius/Sylius/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 14 also participated in the preceding period.") | [49](https://github.com/Sylius/Sylius/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [Slack](https://sylius.com/slack/ "Sylius community Slack.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [79](https://github.com/vendurehq/vendure/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [115 (+45.6%)](https://github.com/vendurehq/vendure/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 29 also participated in the preceding period.") | [75](https://github.com/vendurehq/vendure/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [Discord](https://vendure.io/community "Vendure community.") |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [0](https://github.com/veyndo/veyndo/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [2 (no baseline)](https://github.com/veyndo/veyndo/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 0 also participated in the preceding period.") | [1](https://github.com/veyndo/veyndo/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [GitHub](https://github.com/veyndo/veyndo/discussions "Public repository discussions.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [287](https://github.com/woocommerce/woocommerce/issues?q=created%3A2026-07-01..2026-09-28 "Issue or pull request authors, 2026-07-01 to 2026-09-28 UTC. Accounts counted once. ") | [349 (+21.6%)](https://github.com/woocommerce/woocommerce/issues?q=created%3A2026-09-29..2026-12-27 "Issue or pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. 109 also participated in the preceding period.") | [213](https://github.com/woocommerce/woocommerce/issues?q=is%3Apr%20created%3A2026-09-29..2026-12-27 "Pull request authors, 2026-09-29 to 2026-12-27 UTC. Accounts counted once. ") | [Forum](https://wordpress.org/support/plugin/woocommerce/ "WooCommerce support on WordPress.org.") |

<details><summary>Implementation notes and sources</summary>

**Bagisto**

- [Community channel](https://forums.bagisto.com/) — Bagisto community forum.

**Magento**

- [Community channel](https://github.com/magento/magento2/wiki/Slack-Channels) — Magento Community Engineering Slack channels for contributors.

**Medusa**

- [Community channel](https://discord.gg/medusajs) — Medusa developer chat.

**OroCommerce**

- [Community channel](https://github.com/oroinc/orocommerce) — Public source and contributions.

**PrestaShop**

- [Community channel](https://www.prestashop-project.org/slack/) — PrestaShop project Slack.

**Saleor**

- [Community channel](https://saleor.io/discord) — Saleor developer chat.

**Shopware**

- [Community channel](https://hub.shopware.com/) — The Community Hub reports 6,600+ members and 700+ contributors in December 2026. Discord and forum accounts may overlap.

**Spree**

- [Community channel](https://discord.spreecommerce.org) — Spree community chat.

**Sylius**

- [Community channel](https://sylius.com/slack/) — Sylius community Slack.

**Vendure**

- [Community channel](https://vendure.io/community) — Vendure community.

**Veyndo**

- [Community channel](https://github.com/veyndo/veyndo/discussions) — Public repository discussions.

**WooCommerce**

- [Community channel](https://wordpress.org/support/plugin/woocommerce/) — WooCommerce support on WordPress.org.

</details>

![Current issue and pull request authors split by participation in the previous 90 days](assets/community.svg)

We page through both histories, deduplicate user IDs within each period and exclude GitHub Bot actors and unavailable authors. Staff and automation using regular user accounts can appear. Reviewers, commenters and contributors outside the tracked repository are outside this measure. A zero baseline has no percentage growth.

### Community membership
Public accounts can overlap across channels. A registration does not establish recent activity. Discord provides approximate server counts. Each row uses its own baseline.

| Project · channel | Earlier count | Latest observation | Change |
| --- | --- | --- | --- |
| Medusa · Discord | [13,686 · 2026-12-21](data/channels.json) | [13,672 · 2026-12-28](https://discord.com/api/v10/invites/medusajs?with_counts=true) | ≈ -0.1% |
| Oro · ecosystem | — | [40,000+ community developers · vendor estimate](https://oroinc.com/b2b-ecommerce/open-source/) | — |
| PrestaShop · ecosystem | — | [1,000,000 members · vendor estimate](https://prestashop.com/prestashop-vs-opencart/) | — |
| Saleor · Discord | [1,872 · 2026-12-21](data/channels.json) | [1,869 · 2026-12-28](https://discord.com/api/v10/invites/Zrfb2TEuVt?with_counts=true) | ≈ -0.2% |
| Shopware · Community Hub | [3,850 · 2025 recap](https://www.shopware.com/en/news/recap-2025/) | [6,600+ members · 700+ contributors · Dec 2026](https://hub.shopware.com/) | At least +71% since recap |
| Shopware · Discord | [2,308 · 2026-12-21](data/channels.json) | [2,310 · 2026-12-28](https://discord.com/api/v10/invites/shopware?with_counts=true) | ≈ +0.1% |
| Shopware · forum | [28,755 · 2026-12-21](data/channels.json) | [28,761 · 2026-12-28](https://forum.shopware.com/about.json) · 240 active and 39 signups in 30d | ≈ +0.0% |
| Spree · Discord | [133 · 2026-12-21](data/channels.json) | [134 · 2026-12-28](https://discord.com/api/v10/invites/Xzzd3aBSKh?with_counts=true) | ≈ +0.8% |
| Sylius · Slack | [7,000 · Mar 2025](https://sylius.com/blog/month-of-sylius-march-2025/) | [7,500+ · Dec 2026](https://sylius.com/slack/) | ≈ +7% between milestones |
| Vendure · Discord | [2,269 · 2026-12-21](data/channels.json) | [2,265 · 2026-12-28](https://discord.com/api/v10/invites/4u2aSCzDDX?with_counts=true) | ≈ -0.2% |
| WooCommerce · Slack | — | [Thousands · Jan 2025, no exact total](https://developer.woocommerce.com/2025/01/24/reorganizing-slack/) | — |

The [weekly channel history](data/channels.json) keeps dated totals. Once a channel has two snapshots, its change uses the nearest available observation at least 90 days earlier, or the earliest snapshot for a shorter series. Historical vendor milestones are labeled separately. A missing channel count means no reliable total was available. A dash means no comparable baseline.

<a id="ecosystem"></a>

## 08 · Ecosystem

| Platform | Language | Framework | Catalog | Extension model |
| --- | --- | --- | --- | --- |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [PHP](https://github.com/bagisto/bagisto "A Laravel shop with channels, inventory sources and a Vue administration interface.") | [Laravel](https://github.com/bagisto/bagisto "A Laravel shop with channels, inventory sources and a Vue administration interface.") | [Extensions](https://bagisto.com/en/extensions/ "Browse Bagisto integrations. Check edition, price and version support with each maintainer.") | [Packages](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul "Laravel packages compose the shop.") |
| [**Magento**](https://github.com/magento/magento2) | [PHP](https://github.com/magento/magento2 "Magento Open Source supports multiple store views, catalog rules and layered navigation.") | [Magento 2](https://github.com/magento/magento2 "Magento Open Source supports multiple store views, catalog rules and layered navigation.") | [Marketplace](https://commercemarketplace.adobe.com/ "Browse Magento integrations. Check edition, price and version support with each maintainer.") | [Modules](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento "Magento modules package functionality.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [TypeScript](https://github.com/medusajs/medusa "Compose a custom backend from modules for products, inventory, pricing and orders.") | [Node.js](https://github.com/medusajs/medusa "Compose a custom backend from modules for products, inventory, pricing and orders.") | [Integrations](https://medusajs.com/integrations/ "Browse Medusa integrations. Check edition, price and version support with each maintainer.") | [Modules](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules "Commerce modules and providers.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [PHP](https://github.com/oroinc/orocommerce "A B2B engine for company hierarchies, negotiated orders and custom pricing.") | [Symfony](https://github.com/oroinc/orocommerce "A B2B engine for company hierarchies, negotiated orders and custom pricing.") | [Extensions](https://extensions.oroinc.com/ "Browse OroCommerce integrations. Check edition, price and version support with each maintainer.") | [Bundles](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle "Symfony bundles group application features.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [PHP](https://github.com/PrestaShop/PrestaShop "Manage multiple shops from one back office and extend them with modules.") | [Symfony](https://github.com/PrestaShop/PrestaShop "Manage multiple shops from one back office and extend them with modules.") | [Addons](https://addons.prestashop.com/ "Browse PrestaShop integrations. Check edition, price and version support with each maintainer.") | [Modules](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/module "PrestaShop modules extend shop behavior.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Python](https://github.com/saleor/saleor "A GraphQL commerce API with channels, warehouses and event-driven apps.") | [Django](https://github.com/saleor/saleor "A GraphQL commerce API with channels, warehouses and event-driven apps.") | [App Store](https://apps.saleor.io/ "Browse Saleor integrations. Check edition, price and version support with each maintainer.") | [Apps](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/app "Separate apps use GraphQL and webhooks.") |
| [**Shopware**](https://github.com/shopware/shopware) | [PHP](https://github.com/shopware/shopware "Shopware 6 with sales channels, visual page design and native Admin and Store API MCP endpoints (experimental in 6.7).") | [Symfony](https://github.com/shopware/shopware "Shopware 6 with sales channels, visual page design and native Admin and Store API MCP endpoints (experimental in 6.7).") | [Store](https://store.shopware.com/en/ "Browse Shopware integrations. Check edition, price and version support with each maintainer.") | [Apps + plugins](https://developer.shopware.com/docs/guides/plugins/ "Manifest-based apps and PHP plugins.") |
| [**Spree**](https://github.com/spree/spree) | [Ruby](https://github.com/spree/spree "REST APIs and a Rails engine for direct sales, B2B stores and marketplaces.") | [Rails](https://github.com/spree/spree "REST APIs and a Rails engine for direct sales, B2B stores and marketplaces.") | [Integrations](https://spreecommerce.org/integrations/ "Browse Spree integrations. Check edition, price and version support with each maintainer.") | [Providers](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers "Rails extensions and provider packages.") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [PHP](https://github.com/Sylius/Sylius "Assemble a custom storefront and checkout from Symfony components.") | [Symfony](https://github.com/Sylius/Sylius "Assemble a custom storefront and checkout from Symfony components.") | [Addons](https://addons.sylius.com/ "Browse Sylius integrations. Check edition, price and version support with each maintainer.") | [Bundles](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle "Symfony bundles and optional plugins.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [TypeScript](https://github.com/vendurehq/vendure "Extend the Shop and Admin GraphQL APIs with typed plugins.") | [NestJS](https://github.com/vendurehq/vendure "Extend the Shop and Admin GraphQL APIs with typed plugins.") | [Plugins](https://docs.vendure.io/plugins "Browse Vendure integrations. Check edition, price and version support with each maintainer.") | [Plugins](https://docs.vendure.io/current/framework/developer-guide/plugins "NestJS-based plugins extend Vendure.") |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [Rust](https://github.com/veyndo/veyndo "Combine physical goods, rentals and service bookings in one checkout. Studio and agents use the same commerce operations.") | [Rust / React / PostgreSQL](https://github.com/veyndo/veyndo "Combine physical goods, rentals and service bookings in one checkout. Studio and agents use the same commerce operations.") | [App library](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/app-library.md "Studio lists bundled packages available for installation.") | [Manifests](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/app-platform.md "App manifests declare capabilities and access.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [PHP](https://github.com/woocommerce/woocommerce "Add products, payments and shipping to a WordPress site.") | [WordPress](https://github.com/woocommerce/woocommerce "Add products, payments and shipping to a WordPress site.") | [Marketplace](https://woocommerce.com/products/ "Browse WooCommerce integrations. Check edition, price and version support with each maintainer.") | [Plugins](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce "WordPress plugins extend the store.") |

<details><summary>Implementation notes and sources</summary>

**Bagisto**

- [Extensions & apps](https://bagisto.com/en/extensions/) — Browse Bagisto integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul) — Laravel packages compose the shop.

**Magento**

- [Extensions & apps](https://commercemarketplace.adobe.com/) — Browse Magento integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento) — Magento modules package functionality.

**Medusa**

- [Extensions & apps](https://medusajs.com/integrations/) — Browse Medusa integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules) — Commerce modules and providers.

**OroCommerce**

- [Extensions & apps](https://extensions.oroinc.com/) — Browse OroCommerce integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle) — Symfony bundles group application features.

**PrestaShop**

- [Extensions & apps](https://addons.prestashop.com/) — Browse PrestaShop integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/module) — PrestaShop modules extend shop behavior.

**Saleor**

- [Extensions & apps](https://apps.saleor.io/) — Browse Saleor integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/app) — Separate apps use GraphQL and webhooks.

**Shopware**

- [Extensions & apps](https://store.shopware.com/en/) — Browse Shopware integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://developer.shopware.com/docs/guides/plugins/) — Manifest-based apps and PHP plugins.

**Spree**

- [Extensions & apps](https://spreecommerce.org/integrations/) — Browse Spree integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers) — Rails extensions and provider packages.

**Sylius**

- [Extensions & apps](https://addons.sylius.com/) — Browse Sylius integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle) — Symfony bundles and optional plugins.

**Vendure**

- [Extensions & apps](https://docs.vendure.io/plugins) — Browse Vendure integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://docs.vendure.io/current/framework/developer-guide/plugins) — NestJS-based plugins extend Vendure.

**Veyndo**

- [Extensions & apps](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/app-library.md) — Studio lists bundled packages available for installation.
- [Extension model](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/app-platform.md) — App manifests declare capabilities and access.

**WooCommerce**

- [Extensions & apps](https://woocommerce.com/products/) — Browse WooCommerce integrations. Check edition, price and version support with each maintainer.
- [Extension model](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce) — WordPress plugins extend the store.

</details>

The catalog link opens the relevant extension directory. The last column links to the mechanism developers use to extend the store. A catalog may include commercial modules or hosted services.

<a id="partners"></a>

## 09 · Partner agencies

| Platform | Partner directory | Example agency |
| --- | --- | --- |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Solutions](https://bagisto.com/en/partners/ "The Solution Partners section lists implementers.") | [Synapse Code](https://bagisto.com/en/partners/ "Listed as a Bagisto solution partner.") |
| [**Magento**](https://github.com/magento/magento2) | [Adobe](https://partners.adobe.com/s/directory/ "Adobe Solution Partner directory. Confirm Magento Open Source experience directly.") | [Lemundo](https://partners.adobe.com/s/directory/solution/lemundo "Adobe Solution Partner. Confirm edition support with the agency.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Experts](https://medusajs.com/experts "Medusa Experts lists project examples and regions.") | [Rigby](https://medusajs.com/experts "Agency profile with Medusa project references.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Integrators](https://oroinc.com/partners/ "Oro distinguishes solution integrators from technology partners.") | [creativestyle](https://oroinc.com/partner/creativestyle/ "Oro implementation partner in Germany.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [Experts](https://experts.prestashop.com/ "Browse certified PrestaShop agencies.") | [Waynet](https://experts.prestashop.com/en/agencies/137-waynet "PrestaShop certified agency profile.") |
| [**Saleor**](https://github.com/saleor/saleor) | [Agencies](https://saleor.io/partners "Filter agencies by language, market and service portfolio.") | [TRWK](https://saleor.io/partners/trieb-work "Headless commerce implementation agency.") |
| [**Shopware**](https://github.com/shopware/shopware) | [Agencies](https://www.shopware.com/en/partner/agencies/ "Agency directory with partner profiles.") | [Pixeleyes](https://www.shopware.com/en/partner/agencies/pixeleyes-gmbh/ "Agency profile in the Shopware directory.") |
| [**Spree**](https://github.com/spree/spree) | [Historical](https://spreecommerce.org/spree-partner-network-expert-e-commerce-developers-in-high-demand/ "Historical partner program announcement. A current vetted directory has not been verified.") | — |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Partners](https://sylius.com/find-a-partner/ "Filter by country, partner type and certification.") | [BitBag](https://sylius.com/find-a-partner/ "Listed implementation partner.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Partners](https://vendure.io/partners "Browse vetted agencies and independent experts.") | [Haus](https://vendure.io/partners/haus "Vendure partner profile.") |
| [**Veyndo**](https://github.com/veyndo/veyndo) | — | — |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Woo Partners](https://woocommerce.com/development-services/ "Woo reviews agency engineering and design.") | [Built Mighty](https://woocommerce.com/development-services/ "Example from the Woo Agency Partners page.") |

<details><summary>Implementation notes and sources</summary>

**Bagisto**

- [Agency finder](https://bagisto.com/en/partners/) — The Solution Partners section lists implementers.
- [Example partner](https://bagisto.com/en/partners/) — Listed as a Bagisto solution partner.

**Magento**

- [Agency finder](https://partners.adobe.com/s/directory/) — Adobe Solution Partner directory. Confirm Magento Open Source experience directly.
- [Example partner](https://partners.adobe.com/s/directory/solution/lemundo) — Adobe Solution Partner. Confirm edition support with the agency.

**Medusa**

- [Agency finder](https://medusajs.com/experts) — Medusa Experts lists project examples and regions.
- [Example partner](https://medusajs.com/experts) — Agency profile with Medusa project references.

**OroCommerce**

- [Agency finder](https://oroinc.com/partners/) — Oro distinguishes solution integrators from technology partners.
- [Example partner](https://oroinc.com/partner/creativestyle/) — Oro implementation partner in Germany.

**PrestaShop**

- [Agency finder](https://experts.prestashop.com/) — Browse certified PrestaShop agencies.
- [Example partner](https://experts.prestashop.com/en/agencies/137-waynet) — PrestaShop certified agency profile.

**Saleor**

- [Agency finder](https://saleor.io/partners) — Filter agencies by language, market and service portfolio.
- [Example partner](https://saleor.io/partners/trieb-work) — Headless commerce implementation agency.

**Shopware**

- [Agency finder](https://www.shopware.com/en/partner/agencies/) — Agency directory with partner profiles.
- [Example partner](https://www.shopware.com/en/partner/agencies/pixeleyes-gmbh/) — Agency profile in the Shopware directory.

**Spree**

- [Agency finder](https://spreecommerce.org/spree-partner-network-expert-e-commerce-developers-in-high-demand/) — Historical partner program announcement. A current vetted directory has not been verified.

**Sylius**

- [Agency finder](https://sylius.com/find-a-partner/) — Filter by country, partner type and certification.
- [Example partner](https://sylius.com/find-a-partner/) — Listed implementation partner.

**Vendure**

- [Agency finder](https://vendure.io/partners) — Browse vetted agencies and independent experts.
- [Example partner](https://vendure.io/partners/haus) — Vendure partner profile.

**WooCommerce**

- [Agency finder](https://woocommerce.com/development-services/) — Woo reviews agency engineering and design.
- [Example partner](https://woocommerce.com/development-services/) — Example from the Woo Agency Partners page.

</details>

Shopware reports [1,200+ certified partner agencies](https://www.shopware.com/en/migration/to-shopware/). Its [2025 review](https://www.shopware.com/en/news/recap-2025/) counts 1,600 agency and technology partners together. The public finder shows a subset. These examples illustrate where to find implementation help. Directory inclusion does not establish project fit. Adobe’s network covers commercial products too. For Spree the linked network announcement is historical.

<a id="integrations"></a>

## 10 · Integrations

| Platform | API example | Stripe | PayPal | Webhooks |
| --- | --- | --- | --- | --- |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [REST · add-on](https://github.com/bagisto/bagisto-api "REST endpoints are supplied by the separately installed Bagisto API package.") | [Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Stripe "A Stripe package is in the public source tree.") | [Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Paypal "PayPal package.") | [Add-on‡](https://github.com/usman-shamim/bagisto-automation/blob/816dad29d58fbe00b1ce3951304a393942b4d774/README.md "Bagisto Automation sends signed product update events with retries. The cited plugin documents a single event.") |
| [**Magento**](https://github.com/magento/magento2) | [GraphQL](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/GraphQl "Magento provides GraphQL alongside REST APIs.") | [Add-on](https://marketplace.stripe.com/apps/payments-for-magento-2 "Stripe module for Magento 2.") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Paypal "PayPal module in Magento Open Source.") | [Paid](https://developer.adobe.com/commerce/extensibility/webhooks/ "Adobe Commerce Webhooks make synchronous external calls. Only the commercial implementation is documented here.") |
| [**Medusa**](https://github.com/medusajs/medusa) | [REST](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/medusa/src/api "Store and admin API routes.") | [Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/providers/payment-stripe/README.md "The provider is a dependency of @medusajs/medusa. Register it and configure Stripe credentials.") | [Add-on](https://github.com/amaster507/medusa-payment-paypal "Independent PayPal gateway for Medusa v2.") | [Agent callbacks‡](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce "The Finance District plugin sends callbacks to agents on order placement. This is specific to the integration.") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [REST](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Api "Product API resources in the public bundle.") | [Add-on](https://extensions.oroinc.com/orocommerce/extension/stripe-for-orocommerce/ "Stripe payment extension.") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PayPalBundle "PayPal bundle.") | [Core](https://doc.oroinc.com/bundles/platform/IntegrationBundle/webhooks/ "The public IntegrationBundle supports outbound HTTP POST notifications for configured topics.") |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [REST](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/admin-api "Admin API resources.") | [Add-on](https://addons.prestashop.com/en/payment-card-wallet/17856-stripe-payment-pro-sca-ready.html "Stripe Payments Pro module.") | [Add-on](https://github.com/PrestaShopCorp/ps_checkout/blob/6ad96d476be9043e664bb460fdb4afe4d58c946c/README.md "PrestaShop Checkout is the official module developed in partnership with PayPal.") | [Add-on](https://github.com/prestaalba/ps_webhooks "The ps_webhooks module maps PrestaShop actions to external target URLs.") |
| [**Saleor**](https://github.com/saleor/saleor) | [GraphQL](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/graphql "GraphQL queries and mutations.") | [Add-on](https://apps.saleor.io/apps/stripe "Saleor Commerce publishes a separate Stripe app. The older built-in Stripe plugin is deprecated.") | — | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/webhook "Webhook subscriptions") |
| [**Shopware**](https://github.com/shopware/shopware) | [REST](https://developer.shopware.com/docs/concepts/api/ "Admin API and Store API for separate roles.") | [Add-on](https://store.shopware.com/de/strip58358613686f/stripe-payments-fuer-shopware-6-plugin.html "Stripe Payments for Shopware 6.") | [Add-on](https://github.com/shopware/SwagPayPal "Shopware PayPal extension.") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/Webhook "Framework webhook dispatcher") |
| [**Spree**](https://github.com/spree/spree) | [REST](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/api "REST API engine.") | [Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers/stripe "New projects include the Stripe provider. Older projects can add the gem.") | [Add-on](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers/paypal "Install the spree_paypal_checkout gem from the public Spree repository.") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/webhooks.mdx "Webhook event documentation") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [REST](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/ApiBundle "Sylius API Platform bundle.") | [Add-on](https://github.com/Sylius/StripePlugin "Stripe Checkout and Web Elements plugin.") | [Add-on](https://github.com/Sylius/PayPalPlugin "PayPal Commerce Platform plugin.") | [Add-on‡](https://github.com/emporiqa/sylius/blob/de0476ab62a4793bbe64968b7631238519a3e832/README.md "Emporiqa sends product updates and order completion notifications to its configured webhook URL.") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [GraphQL](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/api "Separate Shop and Admin GraphQL APIs.") | [Add-on](https://docs.vendure.io/current/community-plugins/stripe-plugin "Community Stripe plugin.") | [Lab](https://github.com/hopatibo/vendure-paypal-checkout "Community example. Copy and register a custom PayPal Checkout handler in the server.") | [Add-on](https://vendure.io/blog/community-spotlight-webhook-plugin "Pinelab sends outgoing HTTP notifications in response to Vendure events.") |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [GraphQL](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/graphql.md "Storefront and merchant GraphQL endpoints sit alongside REST.") | [Add-on](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/extensions/apps/stripe/README.md "The repository supplies a Stripe app. Activation and a configured provider account are separate steps.") | [Add-on](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/extensions/apps/paypal/README.md "The repository supplies a PayPal app. Activation and a configured provider account are separate steps.") | [Add-on](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/apps/src/service/webhook_dispatch.rs "A connector app dispatches subscribed events and manages retries.") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [REST](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/docs/apis/rest-api "The REST API exposes management resources.") | [Add-on](https://github.com/woocommerce/woocommerce-gateway-stripe "Separate WooCommerce Stripe gateway.") | [Add-on](https://github.com/woocommerce/woocommerce-paypal-payments "PayPal Payments for WooCommerce.") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-webhook.php "Webhook resource") |

<details><summary>Implementation notes and sources</summary>

**Bagisto**

- [API style](https://github.com/bagisto/bagisto-api) — REST endpoints are supplied by the separately installed Bagisto API package.
- [Stripe · Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Stripe) — A Stripe package is in the public source tree.
- [PayPal · Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Paypal) — PayPal package.
- [Outbound webhooks · Add-on‡](https://github.com/usman-shamim/bagisto-automation/blob/816dad29d58fbe00b1ce3951304a393942b4d774/README.md) — Bagisto Automation sends signed product update events with retries. The cited plugin documents a single event.

**Magento**

- [API style](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/GraphQl) — Magento provides GraphQL alongside REST APIs.
- [Stripe · Add-on](https://marketplace.stripe.com/apps/payments-for-magento-2) — Stripe module for Magento 2.
- [PayPal · Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Paypal) — PayPal module in Magento Open Source.
- [Outbound webhooks · Paid](https://developer.adobe.com/commerce/extensibility/webhooks/) — Adobe Commerce Webhooks make synchronous external calls. Only the commercial implementation is documented here.

**Medusa**

- [API style](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/medusa/src/api) — Store and admin API routes.
- [Stripe · Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/providers/payment-stripe/README.md) — The provider is a dependency of @medusajs/medusa. Register it and configure Stripe credentials.
- [PayPal · Add-on](https://github.com/amaster507/medusa-payment-paypal) — Independent PayPal gateway for Medusa v2.
- [Outbound webhooks · Add-on‡](https://medusajs.com/integrations/%40financedistrictmedusa-plugin-agentic-commerce) — The Finance District plugin sends callbacks to agents on order placement. This is specific to the integration.

**OroCommerce**

- [API style](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Api) — Product API resources in the public bundle.
- [Stripe · Add-on](https://extensions.oroinc.com/orocommerce/extension/stripe-for-orocommerce/) — Stripe payment extension.
- [PayPal · Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PayPalBundle) — PayPal bundle.
- [Outbound webhooks · Core](https://doc.oroinc.com/bundles/platform/IntegrationBundle/webhooks/) — The public IntegrationBundle supports outbound HTTP POST notifications for configured topics.

**PrestaShop**

- [API style](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/admin-api) — Admin API resources.
- [Stripe · Add-on](https://addons.prestashop.com/en/payment-card-wallet/17856-stripe-payment-pro-sca-ready.html) — Stripe Payments Pro module.
- [PayPal · Add-on](https://github.com/PrestaShopCorp/ps_checkout/blob/6ad96d476be9043e664bb460fdb4afe4d58c946c/README.md) — PrestaShop Checkout is the official module developed in partnership with PayPal.
- [Outbound webhooks · Add-on](https://github.com/prestaalba/ps_webhooks) — The ps_webhooks module maps PrestaShop actions to external target URLs.

**Saleor**

- [API style](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/graphql) — GraphQL queries and mutations.
- [Stripe · Add-on](https://apps.saleor.io/apps/stripe) — Saleor Commerce publishes a separate Stripe app. The older built-in Stripe plugin is deprecated.
- [Outbound webhooks · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/webhook) — Webhook subscriptions

**Shopware**

- [API style](https://developer.shopware.com/docs/concepts/api/) — Admin API and Store API for separate roles.
- [Stripe · Add-on](https://store.shopware.com/de/strip58358613686f/stripe-payments-fuer-shopware-6-plugin.html) — Stripe Payments for Shopware 6.
- [PayPal · Add-on](https://github.com/shopware/SwagPayPal) — Shopware PayPal extension.
- [Outbound webhooks · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/Webhook) — Framework webhook dispatcher

**Spree**

- [API style](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/api) — REST API engine.
- [Stripe · Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers/stripe) — New projects include the Stripe provider. Older projects can add the gem.
- [PayPal · Add-on](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers/paypal) — Install the spree_paypal_checkout gem from the public Spree repository.
- [Outbound webhooks · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/webhooks.mdx) — Webhook event documentation

**Sylius**

- [API style](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/ApiBundle) — Sylius API Platform bundle.
- [Stripe · Add-on](https://github.com/Sylius/StripePlugin) — Stripe Checkout and Web Elements plugin.
- [PayPal · Add-on](https://github.com/Sylius/PayPalPlugin) — PayPal Commerce Platform plugin.
- [Outbound webhooks · Add-on‡](https://github.com/emporiqa/sylius/blob/de0476ab62a4793bbe64968b7631238519a3e832/README.md) — Emporiqa sends product updates and order completion notifications to its configured webhook URL.

**Vendure**

- [API style](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/api) — Separate Shop and Admin GraphQL APIs.
- [Stripe · Add-on](https://docs.vendure.io/current/community-plugins/stripe-plugin) — Community Stripe plugin.
- [PayPal · Lab](https://github.com/hopatibo/vendure-paypal-checkout) — Community example. Copy and register a custom PayPal Checkout handler in the server.
- [Outbound webhooks · Add-on](https://vendure.io/blog/community-spotlight-webhook-plugin) — Pinelab sends outgoing HTTP notifications in response to Vendure events.

**Veyndo**

- [API style](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/graphql.md) — Storefront and merchant GraphQL endpoints sit alongside REST.
- [Stripe · Add-on](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/extensions/apps/stripe/README.md) — The repository supplies a Stripe app. Activation and a configured provider account are separate steps.
- [PayPal · Add-on](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/extensions/apps/paypal/README.md) — The repository supplies a PayPal app. Activation and a configured provider account are separate steps.
- [Outbound webhooks · Add-on](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/apps/src/service/webhook_dispatch.rs) — A connector app dispatches subscribed events and manages retries.

**WooCommerce**

- [API style](https://github.com/woocommerce/woocommerce/tree/b7a6a362903721549743da53edfd2912c8ba8d43/docs/apis/rest-api) — The REST API exposes management resources.
- [Stripe · Add-on](https://github.com/woocommerce/woocommerce-gateway-stripe) — Separate WooCommerce Stripe gateway.
- [PayPal · Add-on](https://github.com/woocommerce/woocommerce-paypal-payments) — PayPal Payments for WooCommerce.
- [Outbound webhooks · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/class-wc-webhook.php) — Webhook resource

</details>

Each API cell shows one integration surface. The webhook column requires outbound delivery to an external URL. A connector limited to its own service or one event is marked ‡. In-process events alone do not qualify. Payment providers still require merchant accounts, region checks and credentials. Saleor [deprecated its built-in Stripe plugin](https://docs.saleor.io/developer/app-store/legacy-plugins/stripe) in favor of its app.

<a id="translations"></a>

## 11 · Translations and currencies

| Platform | Catalog | UI localization | Currencies | Locale resources¹ |
| --- | --- | --- | --- | --- |
| [**Bagisto**](https://github.com/bagisto/bagisto) | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Models/ProductAttributeValue.php "Attributes can have locale-specific values.") | [Laravel](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Admin/src/Resources/lang "Translation files in the administration package.") | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Core/src/Models/Currency.php "Currency model") | [23 · Admin](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Admin/src/Resources/lang "Admin locale resources, including regional variants. File presence does not indicate translation completeness. ar, bn, ca, de, en, es, fa, fr, he, hi_IN, id, it, ja, nl, pl, pt_BR, ro, ru, sin, sw, tr, uk, zh_CN") |
| [**Magento**](https://github.com/magento/magento2) | [Core](https://experienceleague.adobe.com/en/docs/commerce-admin/stores-sales/site-store/store-localize "Localize individual store views.") | [Dictionaries](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/i18n "Magento language packages and dictionaries.") | [Core](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Directory/Model/Currency.php "Store currency model") | [7 · Registrations](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/i18n/Magento "Language package registrations in app/i18n/Magento. These folders do not measure translated strings. de_DE, en_US, es_ES, fr_FR, nl_NL, pt_BR, zh_Hans_CN") |
| [**Medusa**](https://github.com/medusajs/medusa) | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/translation "Translation module in core.") | [Dashboard](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/admin/dashboard/src/i18n "Dashboard interface translations.") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/currency "Currency module") | [35 · Dashboard](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/admin/dashboard/src/i18n/translations "Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, bg, bs, cs, de, el, en, enGB, es, fa, fi, fr, he, hr, hu, id, it, ja, ko, lt, mk, mn, nl, pl, ptBR, ptPT, ro, ru, sv, th, tr, uk, vi, zhCN, zhTW") |
| [**OroCommerce**](https://github.com/oroinc/orocommerce) | [Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Entity/ProductName.php "Product names are localized values.") | [Language packs](https://doc.oroinc.com/user/concept-guides/localization/ "Manage languages, translations and localizations.") | [Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Entity/PriceListCurrency.php "Currencies by price list") | — |
| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Product.php "Multilingual fields on the product model.") | [Packs](https://devdocs.prestashop-project.org/9/development/internationalization/localization-packs/ "Install language and localization packs.") | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Currency.php "Currency model") | — |
| [**Saleor**](https://github.com/saleor/saleor) | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/graphql/translations "GraphQL translation operations.") | [Dashboard](https://github.com/saleor/saleor-dashboard/blob/main/src/components/Locale/Locale.tsx "Locale selection lives in the separate dashboard project.") | [Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/channel/models.py "Currency per channel") | [41 · Dashboard](https://github.com/saleor/saleor-dashboard/tree/ea202e9d9bac5e5e2b65e3a991f960c01be4a5f4/locale "Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, az, bg, bn, ca, cs, da, de, el, es, es_CO, et, fa, fr, hi, hu, hy, id, is, it, ja, ko, mn, nb, nl, pl, pt-BR, pt, ro, ru, sk, sl, sq, sr, sv, th, tr, uk, vi, zh-Hans, zh-Hant") |
| [**Shopware**](https://github.com/shopware/shopware) | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductTranslation "Product fields are stored per language.") | [Crowdin](https://github.com/shopware/translations "Translation files are synchronized from Crowdin.") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/System/Currency "Currency configuration") | [45 · Translation repository](https://github.com/shopware/translations/tree/49868666728ea0d009879dd4ea157faa0e0afa87/translations "Translation repository locale resources, including regional variants. File presence does not indicate translation completeness. ach-UG, af-ZA, ar-SA, bg-BG, bs-BA, ca-ES, cs-CZ, da-DK, de-AT, de-CH, de-DE, el-GR, en-GB, en-US, es-AR, es-ES, et-EE, fi-FI, fr-FR, hi-IN, hr-HR, hu-HU, hy-AM, id-ID, it-IT, ja-JP, ko-KR, lt-LT, lv-LV, nl-NL, nn-NO, pl-PL, pt-BR, pt-PT, ro-RO, ru-RU, sk-SK, sl-SI, sq-AL, sr-RS, sv-SE, th-TH, tr-TR, uk-UA, vi-VN") |
| [**Spree**](https://github.com/spree/spree) | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/translations.mdx "Spree translation models and locales.") | [Dashboard](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/dashboard/customization/translations.mdx "Dashboard translation resources and customization.") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/pricing.mdx "Pricing by currency") | [44 · Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/config/locales "Core locale resources, including regional variants. File presence does not indicate translation completeness. ar, be, bg, ca, cs, da, de-CH, de, el, en, es-CL, es-EC, es-MX, es, et, fa, fi, fr, hu, id, it, ja, km, ko, ku, lt, lv, nb, ne, nl, pl, pt-BR, pt, ro, ru, sk, sl-SI, sv, th, tr, uk, vi, zh-CN, zh-TW") |
| [**Sylius**](https://github.com/Sylius/Sylius) | [Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Core/Model/ProductTranslation.php "Translated product fields.") | [Symfony](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/AdminBundle/Resources/translations "Translation catalogs in the main repository.") | [Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Currency "Currency component") | [51 · Admin messages](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/AdminBundle/Resources/translations "Admin messages locale resources, including regional variants. File presence does not indicate translation completeness. af, ar, be, bg, ca, cs, da, de, de_AT, de_CH, el, en, en_GB, es, et, fa, fi, fr, fr_BE, fr_CA, he, hi, hr, hu, id, is, it, ja, ko, lt, lv, mn, nl, no, pl, pt, pt_BR, ro, ru, sk, sl, sq, sr, sr_CS, sv, th, tr, uk, vi, zh_CN, zh_TW") |
| [**Vendure**](https://github.com/vendurehq/vendure) | [Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/product/product-translation.entity.ts "Product translation entities.") | [Dashboard](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/dashboard/src/i18n/locales "Dashboard locale catalogs.") | [Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/channel/channel.entity.ts "Channel currency configuration") | [28 · Dashboard](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/dashboard/src/i18n/locales "Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, bg, cs, de, en, es, fa, fr, he, hr, hu, it, ja, ko, nb, ne, nl, pl, pt_BR, pt_PT, ro, ru, sv, tr, uk, uz, zh_Hans, zh_Hant") |
| [**Veyndo**](https://github.com/veyndo/veyndo) | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/localization.md "Shops can configure content languages independently of the interface.") | [Dictionaries](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/localization.md "Studio and storefront ship English, German, French and Spanish.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/currencies.md "Each sales channel selects currencies from a shop registry. A cart uses a single currency.") | [4 · Studio and shop](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/frontend/src/shared/i18n/locales/README.md "Studio and storefront dictionaries use four distinct locales. de, en, es, fr") |
| [**WooCommerce**](https://github.com/woocommerce/woocommerce) | [Add-on](https://woocommerce.com/products/weglot-translate-woocommerce/ "Weglot adds translation to a WooCommerce site.") | [WordPress](https://translate.wordpress.org/projects/wp-plugins/woocommerce/ "Contribute languages and inspect completion per locale.") | [Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/wc-core-functions.php "Store currency settings, not simultaneous currencies") | — |

<details><summary>Implementation notes and sources</summary>

**Bagisto**

- [Catalog translations · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Models/ProductAttributeValue.php) — Attributes can have locale-specific values.
- [Interface localization](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Admin/src/Resources/lang) — Translation files in the administration package.
- [Currency handling · Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Core/src/Models/Currency.php) — Currency model
- [Locale files](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Admin/src/Resources/lang) — Admin locale resources, including regional variants. File presence does not indicate translation completeness. ar, bn, ca, de, en, es, fa, fr, he, hi_IN, id, it, ja, nl, pl, pt_BR, ro, ru, sin, sw, tr, uk, zh_CN

**Magento**

- [Catalog translations · Core](https://experienceleague.adobe.com/en/docs/commerce-admin/stores-sales/site-store/store-localize) — Localize individual store views.
- [Interface localization](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/i18n) — Magento language packages and dictionaries.
- [Currency handling · Core](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Directory/Model/Currency.php) — Store currency model
- [Locale files](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/i18n/Magento) — Language package registrations in app/i18n/Magento. These folders do not measure translated strings. de_DE, en_US, es_ES, fr_FR, nl_NL, pt_BR, zh_Hans_CN

**Medusa**

- [Catalog translations · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/translation) — Translation module in core.
- [Interface localization](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/admin/dashboard/src/i18n) — Dashboard interface translations.
- [Currency handling · Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/currency) — Currency module
- [Locale files](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/admin/dashboard/src/i18n/translations) — Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, bg, bs, cs, de, el, en, enGB, es, fa, fi, fr, he, hr, hu, id, it, ja, ko, lt, mk, mn, nl, pl, ptBR, ptPT, ro, ru, sv, th, tr, uk, vi, zhCN, zhTW

**OroCommerce**

- [Catalog translations · Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Entity/ProductName.php) — Product names are localized values.
- [Interface localization](https://doc.oroinc.com/user/concept-guides/localization/) — Manage languages, translations and localizations.
- [Currency handling · Core](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Entity/PriceListCurrency.php) — Currencies by price list

**PrestaShop**

- [Catalog translations · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Product.php) — Multilingual fields on the product model.
- [Interface localization](https://devdocs.prestashop-project.org/9/development/internationalization/localization-packs/) — Install language and localization packs.
- [Currency handling · Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Currency.php) — Currency model

**Saleor**

- [Catalog translations · Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/graphql/translations) — GraphQL translation operations.
- [Interface localization](https://github.com/saleor/saleor-dashboard/blob/main/src/components/Locale/Locale.tsx) — Locale selection lives in the separate dashboard project.
- [Currency handling · Core](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/channel/models.py) — Currency per channel
- [Locale files](https://github.com/saleor/saleor-dashboard/tree/ea202e9d9bac5e5e2b65e3a991f960c01be4a5f4/locale) — Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, az, bg, bn, ca, cs, da, de, el, es, es_CO, et, fa, fr, hi, hu, hy, id, is, it, ja, ko, mn, nb, nl, pl, pt-BR, pt, ro, ru, sk, sl, sq, sr, sv, th, tr, uk, vi, zh-Hans, zh-Hant

**Shopware**

- [Catalog translations · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductTranslation) — Product fields are stored per language.
- [Interface localization](https://github.com/shopware/translations) — Translation files are synchronized from Crowdin.
- [Currency handling · Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/System/Currency) — Currency configuration
- [Locale files](https://github.com/shopware/translations/tree/49868666728ea0d009879dd4ea157faa0e0afa87/translations) — Translation repository locale resources, including regional variants. File presence does not indicate translation completeness. ach-UG, af-ZA, ar-SA, bg-BG, bs-BA, ca-ES, cs-CZ, da-DK, de-AT, de-CH, de-DE, el-GR, en-GB, en-US, es-AR, es-ES, et-EE, fi-FI, fr-FR, hi-IN, hr-HR, hu-HU, hy-AM, id-ID, it-IT, ja-JP, ko-KR, lt-LT, lv-LV, nl-NL, nn-NO, pl-PL, pt-BR, pt-PT, ro-RO, ru-RU, sk-SK, sl-SI, sq-AL, sr-RS, sv-SE, th-TH, tr-TR, uk-UA, vi-VN

**Spree**

- [Catalog translations · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/translations.mdx) — Spree translation models and locales.
- [Interface localization](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/dashboard/customization/translations.mdx) — Dashboard translation resources and customization.
- [Currency handling · Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/pricing.mdx) — Pricing by currency
- [Locale files](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/config/locales) — Core locale resources, including regional variants. File presence does not indicate translation completeness. ar, be, bg, ca, cs, da, de-CH, de, el, en, es-CL, es-EC, es-MX, es, et, fa, fi, fr, hu, id, it, ja, km, ko, ku, lt, lv, nb, ne, nl, pl, pt-BR, pt, ro, ru, sk, sl-SI, sv, th, tr, uk, vi, zh-CN, zh-TW

**Sylius**

- [Catalog translations · Core](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Core/Model/ProductTranslation.php) — Translated product fields.
- [Interface localization](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/AdminBundle/Resources/translations) — Translation catalogs in the main repository.
- [Currency handling · Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Currency) — Currency component
- [Locale files](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/AdminBundle/Resources/translations) — Admin messages locale resources, including regional variants. File presence does not indicate translation completeness. af, ar, be, bg, ca, cs, da, de, de_AT, de_CH, el, en, en_GB, es, et, fa, fi, fr, fr_BE, fr_CA, he, hi, hr, hu, id, is, it, ja, ko, lt, lv, mn, nl, no, pl, pt, pt_BR, ro, ru, sk, sl, sq, sr, sr_CS, sv, th, tr, uk, vi, zh_CN, zh_TW

**Vendure**

- [Catalog translations · Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/product/product-translation.entity.ts) — Product translation entities.
- [Interface localization](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/dashboard/src/i18n/locales) — Dashboard locale catalogs.
- [Currency handling · Core](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/channel/channel.entity.ts) — Channel currency configuration
- [Locale files](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/dashboard/src/i18n/locales) — Dashboard locale resources, including regional variants. File presence does not indicate translation completeness. ar, bg, cs, de, en, es, fa, fr, he, hr, hu, it, ja, ko, nb, ne, nl, pl, pt_BR, pt_PT, ro, ru, sv, tr, uk, uz, zh_Hans, zh_Hant

**Veyndo**

- [Catalog translations · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/localization.md) — Shops can configure content languages independently of the interface.
- [Interface localization](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/localization.md) — Studio and storefront ship English, German, French and Spanish.
- [Currency handling · Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/currencies.md) — Each sales channel selects currencies from a shop registry. A cart uses a single currency.
- [Locale files](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/frontend/src/shared/i18n/locales/README.md) — Studio and storefront dictionaries use four distinct locales. de, en, es, fr

**WooCommerce**

- [Catalog translations · Add-on](https://woocommerce.com/products/weglot-translate-woocommerce/) — Weglot adds translation to a WooCommerce site.
- [Interface localization](https://translate.wordpress.org/projects/wp-plugins/woocommerce/) — Contribute languages and inspect completion per locale.
- [Currency handling · Core](https://github.com/woocommerce/woocommerce/blob/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/includes/wc-core-functions.php) — Store currency settings, not simultaneous currencies

</details>

¹ Counts are a snapshot of locale files or folders in the linked component. Regional variants count individually. The components differ, so use the source link to check your target locale. File counts do not measure translation completeness. Currency handling includes a configurable store currency and does not guarantee simultaneous checkout in several currencies.

<a id="screenshots"></a>

## Screenshots · inside the platforms

Open a screenshot at full resolution or choose a project name to inspect its code. These are upstream screenshots from product documentation and project repositories. Versions and editions vary.

| [**Bagisto**](https://github.com/bagisto/bagisto) | [**Magento**](https://github.com/magento/magento2) |
| --- | --- |
| <a href="https://raw.githubusercontent.com/bagisto/user-guide/3ed703c67707dc230b0926de0b2515f97f55942a/src/public/images/products/products-grid.png"><img width="430" src="https://raw.githubusercontent.com/bagisto/user-guide/3ed703c67707dc230b0926de0b2515f97f55942a/src/public/images/products/products-grid.png" alt="Bagisto · Product grid"></a> | <a href="https://raw.githubusercontent.com/AdobeDocs/commerce-admin.en/29c5024299505f6f0dcbb5e66c8e1f9c5b5da076/help/catalog/assets/products-grid.png"><img width="430" src="https://raw.githubusercontent.com/AdobeDocs/commerce-admin.en/29c5024299505f6f0dcbb5e66c8e1f9c5b5da076/help/catalog/assets/products-grid.png" alt="Magento · Adobe Commerce admin guide · product grid"></a> |
| Product grid | Adobe Commerce admin guide · product grid |

| [**Medusa**](https://github.com/medusajs/medusa) | [**OroCommerce**](https://github.com/oroinc/orocommerce) |
| --- | --- |
| <a href="https://res.cloudinary.com/dza7lstvk/image/upload/v1/User%20Guide/Screenshot_2025-02-14_at_1.01.35_PM_ecyltl.png"><img width="430" src="https://res.cloudinary.com/dza7lstvk/image/upload/v1/User%20Guide/Screenshot_2025-02-14_at_1.01.35_PM_ecyltl.png" alt="Medusa · Product catalog"></a> | <a href="https://raw.githubusercontent.com/oroinc/documentation/a104d0e5629b06a29bbb3fea62227b4c28be97bf/user/img/products/products/ProductsCategories.png"><img width="430" src="https://raw.githubusercontent.com/oroinc/documentation/a104d0e5629b06a29bbb3fea62227b4c28be97bf/user/img/products/products/ProductsCategories.png" alt="OroCommerce · Product grid and categories"></a> |
| Product catalog | Product grid and categories |

| [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | [**Saleor**](https://github.com/saleor/saleor) |
| --- | --- |
| <a href="https://raw.githubusercontent.com/PrestaShop/user-documentation-en/8cf8f5312fa4b7a0a9e9ea12721adb18b4d666ef/.gitbook/assets/57081940%20%283%29%20%283%29.png"><img width="430" src="https://raw.githubusercontent.com/PrestaShop/user-documentation-en/8cf8f5312fa4b7a0a9e9ea12721adb18b4d666ef/.gitbook/assets/57081940%20%283%29%20%283%29.png" alt="PrestaShop · Product settings"></a> | <a href="https://raw.githubusercontent.com/saleor/saleor-docs/c1bc25502c240a9d2e633adb2c8b1f7dee1b6a84/public/assets/dashboard-catalog/1.jpg"><img width="430" src="https://raw.githubusercontent.com/saleor/saleor-docs/c1bc25502c240a9d2e633adb2c8b1f7dee1b6a84/public/assets/dashboard-catalog/1.jpg" alt="Saleor · Products in the dashboard"></a> |
| Product settings | Products in the dashboard |

| [**Shopware**](https://github.com/shopware/shopware) | [**Spree**](https://github.com/spree/spree) |
| --- | --- |
| <a href="https://docs.shopware.com/assets/en/shopware-6/configuration/catalogues/product-overview/v1-4-1-0/produktuebersicht_en.png"><img width="430" src="https://docs.shopware.com/assets/en/shopware-6/configuration/catalogues/product-overview/v1-4-1-0/produktuebersicht_en.png" alt="Shopware · Product overview"></a> | <a href="https://raw.githubusercontent.com/spree/spree/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/images/user/products/products/1-products-overview.png"><img width="430" src="https://raw.githubusercontent.com/spree/spree/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/images/user/products/products/1-products-overview.png" alt="Spree · Products and inventory"></a> |
| Product overview | Products and inventory |

| [**Sylius**](https://github.com/Sylius/Sylius) | [**Vendure**](https://github.com/vendurehq/vendure) |
| --- | --- |
| <a href="https://sylius.com/wp-content/uploads/2024/12/2.0-blog-02.png"><img width="430" src="https://sylius.com/wp-content/uploads/2024/12/2.0-blog-02.png" alt="Sylius · Sylius 2 admin dashboard"></a> | <a href="https://raw.githubusercontent.com/vendurehq/vendure/24ae6389744fa492dcf92155717f3076898508f9/docs/docs/guides/extending-the-dashboard/customizing-pages/action-bar-button.webp"><img width="430" src="https://raw.githubusercontent.com/vendurehq/vendure/24ae6389744fa492dcf92155717f3076898508f9/docs/docs/guides/extending-the-dashboard/customizing-pages/action-bar-button.webp" alt="Vendure · Product editor with a custom action"></a> |
| Sylius 2 admin dashboard | Product editor with a custom action |

| [**Veyndo**](https://github.com/veyndo/veyndo) | [**WooCommerce**](https://github.com/woocommerce/woocommerce) |
| --- | --- |
| <a href="https://raw.githubusercontent.com/veyndo/veyndo/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/assets/readme/showcase-studio-business-models.png"><img width="430" src="https://raw.githubusercontent.com/veyndo/veyndo/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/assets/readme/showcase-studio-business-models.png" alt="Veyndo · Studio · business models (source available)"></a> | <a href="https://raw.githubusercontent.com/woocommerce/woocommerce/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/.wordpress-org/screenshot-2.png"><img width="430" src="https://raw.githubusercontent.com/woocommerce/woocommerce/b7a6a362903721549743da53edfd2912c8ba8d43/plugins/woocommerce/.wordpress-org/screenshot-2.png" alt="WooCommerce · Product list in WordPress"></a> |
| Studio · business models (source available) | Product list in WordPress |

| [**ShopNex**](https://github.com/shopnex-ai/shopnex) |
| --- |
| <a href="https://raw.githubusercontent.com/shopnex-ai/shopnex/766a04a853722589e91ba0a40d40e843b428c1d4/docs/images/dashboard.png"><img width="430" src="https://raw.githubusercontent.com/shopnex-ai/shopnex/766a04a853722589e91ba0a40d40e843b428c1d4/docs/images/dashboard.png" alt="ShopNex · Directory extra · store dashboard"></a> |
| Directory extra · store dashboard |

Screenshots remain with their original publishers. The Magento illustration comes from the shared Adobe Commerce admin documentation. ShopNex is shown as an additional directory project.

<a id="directory"></a>

## 12 · Project directory

[C# · 3](#lang-c-sharp) &nbsp; · &nbsp; [Elixir · 1](#lang-elixir) &nbsp; · &nbsp; [Go · 1](#lang-go) &nbsp; · &nbsp; [Java · 2](#lang-java) &nbsp; · &nbsp; [PHP · 18](#lang-php) &nbsp; · &nbsp; [Python · 4](#lang-python) &nbsp; · &nbsp; [Ruby · 3](#lang-ruby) &nbsp; · &nbsp; [Rust · 1](#lang-rust) &nbsp; · &nbsp; [TypeScript · 16](#lang-typescript) &nbsp; · &nbsp; [Source available](#source-available)

Dates show GitHub repository creation and the latest default-branch commit in UTC. The label describes this repository only. It can miss work in other branches or successor projects and includes automated commits.

**Active** · last commit within 30 days and at least 12 commits in 90 days. **Dead** · archived or no commit for 365 days. **Slow** · all other repositories. These editorial thresholds measure recent public activity. A stable release can still be supported elsewhere.

<a id="lang-c-sharp"></a>

### C#

| Project | What it provides | License | Created | Last commit | 90d commits | Status |
| --- | --- | --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/16118376?s=96&amp;v=4" width="18" height="18" alt=""> [**GrandNode**](https://github.com/grandnode/grandnode2) | **Platform** · ASP.NET Core · A multi-store .NET shop backed by MongoDB. This is the successor to GrandNode 1. | [GPL-3.0](https://github.com/grandnode/grandnode2/blob/dcf5bd1da06060f17ff63109e987ef63f4c77e8f/LICENSE) | [2021-05-10](https://api.github.com/repos/grandnode/grandnode2) | [2026-12-28](https://github.com/grandnode/grandnode2/commit/dcf5bd1da06060f17ff63109e987ef63f4c77e8f) | [421](https://github.com/grandnode/grandnode2/commits/dcf5bd1da06060f17ff63109e987ef63f4c77e8f?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 155 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/19270027?s=96&amp;v=4" width="18" height="18" alt=""> [**SimplCommerce**](https://github.com/simplcommerce/SimplCommerce) | **Platform** · ASP.NET Core · A modular ASP.NET store split into feature-specific projects. | [Apache-2.0](https://github.com/simplcommerce/SimplCommerce/blob/3472ba02a6f2d9b6bdca7f7fb84957176aa799dc/License.txt) | [2016-05-21](https://api.github.com/repos/simplcommerce/SimplCommerce) | [2026-06-08](https://github.com/simplcommerce/SimplCommerce/commit/3472ba02a6f2d9b6bdca7f7fb84957176aa799dc) | [0](https://github.com/simplcommerce/SimplCommerce/commits/3472ba02a6f2d9b6bdca7f7fb84957176aa799dc?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Jun 8, 2026 · 0 in 30 days") | **Slow** |
| <img src="https://avatars.githubusercontent.com/u/4119260?s=96&amp;v=4" width="18" height="18" alt=""> [**Smartstore**](https://github.com/smartstore/Smartstore) | **Platform** · ASP.NET Core · A modular .NET storefront with a plugin system and a visual page builder. | [AGPL-3.0](https://github.com/smartstore/Smartstore/blob/9dc8566260760918192b8cf1f7a9c6b4ecdf55ca/LICENSE) | [2020-10-15](https://api.github.com/repos/smartstore/Smartstore) | [2026-12-28](https://github.com/smartstore/Smartstore/commit/9dc8566260760918192b8cf1f7a9c6b4ecdf55ca) | [656](https://github.com/smartstore/Smartstore/commits/9dc8566260760918192b8cf1f7a9c6b4ecdf55ca?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 79 in 30 days") | **Active** |

<a id="lang-elixir"></a>

### Elixir

| Project | What it provides | License | Created | Last commit | 90d commits | Status |
| --- | --- | --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/43067086?s=96&amp;v=4" width="18" height="18" alt=""> [**Avia**](https://github.com/aviacommerce/avia) | **Framework** · Phoenix · Commerce building blocks for an Elixir application. | [MIT](https://github.com/aviacommerce/avia/blob/8eb0c6707886ef404194a1cef47600c020604967/LICENSE) | [2018-02-10](https://api.github.com/repos/aviacommerce/avia) | [2022-08-08](https://github.com/aviacommerce/avia/commit/8eb0c6707886ef404194a1cef47600c020604967) | [0](https://github.com/aviacommerce/avia/commits/8eb0c6707886ef404194a1cef47600c020604967?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Aug 8, 2022 · 0 in 30 days") | **Dead** |

<a id="lang-go"></a>

### Go

| Project | What it provides | License | Created | Last commit | 90d commits | Status |
| --- | --- | --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/1917300?s=96&amp;v=4" width="18" height="18" alt=""> [**QOR**](https://github.com/qor/qor) | **Framework** · Go libraries · Go packages for admin panels, media, product data and internationalization. | [MIT](https://github.com/qor/qor/blob/652ec9e630d15110443b220786d5e6963e2ea921/LICENSE.txt) | [2014-06-06](https://api.github.com/repos/qor/qor) | [2026-12-21](https://github.com/qor/qor/commit/652ec9e630d15110443b220786d5e6963e2ea921) | [10](https://github.com/qor/qor/commits/652ec9e630d15110443b220786d5e6963e2ea921?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 21, 2026 · 4 in 30 days") | **Slow** |

<a id="lang-java"></a>

### Java

| Project | What it provides | License | Created | Last commit | 90d commits | Status |
| --- | --- | --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/47359?s=96&amp;v=4" width="18" height="18" alt=""> [**Apache OFBiz**](https://github.com/apache/ofbiz-framework) | **Framework** · OFBiz · Enterprise application components for ordering, fulfillment and accounting. | [Apache-2.0](https://github.com/apache/ofbiz-framework/blob/a11e1dda2e9d179c5bdafd19b66db771824ffc3a/LICENSE) | [2017-02-13](https://api.github.com/repos/apache/ofbiz-framework) | [2026-12-24](https://github.com/apache/ofbiz-framework/commit/a11e1dda2e9d179c5bdafd19b66db771824ffc3a) | [530](https://github.com/apache/ofbiz-framework/commits/a11e1dda2e9d179c5bdafd19b66db771824ffc3a?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 24, 2026 · 77 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/2850035?s=96&amp;v=4" width="18" height="18" alt=""> [**Shopizer**](https://github.com/shopizer-ecommerce/shopizer) | **Headless** · Spring · A Spring backend for custom shopping carts and REST storefronts. | [Apache-2.0](https://github.com/shopizer-ecommerce/shopizer/blob/6a4a0a65a3408ee8f62597b51d1b3aac24b77dee/LICENSE.md) | [2012-11-21](https://api.github.com/repos/shopizer-ecommerce/shopizer) | [2025-03-23](https://github.com/shopizer-ecommerce/shopizer/commit/6a4a0a65a3408ee8f62597b51d1b3aac24b77dee) | [0](https://github.com/shopizer-ecommerce/shopizer/commits/6a4a0a65a3408ee8f62597b51d1b3aac24b77dee?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Mar 23, 2025 · 0 in 30 days") | **Dead** |

<a id="lang-php"></a>

### PHP

| Project | What it provides | License | Created | Last commit | 90d commits | Status |
| --- | --- | --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/8647429?s=96&amp;u=c943905c3166c95d4c051bc7847a05fbaa5012ed&amp;v=4" width="18" height="18" alt=""> [**Aimeos**](https://github.com/aimeos/aimeos-laravel) | **Framework** · Laravel · Add a catalog, shopping basket and order management to Laravel. | [MIT](https://github.com/aimeos/aimeos-laravel/blob/3ea2ecb5d0d548a29500f8ead02d223643492950/LICENSE) | [2015-03-02](https://api.github.com/repos/aimeos/aimeos-laravel) | [2026-12-20](https://github.com/aimeos/aimeos-laravel/commit/3ea2ecb5d0d548a29500f8ead02d223643492950) | [16](https://github.com/aimeos/aimeos-laravel/commits/3ea2ecb5d0d548a29500f8ead02d223643492950?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 20, 2026 · 4 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/5361888?s=96&amp;v=4" width="18" height="18" alt=""> [**AvoRed**](https://github.com/avored/laravel-ecommerce) | **Headless** · Laravel · A Laravel shopping cart backend paired with separate frontend projects. | [MIT](https://github.com/avored/laravel-ecommerce/blob/9e58310553e15273a433c80f96ee1264978593f8/laravel-backend/composer.json "License declared by the Laravel backend. Check each frontend separately.") | [2015-08-18](https://api.github.com/repos/avored/laravel-ecommerce) | [2023-09-21](https://github.com/avored/laravel-ecommerce/commit/9e58310553e15273a433c80f96ee1264978593f8) | [0](https://github.com/avored/laravel-ecommerce/commits/9e58310553e15273a433c80f96ee1264978593f8?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Sep 21, 2023 · 0 in 30 days") | **Dead** |
| <img src="https://avatars.githubusercontent.com/u/43133047?s=96&amp;v=4" width="18" height="18" alt=""> [**Bagisto**](https://github.com/bagisto/bagisto) | **Platform** · Laravel · A Laravel shop with channels, inventory sources and a Vue administration interface. | [MIT](https://github.com/bagisto/bagisto/blob/4be81120c8b133a7732ff1cf1f28c74ea7b8d7e3/LICENSE) | [2018-09-10](https://api.github.com/repos/bagisto/bagisto) | [2026-12-25](https://github.com/bagisto/bagisto/commit/4be81120c8b133a7732ff1cf1f28c74ea7b8d7e3) | [809](https://github.com/bagisto/bagisto/commits/4be81120c8b133a7732ff1cf1f28c74ea7b8d7e3?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 25, 2026 · 416 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/112434999?s=96&amp;v=4" width="18" height="18" alt=""> [**Lunar**](https://github.com/lunarphp/lunar) | **Headless** · Laravel · Install product, cart and order models directly in an existing Laravel app. | [MIT](https://github.com/lunarphp/lunar/blob/1d6b625d30f9bccc77e99b10fa62a42791e6f663/LICENSE.md) | [2021-12-21](https://api.github.com/repos/lunarphp/lunar) | [2026-12-21](https://github.com/lunarphp/lunar/commit/1d6b625d30f9bccc77e99b10fa62a42791e6f663) | [29](https://github.com/lunarphp/lunar/commits/1d6b625d30f9bccc77e99b10fa62a42791e6f663?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 21, 2026 · 14 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/168457?s=96&amp;v=4" width="18" height="18" alt=""> [**Magento**](https://github.com/magento/magento2) | **Platform** · Magento 2 · Magento Open Source supports multiple store views, catalog rules and layered navigation. | [OSL-3.0](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/LICENSE.txt) | [2011-11-30](https://api.github.com/repos/magento/magento2) | [2026-12-17](https://github.com/magento/magento2/commit/8a698c4f04050078bc73ee03877dc550e8522191) | [649](https://github.com/magento/magento2/commits/8a698c4f04050078bc73ee03877dc550e8522191?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 17, 2026 · 83 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/214225?s=96&amp;v=4" width="18" height="18" alt=""> [**OpenCart**](https://github.com/opencart/opencart) | **Platform** · OpenCart · A self-hosted cart with multiple stores and a shared admin. | [GPL-3.0](https://github.com/opencart/opencart/blob/edca0405343832a989cb67b7a52bd4d421a5feb0/LICENSE.md) | [2011-08-02](https://api.github.com/repos/opencart/opencart) | [2026-12-24](https://github.com/opencart/opencart/commit/edca0405343832a989cb67b7a52bd4d421a5feb0) | [312](https://github.com/opencart/opencart/commits/edca0405343832a989cb67b7a52bd4d421a5feb0?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 24, 2026 · 66 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/57708?s=96&amp;v=4" width="18" height="18" alt=""> [**OpenMage**](https://github.com/OpenMage/magento-lts) | **Platform** · Magento 1 · A long-term community continuation of Magento 1. | [OSL-3.0](https://github.com/OpenMage/magento-lts/blob/51a642bbe5a72feb8d708824fb0097feb7a95ecb/LICENSE.txt) | [2014-10-17](https://api.github.com/repos/OpenMage/magento-lts) | [2026-12-26](https://github.com/OpenMage/magento-lts/commit/51a642bbe5a72feb8d708824fb0097feb7a95ecb) | [380](https://github.com/OpenMage/magento-lts/commits/51a642bbe5a72feb8d708824fb0097feb7a95ecb?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 26, 2026 · 165 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/4165718?s=96&amp;v=4" width="18" height="18" alt=""> [**OroCommerce**](https://github.com/oroinc/orocommerce) | **Platform** · Symfony · A B2B engine for company hierarchies, negotiated orders and custom pricing. | [OSL-3.0](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/LICENSE "The public commerce bundles are tracked here. Enterprise bundles are separate.") | [2015-07-23](https://api.github.com/repos/oroinc/orocommerce) | [2026-10-30](https://github.com/oroinc/orocommerce/commit/d2bd80628244d6f98592435b4f2eede1bd6024a6) | [44](https://github.com/oroinc/orocommerce/commits/d2bd80628244d6f98592435b4f2eede1bd6024a6?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Oct 30, 2026 · 0 in 30 days") | **Slow** |
| <img src="https://avatars.githubusercontent.com/u/59529737?s=96&amp;v=4" width="18" height="18" alt=""> [**Phoenix Cart**](https://github.com/CE-PhoenixCart/PhoenixCart) | **Platform** · Phoenix Cart · A lightweight PHP storefront with modules and language packs. | [GPL](https://github.com/CE-PhoenixCart/PhoenixCart/blob/1c2161d0f1f605724efa058ecffe66f6f4bf0e55/index.php "GPL is declared in the main entry file. Check the version before reuse.") | [2021-03-06](https://api.github.com/repos/CE-PhoenixCart/PhoenixCart) | [2026-09-13](https://github.com/CE-PhoenixCart/PhoenixCart/commit/1c2161d0f1f605724efa058ecffe66f6f4bf0e55) | [0](https://github.com/CE-PhoenixCart/PhoenixCart/commits/1c2161d0f1f605724efa058ecffe66f6f4bf0e55?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Sep 13, 2026 · 0 in 30 days") | **Slow** |
| <img src="https://avatars.githubusercontent.com/u/2815696?s=96&amp;v=4" width="18" height="18" alt=""> [**PrestaShop**](https://github.com/PrestaShop/PrestaShop) | **Platform** · Symfony · Manage multiple shops from one back office and extend them with modules. | [OSL-3.0](https://github.com/PrestaShop/PrestaShop/blob/83238b8f6c452b4ca9c0b4f76a666a01631aada6/LICENSE.md "OSL covers core. Modules may use AFL-3.0.") | [2012-11-19](https://api.github.com/repos/PrestaShop/PrestaShop) | [2026-12-27](https://github.com/PrestaShop/PrestaShop/commit/83238b8f6c452b4ca9c0b4f76a666a01631aada6) | [1051](https://github.com/PrestaShop/PrestaShop/commits/83238b8f6c452b4ca9c0b4f76a666a01631aada6?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 27, 2026 · 467 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/360458172?s=96&amp;v=4" width="18" height="18" alt=""> [**S-Cart**](https://github.com/gp247-official/s-cart) | **Platform** · Laravel · Laravel shop built on GP247. Multi-vendor and multi-store are separately offered Pro plugins. | [MIT](https://github.com/gp247-official/s-cart/blob/0a45ca75bf6c06e7cd4fd135ed9623f576d915ba/LICENSE) | [2020-04-01](https://api.github.com/repos/gp247-official/s-cart) | [2026-12-28](https://github.com/gp247-official/s-cart/commit/0a45ca75bf6c06e7cd4fd135ed9623f576d915ba) | [64](https://github.com/gp247-official/s-cart/commits/0a45ca75bf6c06e7cd4fd135ed9623f576d915ba?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 12 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/612628?s=96&amp;v=4" width="18" height="18" alt=""> [**Shopware**](https://github.com/shopware/shopware) | **Platform** · Symfony · Shopware 6 with sales channels, visual page design and native Admin and Store API MCP endpoints (experimental in 6.7). | [MIT](https://github.com/shopware/shopware/blob/92382e4a3e4ca5d28da7b19c6e038d36fd41d782/LICENSE "MIT covers the core. Paid plans and extensions may have different terms.") | [2018-05-03](https://api.github.com/repos/shopware/shopware) | [2026-12-28](https://github.com/shopware/shopware/commit/92382e4a3e4ca5d28da7b19c6e038d36fd41d782) | [1513](https://github.com/shopware/shopware/commits/92382e4a3e4ca5d28da7b19c6e038d36fd41d782?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 559 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/719423?s=96&amp;v=4" width="18" height="18" alt=""> [**Sylius**](https://github.com/Sylius/Sylius) | **Framework** · Symfony · Assemble a custom storefront and checkout from Symfony components. | [MIT](https://github.com/Sylius/Sylius/blob/f7e0884f1bb149ea4e3a84097ec377acbb4bad22/LICENSE) | [2011-11-05](https://api.github.com/repos/Sylius/Sylius) | [2026-12-23](https://github.com/Sylius/Sylius/commit/f7e0884f1bb149ea4e3a84097ec377acbb4bad22) | [290](https://github.com/Sylius/Sylius/commits/f7e0884f1bb149ea4e3a84097ec377acbb4bad22?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 23, 2026 · 100 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/2196919?s=96&amp;v=4" width="18" height="18" alt=""> [**Thelia**](https://github.com/thelia/thelia) | **Framework** · Symfony · Build a custom store with Symfony, API Platform and Thelia modules. | [GPL-3.0](https://github.com/thelia/thelia/blob/75ba3c7832ea96d34ad26aa13495aa26141fd072/LICENSE) | [2013-03-18](https://api.github.com/repos/thelia/thelia) | [2026-12-28](https://github.com/thelia/thelia/commit/75ba3c7832ea96d34ad26aa13495aa26141fd072) | [2296](https://github.com/thelia/thelia/commits/75ba3c7832ea96d34ad26aa13495aa26141fd072?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 821 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/33227344?s=96&amp;v=4" width="18" height="18" alt=""> [**Vanilo**](https://github.com/vanilophp/framework) | **Framework** · Laravel · Individual Laravel packages for products, carts, orders and payments. | [MIT](https://github.com/vanilophp/framework/blob/3eb654b1572b43a057b82d361d3e3601f32e413e/LICENSE.md) | [2017-08-22](https://api.github.com/repos/vanilophp/framework) | [2026-12-28](https://github.com/vanilophp/framework/commit/3eb654b1572b43a057b82d361d3e3601f32e413e) | [61](https://github.com/vanilophp/framework/commits/3eb654b1572b43a057b82d361d3e3601f32e413e?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 15 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/302738?s=96&amp;u=512da2f49e7c5bab3a0c75cdf3012e48978af0eb&amp;v=4" width="18" height="18" alt=""> [**Vvveb**](https://github.com/givanz/Vvveb) | **Platform** · Vvveb · A visual site builder and CMS with a shopping cart and product catalog. | [AGPL-3.0](https://github.com/givanz/Vvveb/blob/5d333228e0ef25db86a23f4130b00fbea6c7a716/LICENSE) | [2018-05-29](https://api.github.com/repos/givanz/Vvveb) | [2026-10-29](https://github.com/givanz/Vvveb/commit/5d333228e0ef25db86a23f4130b00fbea6c7a716) | [25](https://github.com/givanz/Vvveb/commits/5d333228e0ef25db86a23f4130b00fbea6c7a716?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Oct 29, 2026 · 0 in 30 days") | **Slow** |
| <img src="https://avatars.githubusercontent.com/u/473596?s=96&amp;v=4" width="18" height="18" alt=""> [**WooCommerce**](https://github.com/woocommerce/woocommerce) | **Platform** · WordPress · Add products, payments and shipping to a WordPress site. | [GPL-2.0](https://github.com/woocommerce/woocommerce/blob/a6152ba7ebcf5cae63d44db160f20555f31717c3/license.txt) | [2011-08-09](https://api.github.com/repos/woocommerce/woocommerce) | [2026-12-28](https://github.com/woocommerce/woocommerce/commit/a6152ba7ebcf5cae63d44db160f20555f31717c3) | [1875](https://github.com/woocommerce/woocommerce/commits/a6152ba7ebcf5cae63d44db160f20555f31717c3?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 531 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/668145?s=96&amp;v=4" width="18" height="18" alt=""> [**Yupe**](https://github.com/yupe/yupe) | **Platform** · Yii · A Yii-based CMS with storefront and catalog modules. | [BSD-3-Clause](https://github.com/yupe/yupe/blob/ba08d17f4455446e820ffeca408728e8d568b29b/LICENSE) | [2011-03-14](https://api.github.com/repos/yupe/yupe) | [2025-02-27](https://github.com/yupe/yupe/commit/ba08d17f4455446e820ffeca408728e8d568b29b) | [0](https://github.com/yupe/yupe/commits/ba08d17f4455446e820ffeca408728e8d568b29b?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Feb 27, 2025 · 0 in 30 days") | **Dead** |

<a id="lang-python"></a>

### Python

| Project | What it provides | License | Created | Last commit | 90d commits | Status |
| --- | --- | --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/9057806?s=96&amp;v=4" width="18" height="18" alt=""> [**Django Oscar**](https://github.com/django-oscar/django-oscar) | **Framework** · Django · Replace individual Django apps to customize offers, shipping and checkout. | [BSD-3-Clause](https://github.com/django-oscar/django-oscar/blob/b2231ba8e6a8c3161515ccf4ec9e59ffc0439da5/LICENSE) | [2010-12-08](https://api.github.com/repos/django-oscar/django-oscar) | [2026-12-24](https://github.com/django-oscar/django-oscar/commit/b2231ba8e6a8c3161515ccf4ec9e59ffc0439da5) | [15](https://github.com/django-oscar/django-oscar/commits/b2231ba8e6a8c3161515ccf4ec9e59ffc0439da5?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 24, 2026 · 11 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/836974?s=96&amp;v=4" width="18" height="18" alt=""> [**Frappe Webshop**](https://github.com/frappe/webshop) | **Platform** · Frappe · Build an online catalog and shopping cart for an ERPNext installation. | [GPL-3.0](https://github.com/frappe/webshop/blob/ad0830498495ebdc0d7707bd44cc02c41009e3d3/LICENSE) | [2022-11-10](https://api.github.com/repos/frappe/webshop) | [2026-12-16](https://github.com/frappe/webshop/commit/ad0830498495ebdc0d7707bd44cc02c41009e3d3) | [6](https://github.com/frappe/webshop/commits/ad0830498495ebdc0d7707bd44cc02c41009e3d3?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 16, 2026 · 5 in 30 days") | **Slow** |
| <img src="https://avatars.githubusercontent.com/u/13796165?s=96&amp;v=4" width="18" height="18" alt=""> [**Saleor**](https://github.com/saleor/saleor) | **Headless** · Django · A GraphQL commerce API with channels, warehouses and event-driven apps. | [BSD-3-Clause](https://github.com/saleor/saleor/blob/30e96205b5ec2045a8f298aea62f831a296eecfe/LICENSE) | [2013-02-12](https://api.github.com/repos/saleor/saleor) | [2026-12-22](https://github.com/saleor/saleor/commit/30e96205b5ec2045a8f298aea62f831a296eecfe) | [82](https://github.com/saleor/saleor/commits/30e96205b5ec2045a8f298aea62f831a296eecfe?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 22, 2026 · 23 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/12714852?s=96&amp;v=4" width="18" height="18" alt=""> [**Shuup**](https://github.com/shuup/shuup) | **Platform** · Django · A Django shop with support for multiple suppliers and marketplaces. | [OSL-3.0](https://github.com/shuup/shuup/blob/25f78cfe370109b9885b903e503faac295c7b7f2/LICENSE) | [2015-06-03](https://api.github.com/repos/shuup/shuup) | [2021-08-18](https://github.com/shuup/shuup/commit/25f78cfe370109b9885b903e503faac295c7b7f2) | [0](https://github.com/shuup/shuup/commits/25f78cfe370109b9885b903e503faac295c7b7f2?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Aug 18, 2021 · 0 in 30 days") | **Dead** |

<a id="lang-ruby"></a>

### Ruby

| Project | What it provides | License | Created | Last commit | 90d commits | Status |
| --- | --- | --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/2578987?s=96&amp;v=4" width="18" height="18" alt=""> [**Open Food Network**](https://github.com/openfoodfoundation/openfoodnetwork) | **Marketplace** · Rails · Coordinate local food sales across producers, distributors and food hubs. | [AGPL-3.0](https://github.com/openfoodfoundation/openfoodnetwork/blob/af338c1e560871ce3f19d66a0719cf4bbca671e2/LICENCE.txt) | [2012-10-17](https://api.github.com/repos/openfoodfoundation/openfoodnetwork) | [2026-12-24](https://github.com/openfoodfoundation/openfoodnetwork/commit/af338c1e560871ce3f19d66a0719cf4bbca671e2) | [797](https://github.com/openfoodfoundation/openfoodnetwork/commits/af338c1e560871ce3f19d66a0719cf4bbca671e2?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 24, 2026 · 232 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/11045486?s=96&amp;v=4" width="18" height="18" alt=""> [**Solidus**](https://github.com/solidusio/solidus) | **Framework** · Rails · A Rails engine for teams building custom order and fulfillment workflows. | [BSD-3-Clause](https://github.com/solidusio/solidus/blob/1b847ce6b1a3a27d1402e0518bd91005f2fcb21c/LICENSE) | [2015-02-18](https://api.github.com/repos/solidusio/solidus) | [2026-12-23](https://github.com/solidusio/solidus/commit/1b847ce6b1a3a27d1402e0518bd91005f2fcb21c) | [369](https://github.com/solidusio/solidus/commits/1b847ce6b1a3a27d1402e0518bd91005f2fcb21c?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 23, 2026 · 100 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/56702?s=96&amp;v=4" width="18" height="18" alt=""> [**Spree**](https://github.com/spree/spree) | **Headless** · Rails · REST APIs and a Rails engine for direct sales, B2B stores and marketplaces. | [BSD-3-Clause](https://github.com/spree/spree/blob/c26358a027dffaf7963298a3f6bb332d0bac232f/LICENSE "BSD covers the public core. Enterprise features are licensed separately.") | [2008-03-10](https://api.github.com/repos/spree/spree) | [2026-12-28](https://github.com/spree/spree/commit/c26358a027dffaf7963298a3f6bb332d0bac232f) | [1884](https://github.com/spree/spree/commits/c26358a027dffaf7963298a3f6bb332d0bac232f?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 925 in 30 days") | **Active** |

<a id="lang-rust"></a>

### Rust

| Project | What it provides | License | Created | Last commit | 90d commits | Status |
| --- | --- | --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/352881615?s=96&amp;v=4" width="18" height="18" alt=""> [**Veyndo**](https://github.com/veyndo/veyndo) | **Platform** · Rust / React / PostgreSQL · Combine physical goods, rentals and service bookings in one checkout. Studio and agents use the same commerce operations. | [VSUL 1.0](https://github.com/veyndo/veyndo/blob/66cfeca1cf3613ebe2efb716558dd0826962a1fd/LICENSE "Source available. Review the restrictions on commercial hosting and redistribution.") · **[Source available](#source-available)** | [2026-10-01](https://api.github.com/repos/veyndo/veyndo) | [2026-12-21](https://github.com/veyndo/veyndo/commit/66cfeca1cf3613ebe2efb716558dd0826962a1fd) | [1687](https://github.com/veyndo/veyndo/commits/66cfeca1cf3613ebe2efb716558dd0826962a1fd?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 21, 2026 · 358 in 30 days") | **Active** |

<a id="lang-typescript"></a>

### TypeScript

| Project | What it provides | License | Created | Last commit | 90d commits | Status |
| --- | --- | --- | --- | --- | --- | --- |
| <img src="https://avatars.githubusercontent.com/u/43133047?s=96&amp;v=4" width="18" height="18" alt=""> [**Bagisto Next.js**](https://github.com/bagisto/nextjs-commerce) | **Storefront** · Next.js · A headless storefront for a Bagisto backend. | [MIT](https://github.com/bagisto/nextjs-commerce/blob/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c/license.md) | [2022-02-16](https://api.github.com/repos/bagisto/nextjs-commerce) | [2026-09-14](https://github.com/bagisto/nextjs-commerce/commit/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c) | [0](https://github.com/bagisto/nextjs-commerce/commits/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Sep 14, 2026 · 0 in 30 days") | **Slow** |
| <img src="https://avatars.githubusercontent.com/u/10012838?s=96&amp;v=4" width="18" height="18" alt=""> [**Enterprise Commerce**](https://github.com/Blazity/enterprise-commerce) | **Storefront** · Next.js · A Next.js storefront starter using Shopify and Algolia. | [MIT](https://github.com/Blazity/enterprise-commerce/blob/fda12d6858764d28fd9618b3ec71659d03da3427/LICENSE) | [2023-12-12](https://api.github.com/repos/Blazity/enterprise-commerce) | [2026-05-18](https://github.com/Blazity/enterprise-commerce/commit/fda12d6858764d28fd9618b3ec71659d03da3427) | [0](https://github.com/Blazity/enterprise-commerce/commits/fda12d6858764d28fd9618b3ec71659d03da3427?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit May 18, 2026 · 0 in 30 days") | **Slow** |
| <img src="https://avatars.githubusercontent.com/u/83757778?s=96&amp;v=4" width="18" height="18" alt=""> [**EverShop**](https://github.com/evershopcommerce/evershop) | **Platform** · Node.js · A full store with React, GraphQL and a PostgreSQL database. | [GPL-3.0](https://github.com/evershopcommerce/evershop/blob/935c5b568c7aa281b9aa309bcf7ad6c3fb72d6fb/LICENSE) | [2021-05-06](https://api.github.com/repos/evershopcommerce/evershop) | [2026-12-01](https://github.com/evershopcommerce/evershop/commit/935c5b568c7aa281b9aa309bcf7ad6c3fb72d6fb) | [304](https://github.com/evershopcommerce/evershop/commits/935c5b568c7aa281b9aa309bcf7ad6c3fb72d6fb?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 1, 2026 · 17 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/8085?s=96&amp;v=4" width="18" height="18" alt=""> [**Hydrogen**](https://github.com/Shopify/hydrogen) | **Storefront** · React · Build custom React storefronts against the Shopify Storefront API. | [MIT](https://github.com/Shopify/hydrogen/blob/5e38928d98f42904218d488c010af5b04604a520/LICENSE.md) | [2022-09-19](https://api.github.com/repos/Shopify/hydrogen) | [2026-12-23](https://github.com/Shopify/hydrogen/commit/5e38928d98f42904218d488c010af5b04604a520) | [277](https://github.com/Shopify/hydrogen/commits/5e38928d98f42904218d488c010af5b04604a520?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 23, 2026 · 84 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/62591822?s=96&amp;v=4" width="18" height="18" alt=""> [**Medusa**](https://github.com/medusajs/medusa) | **Headless** · Node.js · Compose a custom backend from modules for products, inventory, pricing and orders. | [MIT](https://github.com/medusajs/medusa/blob/c6bcf8c2fe132e44e9dbe807e69e19f5361fca11/LICENSE "MIT covers core. Enterprise materials have separate terms.") | [2020-01-18](https://api.github.com/repos/medusajs/medusa) | [2026-12-28](https://github.com/medusajs/medusa/commit/c6bcf8c2fe132e44e9dbe807e69e19f5361fca11) | [955](https://github.com/medusajs/medusa/commits/c6bcf8c2fe132e44e9dbe807e69e19f5361fca11?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 398 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/167892246?s=96&amp;v=4" width="18" height="18" alt=""> [**Mercur**](https://github.com/mercurjs/mercur) | **Marketplace** · Medusa · A multi-vendor marketplace engine with vendor and operator panels. | [MIT](https://github.com/mercurjs/mercur/blob/a82ae8f8fc080cd71440c69e36d125372d5adf8e/LICENSE) | [2024-04-23](https://api.github.com/repos/mercurjs/mercur) | [2026-12-28](https://github.com/mercurjs/mercur/commit/a82ae8f8fc080cd71440c69e36d125372d5adf8e) | [263](https://github.com/mercurjs/mercur/commits/a82ae8f8fc080cd71440c69e36d125372d5adf8e?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 106 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/151450701?s=96&amp;v=4" width="18" height="18" alt=""> [**OneEntry Shop**](https://github.com/ONEENTRY-PLATFORM/nextjs-shop-demo) | **Storefront** · Next.js · A reference storefront for the OneEntry cloud backend. | [Apache-2.0](https://github.com/ONEENTRY-PLATFORM/nextjs-shop-demo/blob/d8a71cef77d2e438e3cfdddfe7b8742e9c6bf82a/LICENSE) | [2025-08-05](https://api.github.com/repos/ONEENTRY-PLATFORM/nextjs-shop-demo) | [2026-12-21](https://github.com/ONEENTRY-PLATFORM/nextjs-shop-demo/commit/d8a71cef77d2e438e3cfdddfe7b8742e9c6bf82a) | [3](https://github.com/ONEENTRY-PLATFORM/nextjs-shop-demo/commits/d8a71cef77d2e438e3cfdddfe7b8742e9c6bf82a?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 21, 2026 · 1 in 30 days") | **Slow** |
| <img src="https://avatars.githubusercontent.com/u/188243336?s=96&amp;v=4" width="18" height="18" alt=""> [**ShopNex**](https://github.com/shopnex-ai/shopnex) | **Platform** · Astro storefront · Liquid themes with embedded PGlite for evaluation and PostgreSQL for production. | [MIT](https://github.com/shopnex-ai/shopnex/blob/7bb0214faf4d1d446277514be1936df692ad9152/LICENSE) | [2025-03-14](https://api.github.com/repos/shopnex-ai/shopnex) | [2026-12-24](https://github.com/shopnex-ai/shopnex/commit/7bb0214faf4d1d446277514be1936df692ad9152) | [640](https://github.com/shopnex-ai/shopnex/commits/7bb0214faf4d1d446277514be1936df692ad9152?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 24, 2026 · 71 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/612628?s=96&amp;v=4" width="18" height="18" alt=""> [**Shopware Frontends**](https://github.com/shopware/frontends) | **Storefront** · Vue / Nuxt · Vue composables and reference storefronts for the Shopware Store API. | [MIT](https://github.com/shopware/frontends/blob/d026e9c8aba54db31633c36f9f132ce6a3e1a22e/LICENSE) | [2022-01-03](https://api.github.com/repos/shopware/frontends) | [2026-12-28](https://github.com/shopware/frontends/commit/d026e9c8aba54db31633c36f9f132ce6a3e1a22e) | [120](https://github.com/shopware/frontends/commits/d026e9c8aba54db31633c36f9f132ce6a3e1a22e?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 45 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/56702?s=96&amp;v=4" width="18" height="18" alt=""> [**Spree Storefront**](https://github.com/spree/storefront) | **Storefront** · Next.js · Next.js storefront using the Spree SDK, with WebMCP support in compatible browsers. | [MIT](https://github.com/spree/storefront/blob/ddad570c0accfb91093a0612f3118ce64fa34d18/LICENSE) | [2026-02-01](https://api.github.com/repos/spree/storefront) | [2026-12-28](https://github.com/spree/storefront/commit/ddad570c0accfb91093a0612f3118ce64fa34d18) | [181](https://github.com/spree/storefront/commits/ddad570c0accfb91093a0612f3118ce64fa34d18?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 130 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/149233588?s=96&amp;v=4" width="18" height="18" alt=""> [**SpurtCommerce**](https://github.com/spurtcommerce/spurtcommerce) | **Backend** · Node.js · Node.js and TypeScript backend APIs for B2C and B2B commerce. | [MIT](https://github.com/spurtcommerce/spurtcommerce/blob/4992a7422968d4a14c8c232fd7ccb31ba84ff93f/LICENSE) | [2020-10-05](https://api.github.com/repos/spurtcommerce/spurtcommerce) | [2026-12-24](https://github.com/spurtcommerce/spurtcommerce/commit/4992a7422968d4a14c8c232fd7ccb31ba84ff93f) | [61](https://github.com/spurtcommerce/spurtcommerce/commits/4992a7422968d4a14c8c232fd7ccb31ba84ff93f?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 24, 2026 · 12 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/37238315?s=96&amp;v=4" width="18" height="18" alt=""> [**Storefront UI**](https://github.com/vuestorefront/storefront-ui) | **UI library** · Vue / React · Reusable React and Vue components from the Alokai ecosystem. | [MIT](https://github.com/vuestorefront/storefront-ui/blob/2e293b752be5c18b441aa6817d8ee47598a92b7f/LICENSE) | [2019-01-24](https://api.github.com/repos/vuestorefront/storefront-ui) | [2026-12-17](https://github.com/vuestorefront/storefront-ui/commit/2e293b752be5c18b441aa6817d8ee47598a92b7f) | [6](https://github.com/vuestorefront/storefront-ui/commits/2e293b752be5c18b441aa6817d8ee47598a92b7f?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 17, 2026 · 3 in 30 days") | **Slow** |
| <img src="https://avatars.githubusercontent.com/u/1191896?s=96&amp;u=5818ff20ca54880a5b8e8fe6b3070f38ff542026&amp;v=4" width="18" height="18" alt=""> [**Svelte Commerce**](https://github.com/itswadesh/svelte-commerce) | **Storefront** · SvelteKit · Swap commerce backends through connectors while keeping a SvelteKit storefront. | [MIT](https://github.com/itswadesh/svelte-commerce/blob/0769ed0cac560ca5f00318466ef5838a4e86ecc6/LICENSE) | [2019-10-08](https://api.github.com/repos/itswadesh/svelte-commerce) | [2026-12-22](https://github.com/itswadesh/svelte-commerce/commit/0769ed0cac560ca5f00318466ef5838a4e86ecc6) | [12](https://github.com/itswadesh/svelte-commerce/commits/0769ed0cac560ca5f00318466ef5838a4e86ecc6?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 22, 2026 · 6 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/35991941?s=96&amp;v=4" width="18" height="18" alt=""> [**Unchained**](https://github.com/unchainedshop/unchained) | **Headless** · Node.js · Assemble a GraphQL commerce backend with server-side plugins. | [EUPL-1.2](https://github.com/unchainedshop/unchained/blob/58dab3323396b37c80a5db2d170e290b9c9febd8/license) | [2018-12-07](https://api.github.com/repos/unchainedshop/unchained) | [2026-12-28](https://github.com/unchainedshop/unchained/commit/58dab3323396b37c80a5db2d170e290b9c9febd8) | [793](https://github.com/unchainedshop/unchained/commits/58dab3323396b37c80a5db2d170e290b9c9febd8?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 28, 2026 · 232 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/39629390?s=96&amp;v=4" width="18" height="18" alt=""> [**Vendure**](https://github.com/vendurehq/vendure) | **Headless** · NestJS · Extend the Shop and Admin GraphQL APIs with typed plugins. | [GPL-3.0](https://github.com/vendurehq/vendure/blob/1d61dbc3ae1fcb9a399fbbd4a10e44007397b2ea/LICENSE.md "GPLv3 covers Community Edition. A commercial option is also offered.") | [2018-06-11](https://api.github.com/repos/vendurehq/vendure) | [2026-12-27](https://github.com/vendurehq/vendure/commit/1d61dbc3ae1fcb9a399fbbd4a10e44007397b2ea) | [716](https://github.com/vendurehq/vendure/commits/1d61dbc3ae1fcb9a399fbbd4a10e44007397b2ea?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 27, 2026 · 127 in 30 days") | **Active** |
| <img src="https://avatars.githubusercontent.com/u/159799280?s=96&amp;v=4" width="18" height="18" alt=""> [**Your Next Store**](https://github.com/yournextstore/yournextstore) | **Storefront** · Next.js · A Next.js store template that uses Stripe for payments. | [MIT](https://github.com/yournextstore/yournextstore/blob/830dbbdce31ff6807a5fe0d90d4b0e0e40938b04/LICENSE.md) | [2024-08-05](https://api.github.com/repos/yournextstore/yournextstore) | [2026-12-26](https://github.com/yournextstore/yournextstore/commit/830dbbdce31ff6807a5fe0d90d4b0e0e40938b04) | [331](https://github.com/yournextstore/yournextstore/commits/830dbbdce31ff6807a5fe0d90d4b0e0e40938b04?since=2026-09-29T16:45:32.960Z&until=2026-12-28T16:45:32.960Z "Last commit Dec 26, 2026 · 101 in 30 days") | **Active** |

<a id="source-available"></a>

### Source-available licenses

[Veyndo](#lang-rust) is listed under Rust. Its [license guide](https://github.com/veyndo/veyndo/blob/main/docs/licensing.md) allows running your own store. Offering a hosted commerce platform to other merchants requires a separate license. The [project status](https://github.com/veyndo/veyndo/blob/main/docs/status.md) lists outstanding release checks. The scorecards describe the public code.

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
