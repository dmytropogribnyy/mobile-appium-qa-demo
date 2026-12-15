const unitPriceCents = 2_999;

export const backpack = {
    name: 'Sauce Labs Backpack',
    color: 'Blue',
    unitPriceCents,
    unitPrice: `$ ${(unitPriceCents / 100).toFixed(2)}`,
} as const;
