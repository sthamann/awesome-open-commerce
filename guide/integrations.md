# Integrations

[All chapters](../README.md#comparison) · [Commercial platforms](commercial.md)

Review 2026-12-21 · GitHub Dec 21, 2026 UTC · 106 of 360 fields have links.

**—** means evidence is missing or the question does not apply. It never means no. **File** links to relevant source or implementation material. **Docs** links to vendor documentation. Neither guarantees inclusion in a particular plan. **Core**, **Add-on**, **Paid** and **Lab** follow the [scorecard definitions](../README.md#method). † marks a preview and ‡ a limitation.

Confirm version, publisher, fees and data direction. For an ERP, demonstrate retrying a failed order without creating a duplicate.

**Listing** identifies a catalog entry. **Shared** marks Adobe’s joint marketplace, where edition compatibility needs checking. **Partner** identifies a business relationship only. **Recipe** is a guide to building a solution. Check the linked publisher, supported version, read and write operations, credentials and fees. A product feed alone cannot demonstrate order sync.

| Criterion | Bagisto | Magento | Medusa | OroCommerce |
| --- | --- | --- | --- | --- |
| Stripe | [Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Stripe "A Stripe package is in the public source tree.") | [Add-on](https://marketplace.stripe.com/apps/payments-for-magento-2 "Stripe module for Magento 2.") | [Core](https://github.com/medusajs/medusa/blob/b4d5476c9c33a53bf14559c0d555205eef9dbf29/packages/modules/providers/payment-stripe/README.md "The provider is a dependency of @medusajs/medusa. Register it and configure Stripe credentials.") | [Add-on](https://extensions.oroinc.com/orocommerce/extension/stripe-for-orocommerce/ "Stripe payment extension.") |
| PayPal | [Core](https://github.com/bagisto/bagisto/tree/e261fb10a69632fa3542d5acbb5b30897e4b6cdb/packages/Webkul/Paypal "PayPal package.") | [Core](https://github.com/magento/magento2/tree/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Paypal "PayPal module in Magento Open Source.") | [Add-on](https://github.com/amaster507/medusa-payment-paypal "Independent PayPal gateway for Medusa v2.") | [Core](https://github.com/oroinc/orocommerce/tree/d2bd80628244d6f98592435b4f2eede1bd6024a6/src/Oro/Bundle/PayPalBundle "PayPal bundle.") |
| SAP | — | — | — | — |
| Microsoft Dynamics | — | — | — | — |
| Odoo | — | — | [Listing](https://medusajs.com/integrations/@vicacha-devsmedusa-plugin-odoo) | — |
| NetSuite | — | — | — | — |
| Xentral | — | — | — | — |
| weclapp | — | — | — | — |
| Akeneo | — | — | — | — |
| Pimcore | — | — | — | — |
| Contentserv | — | — | — | — |
| inriver | — | — | — | — |
| Salsify | — | — | — | — |
| Adyen | — | — | [Listing](https://medusajs.com/integrations/@medusajspayment-adyen) | — |
| Mollie | [Listing](https://bagisto.com/en/extensions/laravel-ecommerce-mollie-payment-gateway/) | — | — | — |
| Klarna | — | — | [Cloud](https://docs.medusajs.com/cloud/payments/storefront) | — |
| Apple Pay | — | — | [Cloud](https://docs.medusajs.com/cloud/payments/storefront) | — |
| Klaviyo | — | — | [Listing](https://medusajs.com/integrations/@oak-digitalmedusa-plugin-klaviyo) | — |
| HubSpot | — | — | — | — |
| Mailchimp | — | — | — | — |
| Salesforce | — | — | — | — |
| Google Shopping | [Listing](https://bagisto.com/en/extensions/laravel-ecommerce-google-shopping-feed/) | — | [Listing](https://medusajs.com/integrations/@weareseeedmedusa-google-merchant-center-plugin) | — |
| DHL | [Listing](https://bagisto.com/en/extensions/laravel-ecommerce-dhl-shipping/) | [Core](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Dhl/Model/Carrier.php) | — | — |
| UPS | [Listing](https://bagisto.com/en/extensions/laravel-saas-ups-shipping/) | [Core](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Ups/Model/Carrier.php) | — | — |
| FedEx | [Listing](https://bagisto.com/en/extensions/laravel-ecommerce-fedex-shipping/) | [Core](https://github.com/magento/magento2/blob/8a698c4f04050078bc73ee03877dc550e8522191/app/code/Magento/Fedex/Model/Carrier.php) | [Listing](https://medusajs.com/integrations/@blegautmedusa-v2-fedex-fulfillment) | — |
| DPD | — | — | [Listing](https://medusajs.com/integrations/@koda-plusmedusa-plugin-dpd) | — |
| Sendcloud | [Listing](https://bagisto.com/en/extensions/laravel-ecommerce-sendcloud-shipping/) | — | [Listing](https://medusajs.com/integrations/@saphes-sendcloud-plugin) | — |
| Amazon | — | — | — | — |
| eBay | [Listing](https://bagisto.com/en/extensions/laravel-ecommerce-ebay-connector/) | — | — | — |
| TikTok | — | — | — | — |

| Criterion | PrestaShop | Saleor | Shopware | Spree |
| --- | --- | --- | --- | --- |
| Stripe | [Add-on](https://addons.prestashop.com/en/payment-card-wallet/17856-stripe-payment-pro-sca-ready.html "Stripe Payments Pro module.") | [Add-on](https://apps.saleor.io/apps/stripe "Saleor Commerce publishes a separate Stripe app. The older built-in Stripe plugin is deprecated.") | [Add-on](https://store.shopware.com/de/strip58358613686f/stripe-payments-fuer-shopware-6-plugin.html "Stripe Payments for Shopware 6.") | [Core](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers/stripe "New projects include the Stripe provider. Older projects can add the gem.") |
| PayPal | [Add-on](https://github.com/PrestaShopCorp/ps_checkout/blob/6ad96d476be9043e664bb460fdb4afe4d58c946c/README.md "PrestaShop Checkout is the official module developed in partnership with PayPal.") | — | [Add-on](https://github.com/shopware/SwagPayPal "Shopware PayPal extension.") | [Add-on](https://github.com/spree/spree/tree/70e4b092b375ef1dbec966653c46d5085e3c8a35/spree/providers/paypal "Install the spree_paypal_checkout gem from the public Spree repository.") |
| SAP | — | — | [B1 · through 6.7.17.0](https://store.shopware.com/en/fireb49163636770m/sap-business-one-integration-for-shopware-6.html) | — |
| Microsoft Dynamics | — | — | [Business Central](https://store.shopware.com/en/ecomw47310327986m/dynamics-365-business-central-integration.html) | — |
| Odoo | — | — | [Listing](https://store.shopware.com/en/inter35668611412m/shopware-odoo-connector.html) | — |
| NetSuite | — | — | [Vendor listing](https://store.shopware.com/en/swag524881637528f/oracle-netsuite-integration-for-shopware.html) | — |
| Xentral | — | — | [Connector](https://help.xentral.com/hc/en-us/articles/14528018649244-Shopware6-Connector-%C3%9Cberblick) | — |
| weclapp | — | — | [Listing](https://store.shopware.com/en/wecla27500632504f/weclapp-merchandise-management-free-shopware-interface.html) | — |
| Akeneo | — | — | [Listing](https://store.shopware.com/en/eikon26546946689f/akeneo-shopware-6-connector-by-eikona-media.html) | — |
| Pimcore | — | — | [Listing](https://store.shopware.com/en/swag557797648178f/pimcore-integration-for-shopware-6.html) | — |
| Contentserv | — | — | [Vendor listing](https://store.shopware.com/en/swag891958581824f/contentserv-integration-for-shopware.html) | — |
| inriver | — | — | [Vendor listing](https://store.shopware.com/en/swag923699468602f/inriver-integration-for-shopware.html) | — |
| Salsify | — | — | — | — |
| Adyen | — | [Listing](https://apps.saleor.io/apps/adyen) | [Listing](https://store.shopware.com/en/adyen70424242359f/adyen-payments-for-shopware-6.html) | — |
| Mollie | — | — | [Listing](https://store.shopware.com/en/molli23282346664f/mollie-payments-app-for-shopware.html) | — |
| Klarna | — | [Listing](https://apps.saleor.io/apps/klarna) | [Listing](https://store.shopware.com/en/klarn97469362120f/klarna-payments-for-shopware-6.html) | — |
| Apple Pay | — | [Square](https://docs.saleor.io/developer/app-store/apps/square/supported-payment-methods) | [Mollie](https://docs.mollie.com/docs/shopware-6-plugin-set-up-your-payment-options) | — |
| Klaviyo | — | [Listing](https://apps.saleor.io/apps/klaviyo) | [Listing](https://store.shopware.com/en/klavi31418217175f/klaviyo.html) | — |
| HubSpot | — | — | [Forms](https://store.shopware.com/en/moorl58842188211m/hubspot-forms-integration.html) | — |
| Mailchimp | — | — | [Listing](https://store.shopware.com/en/memo760489318503m/mailchimp-sync.html) | — |
| Salesforce | — | — | — | — |
| Google Shopping | — | [Listing](https://apps.saleor.io/apps/google-merchant-center) | [Listing](https://store.shopware.com/en/lenz515629532333m/google-shopping.html) | — |
| DHL | — | — | [Shipping](https://store.shopware.com/en/viiso52049132916f/dhl-shipping.html) | — |
| UPS | — | — | [Labels](https://store.shopware.com/en/esmx612287275738m/ups-labels-for-shipping-and-returns.html) | — |
| FedEx | — | — | [Rates](https://store.shopware.com/en/prems39955657649m/fedex-shipping-costs.html) | — |
| DPD | — | — | [Listing](https://store.shopware.com/en/crays36560620996m/dpd-shipping-with-mydpd.html) | — |
| Sendcloud | — | — | [Listing](https://store.shopware.com/en/sendc34537872596f/sendcloud-shipping-returns-automation-for-shopware.html) | — |
| Amazon | — | — | [Salestio](https://store.shopware.com/en/jetli43457710775m/salestio-amazon-ebay-kaufland-etsy-integration.html) | — |
| eBay | — | — | [Salestio](https://store.shopware.com/en/jetli43457710775m/salestio-amazon-ebay-kaufland-etsy-integration.html) | — |
| TikTok | — | — | [Feed](https://store.shopware.com/en/jjide42420021329m/tiktok-automatic-product-feed.html) | — |

| Criterion | Sylius | Vendure | Veyndo | WooCommerce |
| --- | --- | --- | --- | --- |
| Stripe | [Add-on](https://github.com/Sylius/StripePlugin "Stripe Checkout and Web Elements plugin.") | [Add-on](https://docs.vendure.io/current/community-plugins/stripe-plugin "Community Stripe plugin.") | [Add-on](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/extensions/apps/stripe/README.md "The repository supplies a Stripe app. Activation and a configured provider account are separate steps.") | [Add-on](https://github.com/woocommerce/woocommerce-gateway-stripe "Separate WooCommerce Stripe gateway.") |
| PayPal | [Add-on](https://github.com/Sylius/PayPalPlugin "PayPal Commerce Platform plugin.") | [Lab](https://github.com/hopatibo/vendure-paypal-checkout "Community example. Copy and register a custom PayPal Checkout handler in the server.") | [Add-on](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/extensions/apps/paypal/README.md "The repository supplies a PayPal app. Activation and a configured provider account are separate steps.") | [Add-on](https://github.com/woocommerce/woocommerce-paypal-payments "PayPal Payments for WooCommerce.") |
| SAP | — | — | — | — |
| Microsoft Dynamics | — | — | — | — |
| Odoo | [Listing](https://addons.sylius.com/en_US/products/fabit-sylius-odoo-core-plugin) | — | — | [Listing](https://woocommerce.com/products/odoo-for-woocommerce/) |
| NetSuite | — | — | — | [Listing](https://woocommerce.com/products/netsuite-connector/) |
| Xentral | — | — | — | — |
| weclapp | — | — | — | — |
| Akeneo | [Listing](https://addons.sylius.com/en_US/products/synolia-sylius-akeneo-plugin) | — | — | — |
| Pimcore | — | — | — | — |
| Contentserv | — | — | — | — |
| inriver | — | — | — | — |
| Salsify | — | — | — | [Listing](https://woocommerce.com/products/salsify-integration/) |
| Adyen | [Listing](https://addons.sylius.com/en_US/products/adyen-plugin) | — | — | — |
| Mollie | [Listing](https://addons.sylius.com/en_US/products/mollie-plugin) | [Listing](https://docs.vendure.io/plugins/mollie-payment) | — | [Listing](https://woocommerce.com/products/mollie-payments-for-woocommerce/) |
| Klarna | [Listing](https://addons.sylius.com/en_US/products/webgriffe-sylius-klarna-payments-plugin) | — | — | [Listing](https://woocommerce.com/products/klarna-payments/) |
| Apple Pay | — | — | — | [WooPayments](https://woocommerce.com/document/woopayments/payment-methods/apple-pay/) |
| Klaviyo | [Listing](https://addons.sylius.com/en_US/products/setono-sylius-klaviyo-plugin) | [Listing](https://docs.vendure.io/plugins/klaviyo) | [File](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/extensions/apps/klaviyo/manifest.json) | [Listing](https://woocommerce.com/products/klaviyo-for-woocommerce/) |
| HubSpot | — | — | [File](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/extensions/apps/hubspot/manifest.json) | — |
| Mailchimp | [Listing](https://addons.sylius.com/en_US/products/bitbag-mailchimp-plugin) | — | — | [Listing](https://woocommerce.com/products/mailchimp-for-woocommerce/) |
| Salesforce | — | — | — | [Listing](https://woocommerce.com/products/integration-with-salesforce-for-woocommerce/) |
| Google Shopping | [Listing](https://addons.sylius.com/en_US/products/systemin-sylius-google-merchant-center) | — | [File](https://github.com/veyndo/veyndo/blob/4d5ef8ad7bb737d8a00baca83b67b1e1a74a7d70/extensions/apps/google-merchant/manifest.json) | [Review feed](https://woocommerce.com/products/woocommerce-google-product-review-feed-google-shopping-ads/) |
| DHL | [Listing](https://addons.sylius.com/en_US/products/bitbag-sylius-dhl-plugin) | — | — | — |
| UPS | [Listing](https://addons.sylius.com/en_US/products/odiseoteam-sylius-ups-plugin) | — | — | [Listing](https://woocommerce.com/products/ups-shipping-method/) |
| FedEx | — | — | — | [Listing](https://woocommerce.com/products/fedex-shipping-module/) |
| DPD | [Listing](https://addons.sylius.com/en_US/products/waaz-sylius-dpd-plugin) | — | — | — |
| Sendcloud | — | [Listing](https://docs.vendure.io/plugins/sendcloud) | — | — |
| Amazon | [Listing](https://addons.sylius.com/en_US/products/odiseoteam-sylius-amazon-fba-plugin) | — | — | — |
| eBay | — | — | — | [Importer](https://woocommerce.com/products/ebay-product-importer/) |
| TikTok | [Listing](https://addons.sylius.com/en_US/products/setono-sylius-tiktok-plugin) | — | — | [Listing](https://woocommerce.com/products/tiktok-for-woocommerce/) |

[Suggest a correction](../CONTRIBUTING.md)
