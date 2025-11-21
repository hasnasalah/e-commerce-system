export declare class Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    groceryTax: number;
    otherTx: number;
    constructor(id: number, title: string, description: string, category: string, price: number, discountPercentage: number);
    displayDetails(): string;
    getPriceWithDiscount(): number;
    getFinalPrice(): number;
}
//# sourceMappingURL=Product.d.ts.map