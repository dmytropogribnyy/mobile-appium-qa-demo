import { $, browser } from '@wdio/globals';

const androidId = 'com.saucelabs.mydemoapp.android:id';

class ProductPage {
    get addButton() {
        return $('~Tap to add product to cart');
    }

    get quantity() {
        return $(`id=${androidId}/noTV`);
    }

    async waitUntilOpened() {
        // The new activity can render after UiAutomator2's first window lookup times out.
        await browser.waitUntil(() => this.addButton.isDisplayed(), { timeout: 25_000 });
    }

    async readDetails() {
        return {
            name: await $(`id=${androidId}/productTV`).getText(),
            unitPrice: await $(`id=${androidId}/priceTV`).getText(),
            quantity: await this.quantity.getText(),
        };
    }

    async readColorLabels() {
        const list = await $('~Displays available colors of selected product');
        await list.waitForDisplayed();
        const swatches = await list.$$(`id=${androidId}/colorIV`);
        return swatches.map(swatch => swatch.getAttribute('content-desc'));
    }

    async selectColor(color: string) {
        await $(`~${color} color`).click();
    }

    selectionIndicator(color: string) {
        // The indicator is a separate sibling with no color-specific label.
        const description = `${color} color`.replaceAll("'", "''");
        return $(`//*[@content-desc='${description}']` +
            `/../*[@resource-id='${androidId}/aroundIV']`);
    }

    async addToCart() {
        await this.addButton.click();
    }

    async increaseQuantity() {
        await $('~Increase item quantity').click();
    }
}

export const product = new ProductPage();
