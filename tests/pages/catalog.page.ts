import { $ } from '@wdio/globals';
import { product } from './product.page.ts';

const androidId = 'com.saucelabs.mydemoapp.android:id';

class CatalogPage {
    get heading() {
        return $(`id=${androidId}/productTV`);
    }

    get grid() {
        return $('~Displays all products of catalog');
    }

    private productCard(name: string) {
        // The title identifies the parent card because image and price IDs repeat.
        const title = name.replaceAll("'", "''");
        return $(`//*[@resource-id='${androidId}/productRV']` +
            `//*[@resource-id='${androidId}/titleTV' and @text='${title}']/..`);
    }

    imageFor(name: string) {
        return this.productCard(name).$(`id=${androidId}/productIV`);
    }

    async readProduct(name: string) {
        const card = await this.productCard(name);
        await card.waitForDisplayed();
        return {
            name: await card.$(`id=${androidId}/titleTV`).getText(),
            unitPrice: await card.$(`id=${androidId}/priceTV`).getText(),
        };
    }

    async openProduct(name: string) {
        await this.imageFor(name).click();
        await product.waitUntilOpened();
    }
}

export const catalog = new CatalogPage();
