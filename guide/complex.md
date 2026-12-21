# Complex commerce

[All chapters](../README.md#comparison) · [Commercial platforms](commercial.md)

Review 2026-12-21 · GitHub Dec 21, 2026 UTC · 75 of 216 fields have links.

**—** means evidence is missing or the question does not apply. It never means no. **File** links to relevant source or implementation material. **Docs** links to vendor documentation. Neither guarantees inclusion in a particular plan. **Core**, **Add-on**, **Paid** and **Lab** follow the [scorecard definitions](../README.md#method). † marks a preview and ‡ a limitation.

![Complex commerce](../assets/complex.svg)

Try a distributor with two brands, three markets and shared inventory. Check how a contract price, split shipment and return propagate to the ERP.

A manufacturer field documents brand data. Running independent branded storefronts also requires separate catalogs, pricing and access controls.

| Criterion | Bagisto | Magento | Medusa | OroCommerce |
| --- | --- | --- | --- | --- |
| Multiple channels | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Core/src/Models/Channel.php "Channel model") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Store "Websites, stores and store views") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/sales-channel "Sales channel module") | [Paid](https://doc.oroinc.com/user/back-office/system/websites/manage/ "Multi-website management requires Enterprise.") |
| Multiple stock locations | [Core](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Inventory/src/Models/InventorySource.php "Inventory sources") | [Core](https://github.com/magento/inventory "Magento Inventory Management supports sources and stocks as separate modules.") | [Core](https://github.com/medusajs/medusa/tree/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/stock-location "Stock locations") | [Paid](https://doc.oroinc.com/user/back-office/products/products/manage/manage-inventory/ "The multi-warehouse feature requires Enterprise.") |
| Multi-store configuration | — | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Theme/Model/Indexer/Design/Config/Plugin/StoreGroup.php) | — | — |
| Brand management | — | — | — | [File](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Entity/Brand.php) |
| Multiple legal entities | — | — | — | — |
| Hybrid B2B and B2C | — | — | — | — |
| Price lists | — | — | [File](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/pricing/src/models/price-list.ts) | [File](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PricingBundle/Entity/PriceList.php) |
| Quantity pricing | — | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Catalog/Model/Product/TierPrice.php) | — | — |
| Business rules | — | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/SalesRule/Model/Rule.php) | — | [File](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/RuleBundle/Entity/Rule.php) |
| Workflow orchestration | — | — | [Docs](https://docs.medusajs.com/learn/fundamentals/workflows) | — |
| Product bundles | [File](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Helpers/BundleOption.php) | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Bundle/Model/BundleOption.php) | — | — |
| Configurable products | [File](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Type/Configurable.php) | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Swatches/Model/Plugin/Configurable.php) | — | — |
| Inventory reservations | — | — | [File](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/inventory/src/models/reservation-item.ts) | — |
| Split shipments | — | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/GiftMessage/Model/Type/Plugin/Multishipping.php) | — | — |
| Subscriptions | — | — | — | — |
| Digital delivery | [File](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Type/Downloadable.php) | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Downloadable/Model/Product/CopyConstructor/Downloadable.php) | — | — |
| Point of sale | [Listing](https://bagisto.com/en/extensions/laravel-point-of-sale/) | — | — | — |
| Multi-vendor marketplace | [Add-on](https://bagisto.com/en/extensions/laravel-multi-vendor-marketplace/) | — | — | — |

| Criterion | PrestaShop | Saleor | Shopware | Spree |
| --- | --- | --- | --- | --- |
| Multiple channels | [Core](https://github.com/PrestaShop/PrestaShop/tree/3650393c0613654d26c93c45946b8a7ed4bf35c7/src/Core/Multistore "Multistore management") | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/channel "Channel configuration") | [Core](https://github.com/shopware/shopware/tree/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/System/SalesChannel "Sales channels") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/channels.mdx "Sales channels") |
| Multiple stock locations | [Add-on](https://addons.prestashop.com/en/stock-inventory-management/99630-multi-warehouse-stock-management-stock-per-location.html "A marketplace module tracks stock per warehouse and location.") | [Core](https://github.com/saleor/saleor/tree/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/warehouse "Warehouses") | [Paid](https://docs.shopware.com/en/shopware-6/features/shopware-beyond/multi-inventory/ "Multi-inventory is documented for Beyond.") | [Core](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/inventory.mdx "Stock locations") |
| Multi-store configuration | [File](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/src/PrestaShopBundle/Entity/ShopGroup.php) | — | — | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/core-concepts/stores.mdx) |
| Brand management | [File](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Manufacturer.php) | — | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductManufacturer/ProductManufacturerDefinition.php) | — |
| Multiple legal entities | — | — | — | — |
| Hybrid B2B and B2C | — | — | [Combined store](https://www.shopware.com/en/news/best-b2b-ecommerce-platform/) | — |
| Price lists | — | — | — | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/app/models/spree/price_list.rb) |
| Quantity pricing | — | — | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductPrice/ProductPriceDefinition.php) | — |
| Business rules | — | — | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/Rule/Rule.php) | — |
| Workflow orchestration | — | — | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Flow/Dispatching/FlowDispatcher.php) | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/lib/spree/workflow.rb) |
| Product bundles | [File](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/classes/Pack.php) | — | — | — |
| Configurable products | — | — | — | — |
| Inventory reservations | — | [Docs](https://docs.saleor.io/developer/stock/stock-reservation) | — | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/app/models/spree/stock_reservation.rb) |
| Split shipments | [File](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/src/Core/Domain/Shipment/Command/SplitShipment.php) | — | — | — |
| Subscriptions | — | — | [Paid](https://docs.shopware.com/en/shopware-6/commercial/subscriptions/) | — |
| Digital delivery | [File](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/src/PrestaShopBundle/Entity/ProductDownload.php) | [Recipe](https://docs.saleor.io/recipes/digital-products) | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/Aggregate/ProductDownload/ProductDownloadDefinition.php) | — |
| Point of sale | — | — | — | — |
| Multi-vendor marketplace | — | [Recipe](https://docs.saleor.io/recipes/marketplace) | — | — |

| Criterion | Sylius | Vendure | Veyndo | WooCommerce |
| --- | --- | --- | --- | --- |
| Multiple channels | [Core](https://github.com/Sylius/Sylius/tree/78d961deb6053046e9859a35ff8a84595a3ae169/src/Sylius/Bundle/ChannelBundle "Channel bundle") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/channel "Channel entity") | [Core](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/channel-management.md "Multiple sales channels can use different storefront and catalog settings in one tenant.") | [Add-on](https://woocommerce.com/document/multi-store-manager/ "Multi Store Manager creates location-based stores with separate products, prices, stock and orders on one site.") |
| Multiple stock locations | [Paid](https://sylius.com/plus/ "Multi-source inventory is part of Sylius Plus.") | [Core](https://github.com/vendurehq/vendure/tree/24ae6389744fa492dcf92155717f3076898508f9/packages/core/src/entity/stock-location "Stock locations") | — | [Add-on](https://woocommerce.com/products/multi-location-inventory-management/ "Extendons provides location-specific inventory.") |
| Multi-store configuration | [Listing](https://addons.sylius.com/en_US/products/multi-store) | — | — | [Listing](https://woocommerce.com/products/multi-store-manager/) |
| Brand management | [Listing](https://addons.sylius.com/en_US/products/loevgaard-sylius-brand-plugin) | — | — | [Listing](https://woocommerce.com/products/bulk-brand-manager/) |
| Multiple legal entities | — | — | — | — |
| Hybrid B2B and B2C | — | — | — | — |
| Price lists | — | — | — | — |
| Quantity pricing | — | — | — | — |
| Business rules | — | — | — | — |
| Workflow orchestration | [File](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/config/packages/workflow.yaml) | — | [File](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/studio/src/http/workflow.rs) | — |
| Product bundles | [Listing](https://addons.sylius.com/en_US/products/product-bundle-plugin) | — | — | [Listing](https://woocommerce.com/products/product-bundles/) |
| Configurable products | — | — | — | — |
| Inventory reservations | — | — | — | [File](https://github.com/woocommerce/woocommerce/blob/c0b0f5612b14d1a2234e6494c69759e9250c46ef/plugins/woocommerce/client/blocks/docs/internal-developers/blocks/stock-reservation.md) |
| Split shipments | — | — | — | — |
| Subscriptions | [Listing](https://addons.sylius.com/en_US/products/tavy315-sylius-product-subscriptions-plugin) | — | — | [Listing](https://woocommerce.com/products/woocommerce-subscriptions/) |
| Digital delivery | — | [Recipe](https://docs.vendure.io/current/framework/how-to/digital-products.md) | — | — |
| Point of sale | — | — | — | [File](https://github.com/woocommerce/woocommerce/blob/c0b0f5612b14d1a2234e6494c69759e9250c46ef/plugins/woocommerce/src/Internal/ProductFeed/Integrations/POSCatalog/POSIntegration.php) |
| Multi-vendor marketplace | — | [Recipe](https://docs.vendure.io/current/framework/how-to/multi-vendor-marketplaces.md) | — | [Listing](https://woocommerce.com/products/multi-vendor-marketplace/) |

[Suggest a correction](../CONTRIBUTING.md)
