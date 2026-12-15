import { expect } from '@wdio/globals';
import { backpack } from '../data/products.ts';
import { catalog } from '../pages/catalog.page.ts';
import { product } from '../pages/product.page.ts';
import { cart } from '../pages/cart.page.ts';

describe('Shopping cart', () => {
    it('TC-003 adds one blue backpack and verifies the cart details and total', async () => {
        await expect(catalog.grid).toBeDisplayed();
        await cart.open();
        await expect(cart.emptyHeading).toHaveText('No Items');
        await cart.continueShopping();

        await catalog.openProduct(backpack.name);
        const details = await product.readDetails();
        expect(details).toEqual({ name: backpack.name, unitPrice: backpack.unitPrice, quantity: '1' });

        await product.selectColor(backpack.color);
        await expect(product.selectionIndicator(backpack.color)).toBeDisplayed();
        await product.addToCart();
        await cart.open();

        expect(await cart.readItem()).toEqual({
            rows: 1,
            name: backpack.name,
            quantity: '1',
            unitPrice: backpack.unitPrice,
        });
        expect(await cart.readSummary()).toEqual({ itemCount: '1 Items', total: '$ 29.99' });
    });

    it('TC-004 removes the last item and returns to the empty cart', async () => {
        await catalog.openProduct(backpack.name);
        await product.addToCart();
        await cart.open();
        expect(await cart.readItem()).toMatchObject({ rows: 1, name: backpack.name, quantity: '1' });

        await cart.removeItem();

        await expect(cart.emptyHeading).toHaveText('No Items');
        await expect(cart.shoppingButton).toBeDisplayed();
        await expect(cart.itemList).not.toBeDisplayed();
    });

    it('TC-006 calculates the cart total for two backpacks selected on the details screen', async () => {
        await catalog.openProduct(backpack.name);
        await expect(product.quantity).toHaveText('1');
        await product.increaseQuantity();
        await expect(product.quantity).toHaveText('2');
        await product.addToCart();
        await cart.open();

        const expectedTotal = `$ ${(backpack.unitPriceCents * 2 / 100).toFixed(2)}`;
        expect(await cart.readItem()).toEqual({
            rows: 1,
            name: backpack.name,
            quantity: '2',
            unitPrice: backpack.unitPrice,
        });
        expect(await cart.readSummary()).toEqual({ itemCount: '2 Items', total: expectedTotal });
    });
});
