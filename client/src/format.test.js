import { cartTotal, rupiah } from './format';

test('formats numbers as Indonesian Rupiah', () => {
    expect(rupiah(90000).replace(/\s/g, ' ')).toBe('Rp 90.000');
    expect(rupiah(undefined).replace(/\s/g, ' ')).toBe('Rp 0');
});

test('sums cart items by price x quantity', () => {
    const cart = [
        { item: { price: 35000 }, qty: 2 },
        { item: { price: 20000 }, qty: 1 },
    ];
    expect(cartTotal(cart)).toBe(90000);
    expect(cartTotal([])).toBe(0);
});
