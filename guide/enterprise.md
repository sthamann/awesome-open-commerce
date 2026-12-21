# Enterprise readiness

[All chapters](../README.md#comparison) · [Commercial platforms](commercial.md)

Review 2026-12-21 · GitHub Dec 21, 2026 UTC · 73 of 180 fields have links.

**—** means evidence is missing or the question does not apply. It never means no. **File** links to relevant source or implementation material. **Docs** links to vendor documentation. Neither guarantees inclusion in a particular plan. **Core**, **Add-on**, **Paid** and **Lab** follow the [scorecard definitions](../README.md#method). † marks a preview and ‡ a limitation.

Request the edition, contract and operating procedures for a recovery exercise, an access review and a high-volume import.

| Criterion | Bagisto | Magento | Medusa | OroCommerce |
| --- | --- | --- | --- | --- |
| Self-hosting instructions | — | — | [Docs](https://docs.medusajs.com/learn/installation/docker) | — |
| Managed cloud | — | — | [Docs](https://medusajs.com/pricing) | — |
| PaaS | — | — | — | — |
| Published SLA | — | — | [Enterprise](https://medusajs.com/enterprise) | — |
| Security reporting | [File](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/SECURITY.md) | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/SECURITY.md) | [File](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/SECURITY.md) | [File](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/security.md) |
| Long-term support | — | — | — | — |
| Single sign-on | [Listing](https://bagisto.com/en/extensions/laravel-ecommerce-azure-sso-single-sign-on/) | — | [Enterprise](https://medusajs.com/enterprise) | — |
| Roles and permissions | [File](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Core/src/Acl.php) | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Authorization/Model/Role.php) | [Enterprise](https://medusajs.com/enterprise) | [File](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/OrderBundle/Resources/config/oro/permissions.yml) |
| Audit log | — | — | [File](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/audit/src/models/audit-log.ts) | — |
| Data export | — | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/ImportExport/Model/Export.php) | [File](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/core/types/src/workflow/product/export-products.ts) | [File](https://github.com/oroinc/orocommerce/blob/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/ProductBundle/Controller/Frontend/ExportController.php) |
| Bulk import | [File](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Listeners/Import.php) | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/ImportExport/Model/Import.php) | [File](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/core/types/src/workflow/product/import-products.ts) | — |
| Rate limiting | — | — | [File](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/search/src/utils/rate-limit.ts) | — |
| Health checks | — | — | — | — |
| Database migrations | — | — | [Docs](https://docs.medusajs.com/learn/fundamentals/data-models/write-migration) | — |
| Search reindexing | [File](https://github.com/bagisto/bagisto/blob/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Product/src/Console/Commands/Indexer.php) | [File](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Indexer/Model/Indexer.php) | — | — |

| Criterion | PrestaShop | Saleor | Shopware | Spree |
| --- | --- | --- | --- | --- |
| Self-hosting instructions | — | — | [Install](https://docs.shopware.com/en/shopware-6/getting-started/installing-shopware-6/) | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/cli/installation.mdx) |
| Managed cloud | — | [Docs](https://docs.saleor.io/cloud/overview) | [PaaS](https://www.shopware.com/en/products/hosting/shopware-paas/) | — |
| PaaS | — | — | [PaaS](https://www.shopware.com/en/products/hosting/shopware-paas/) | — |
| Published SLA | — | [Cloud](https://saleor.io/legal/sla) | — | — |
| Security reporting | [File](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/.github/SECURITY.md) | [File](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/SECURITY.md) | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/SECURITY.md) | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/.github/SECURITY.md) |
| Long-term support | — | — | — | — |
| Single sign-on | — | [Docs](https://docs.saleor.io/developer/app-store/plugins/oidc) | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/Sso/SsoService.php) | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/docs/developer/providers/sso.mdx) |
| Roles and permissions | [File](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/src/Core/Security/Permission.php) | [Docs](https://docs.saleor.io/developer/permissions) | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Service/Api/PermissionController.php) | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/app/models/spree/role.rb) |
| Audit log | — | — | [Listing](https://store.shopware.com/en/saffe30545088859m/audit-logs-restore-for-shopware-6.html) | — |
| Data export | — | [File](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/csv/utils/export.py) | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/DependencyInjection/product_export.php) | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/app/models/spree/export.rb) |
| Bulk import | [File](https://github.com/PrestaShop/PrestaShop/blob/3650393c0613654d26c93c45946b8a7ed4bf35c7/src/Core/Import/Importer.php) | [Docs](https://docs.saleor.io/developer/bulks/bulk-products) | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/ImportExport/Service/ImportExportService.php) | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/app/models/spree/import.rb) |
| Rate limiting | — | — | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/RateLimiter/RateLimiter.php) | — |
| Health checks | — | [File](https://github.com/saleor/saleor/blob/32422bc0e03eb6f099eaa327feba817a6a549190/saleor/asgi/health_check.py) | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/DependencyInjection/health.php) | — |
| Database migrations | — | [Docs](https://docs.saleor.io/developer/community/zero-downtime-migrations) | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Framework/Migration/MigrationStep.php) | [File](https://github.com/spree/spree/blob/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/core/lib/spree/migrations.rb) |
| Search reindexing | — | — | [File](https://github.com/shopware/shopware/blob/10e8c28a944808f8b20dba316cef349ebf940b29/src/Core/Content/Product/DataAbstractionLayer/ProductIndexer.php) | — |

| Criterion | Sylius | Vendure | Veyndo | WooCommerce |
| --- | --- | --- | --- | --- |
| Self-hosting instructions | — | [Docs](https://docs.vendure.io/current/framework/getting-started/installation.md) | — | — |
| Managed cloud | — | [Docs](https://vendure.io/cloud) | — | — |
| PaaS | — | — | — | — |
| Published SLA | — | — | — | — |
| Security reporting | [File](https://github.com/Sylius/Sylius/blob/78d961deb6053046e9859a35ff8a84595a3ae169/SECURITY.md) | [File](https://github.com/vendurehq/vendure/blob/24ae6389744fa492dcf92155717f3076898508f9/SECURITY.md) | [File](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/docs/security.md) | [File](https://github.com/woocommerce/woocommerce/blob/c0b0f5612b14d1a2234e6494c69759e9250c46ef/SECURITY.md) |
| Long-term support | [1.14 policy](https://sylius.com/blog/sylius-2-is-live/) | — | — | — |
| Single sign-on | — | — | — | — |
| Roles and permissions | — | [Docs](https://docs.vendure.io/current/framework/core-concepts/permissions.md) | [File](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/src/auth/permissions.rs) | — |
| Audit log | [Listing](https://addons.sylius.com/en_US/products/audit-log) | — | [File](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/apps/src/store/action_log.rs) | — |
| Data export | — | — | — | — |
| Bulk import | — | [Docs](https://docs.vendure.io/current/framework/developer-guide/importing-data.md) | — | [File](https://github.com/woocommerce/woocommerce/blob/c0b0f5612b14d1a2234e6494c69759e9250c46ef/plugins/woocommerce/includes/import/class-wc-product-csv-importer.php) |
| Rate limiting | — | — | [File](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/components/core/src/rate_limit.rs) | [File](https://github.com/woocommerce/woocommerce/blob/c0b0f5612b14d1a2234e6494c69759e9250c46ef/docs/apis/store-api/rate-limiting.md) |
| Health checks | — | — | — | — |
| Database migrations | — | [Docs](https://docs.vendure.io/current/framework/developer-guide/migrations.md) | [File](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/src/migrations.rs) | — |
| Search reindexing | — | — | — | — |

[Suggest a correction](../CONTRIBUTING.md)
