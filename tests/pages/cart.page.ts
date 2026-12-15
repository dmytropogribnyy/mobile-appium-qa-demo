import { $ } from '@wdio/globals';

const androidId = 'com.saucelabs.mydemoapp.android:id';

class CartPage {
    get emptyHeading() {
        return $(`id=${androidId}/noItemTitleTV`);
    }

    get itemList() {
        return $('~Displays list of selected products');
    }

    get shoppingButton() {
        return $(`id=${androidId}/shoppingBt`);
    }

    async open() {
        await $('~View cart').click();
    }

    async continueShopping() {
        await this.shoppingButton.click();
    }

    async removeItem() {
        await this.itemList.$('~Removes product from cart').click();
    }

    async readItem() {
        const list = await this.itemList;
        await list.waitForDisplayed();
        const titleSelector = `id=${androidId}/titleTV`;

        return {
            rows: (await list.$$(titleSelector)).length,
            name: await list.$(titleSelector).getText(),
            quantity: await list.$(`id=${androidId}/noTV`).getText(),
            unitPrice: await list.$(`id=${androidId}/priceTV`).getText(),
        };
    }

    async readSummary() {
        return {
            itemCount: await $(`id=${androidId}/itemsTV`).getText(),
            total: await $(`id=${androidId}/totalPriceTV`).getText(),
        };
    }
}

export const cart = new CartPage();
