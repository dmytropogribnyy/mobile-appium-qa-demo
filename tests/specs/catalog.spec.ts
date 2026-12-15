import { expect } from '@wdio/globals';
import { backpack } from '../data/products.ts';
import { catalog } from '../pages/catalog.page.ts';
import { product } from '../pages/product.page.ts';

describe('Product catalog', () => {
    it('TC-001 shows the backpack card and its price in the catalog', async () => {
        await expect(catalog.heading).toHaveText('Products');
        await expect(catalog.grid).toBeDisplayed();
        expect(await catalog.readProduct(backpack.name)).toEqual({
            name: backpack.name,
            unitPrice: backpack.unitPrice,
        });
        await expect(catalog.imageFor(backpack.name)).toBeDisplayed();
    });

    it('TC-002 shows backpack details and the available colors', async () => {
        await catalog.openProduct(backpack.name);
        expect(await product.readDetails()).toEqual({
            name: backpack.name,
            unitPrice: backpack.unitPrice,
            quantity: '1',
        });
        expect(await product.readColorLabels()).toEqual([
            'Black color', 'Blue color', 'Gray color', 'Green color',
        ]);
        await expect(product.selectionIndicator('Black')).toBeDisplayed();

        await product.selectColor(backpack.color);
        await expect(product.selectionIndicator(backpack.color)).toBeDisplayed();
    });
});
