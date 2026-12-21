# B2B purchasing

[All chapters](../README.md#comparison) · [Commercial platforms](commercial.md)

Review 2026-12-21 · GitHub Dec 21, 2026 UTC · 75 of 180 fields have links.

**—** means evidence is missing or the question does not apply. It never means no. **File** links to relevant source or implementation material. **Docs** links to vendor documentation. Neither guarantees inclusion in a particular plan. **Core**, **Add-on**, **Paid** and **Lab** follow the [scorecard definitions](../README.md#method). † marks a preview and ‡ a limitation.

Have a branch buyer request a quote and submit a purchase order above their spending limit. Test the approver’s permissions.

Check the license for each feature. In particular, Adobe Commerce B2B requires a separate entitlement from Magento Open Source.

| Criterion | Bagisto | Magento | Medusa | OroCommerce |
| --- | --- | --- | --- | --- |
| Company accounts | [Add-on](https://docs.bagisto.com/b2b-ecommerce-platform/introduction.html "Bagisto B2B Suite adds company accounts and team access.") | [Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction "Company accounts require Adobe Commerce B2B, a separate commercial edition.") | [Lab](https://docs.medusajs.com/resources/recipes/b2b "The B2B recipe describes building company structures with modules and custom data.") | [Core](https://github.com/oroinc/customer-portal/tree/HEAD/src/Oro/Bundle/CustomerBundle "The public customer portal models customers and their individual users.") |
| Negotiated quotes | [Add-on](https://docs.bagisto.com/b2b-ecommerce-platform/request-for-quote "The B2B Suite adds a request for quote workflow.") | [Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction "Negotiable quotes belong to Adobe Commerce B2B.") | [Lab](https://docs.medusajs.com/resources/examples/guides/quote-management "An implementation guide supplies custom models and workflows.") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/RFPBundle "The public bundle implements requests for proposals alongside the quote model.") |
| Order approvals | — | [Paid](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction "Company purchase orders and approvals require Adobe Commerce B2B.") | — | — |
| Buyer-specific pricing | [Core · groups‡](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Models/ProductCustomerGroupPrice.php "Product prices can target a customer group.") | [Core · groups‡](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Catalog/Model/Product/Attribute/Backend/Tierprice.php "Tier pricing includes customer group scope.") | [Core · groups‡](https://docs.medusajs.com/resources/recipes/b2b "Price lists can target a customer group.") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle "The pricing bundle provides price lists and customer pricing.") |
| Company hierarchy | — | — | — | [Customers](https://doc.oroinc.com/user/concept-guides/customers-sales/customers/) |
| Buyer roles | — | — | [B2B starter](https://medusajs.com/blog/b2b-starter-update-mar25) | [Docs](https://doc.oroinc.com/user/concept-guides/customers-sales/customers/) |
| Purchase orders | — | — | — | — |
| Spend limits | — | — | — | — |
| Payment terms | [File](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Sales/src/Traits/PaymentTerm.php) | — | — | [File](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PaymentTermBundle/Entity/PaymentTerm.php) |
| Credit limits | — | — | — | — |
| Customer groups | [File](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Customer/src/Models/CustomerGroup.php) | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/CustomerGraphQl/Model/Resolver/CustomerGroup.php) | [File](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/customer/src/models/customer-group.ts) | [File](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/TaxBundle/Resources/doc/api/customer_group.md) |
| Restricted catalogs | — | — | — | [File](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/VisibilityBundle/Entity/Visibility/CustomerProductVisibility.php) |
| Reorder | — | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Sales/Model/Reorder/Reorder.php) | — | — |
| Shopping lists | — | — | — | [File](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ShoppingListBundle/Entity/ShoppingList.php) |
| Quick order by SKU | — | — | — | [File](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Controller/Frontend/QuickAddController.php) |

| Criterion | PrestaShop | Saleor | Shopware | Spree |
| --- | --- | --- | --- | --- |
| Company accounts | — | — | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/ "Employee Management supports company roles and subaccounts. Requires Shopware Commercial on Evolve or higher.") | [Core](https://spreecommerce.org/docs/developer/core-concepts/companies "Spree core models companies, contacts and locations.") |
| Negotiated quotes | [Add-on](https://prestashop.com/blog/resources/b2b-guide-prestashop/ "PrestaShop describes third-party modules for quote requests.") | — | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/ "Merchants can prepare quotes for buyers to review. Requires Shopware Commercial on Evolve or higher.") | — |
| Order approvals | — | — | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/ "Purchasing permissions and approval workflows are configurable. Requires Shopware Commercial on Evolve or higher.") | [Paid](https://github.com/spree/spree "The Enterprise edition adds role-based approval chains.") |
| Buyer-specific pricing | [Core](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/SpecificPrice.php "Specific prices can target customers or customer groups.") | — | [Core · groups‡](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductPrice "Core rules support customer groups. The separate customer-specific pricing feature is in Beyond.") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/pricing.mdx "Price lists include group and quantity rules.") |
| Company hierarchy | — | — | [Units · paid](https://docs.shopware.com/en/shopware-6/commercial/b2b-components/) | — |
| Buyer roles | — | — | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-evolve/b2b-components/) | [Paid](https://spreecommerce.org/cpt_faq/how-do-buyer-organizations-and-approval-workflows-work-in-b2b-ecommerce/) |
| Purchase orders | — | — | — | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/app/models/spree/purchase_order.rb) |
| Spend limits | — | — | [Budgets · paid](https://docs.shopware.com/en/shopware-6/commercial/b2b-components/) | [Paid](https://spreecommerce.org/cpt_faq/how-do-buyer-organizations-and-approval-workflows-work-in-b2b-ecommerce/) |
| Payment terms | — | — | — | — |
| Credit limits | — | — | — | — |
| Customer groups | [File](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/src/PrestaShopBundle/Controller/Admin/Configure/ShopParameters/CustomerGroupsController.php) | — | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Checkout/Customer/Aggregate/CustomerGroup/CustomerGroupDefinition.php) | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/app/models/spree/customer_group.rb) |
| Restricted catalogs | — | — | — | — |
| Reorder | — | — | — | [Paid](https://spreecommerce.org/cpt_faq/how-do-buyer-organizations-work-in-b2b-wholesale-ecommerce/) |
| Shopping lists | — | — | [Listing](https://store.shopware.com/en/gbmed44486717964m/shopping-lists-memos-for-your-customers.html) | — |
| Quick order by SKU | — | — | [Paid](https://docs.shopware.com/en/shopware-6/commercial/b2b-components/) | [Paid](https://spreecommerce.org/cpt_faq/how-do-buyer-organizations-work-in-b2b-wholesale-ecommerce/) |

| Criterion | Sylius | Vendure | Veyndo | WooCommerce |
| --- | --- | --- | --- | --- |
| Company accounts | [Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/ "Sylius B2B Suite adds organizations and delegated administration.") | [Paid](https://docs.vendure.io/capabilities/company-accounts "Company accounts and scoped memberships are offered in Vendure’s paid plans.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/b2b-commerce.md "Purchasing units group company users with separate permissions.") | [Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/ "Extend B2B adds company profiles, users and roles.") |
| Negotiated quotes | [Paid](https://sylius.com/blog/news/requests-for-quotation-rfq/ "RFQ is a module of Sylius Plus.") | [Paid](https://docs.vendure.io/current/guides/capabilities/quote-requests "The commercial B2B offering supports quote requests.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/b2b-commerce.md "A merchant can offer time-limited prices on a company cart.") | [Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/ "Extend B2B adds a request and negotiation workflow.") |
| Order approvals | [Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/ "B2B Suite 4.0 adds order approval rules.") | [Paid](https://docs.vendure.io/capabilities/order-approvals "Paid B2B plans support approval rules for company orders.") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/b2b-commerce.md "A different authorized employee reviews the cart when a threshold is reached.") | — |
| Buyer-specific pricing | [Paid](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/ "B2B Suite offers price lists per organization.") | [Paid](https://docs.vendure.io/capabilities/contract-pricing "Contract pricing is listed under the paid B2B offering.") | [Core · groups‡](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/features.md "Customer groups can have different price tiers.") | [Add-on](https://woocommerce.com/products/b2b-ecommerce-for-woocommerce/ "The extension adds personalized price lists.") |
| Company hierarchy | — | — | — | — |
| Buyer roles | [B2B Suite](https://sylius.com/blog/exploring-the-new-features-of-sylius-b2b-suite/) | [Paid](https://docs.vendure.io/capabilities/company-accounts) | — | — |
| Purchase orders | — | — | — | [Listing](https://woocommerce.com/products/woocommerce-gateway-purchase-order/) |
| Spend limits | — | [Approval threshold](https://docs.vendure.io/capabilities/company-accounts) | — | — |
| Payment terms | — | — | — | — |
| Credit limits | — | — | — | [Add-on](https://woocommerce.com/products/quarkcode-b2b-commerce-suite/) |
| Customer groups | [File](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Component/Customer/Model/CustomerGroup.php) | [File](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/docs/docs/reference/typescript-api/entities/customer-group.mdx) | [File](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/src/commerce/customer_groups.rs) | — |
| Restricted catalogs | — | — | — | — |
| Reorder | [Listing](https://addons.sylius.com/en_US/products/akawakaweb-customer-reorder-plugin) | — | — | — |
| Shopping lists | — | — | — | — |
| Quick order by SKU | — | [Paid](https://docs.vendure.io/current/guides/capabilities/b2b-storefront) | [File](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/b2b/src/service/quick_order.rs) | [Listing](https://woocommerce.com/products/quick-order-for-woocommerce/) |

[Suggest a correction](../CONTRIBUTING.md)
