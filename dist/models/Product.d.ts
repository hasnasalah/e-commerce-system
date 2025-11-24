export declare class Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    groceryTax: number;
    otherTx: number;
    images: string;
    constructor(id: number, title: string, description: string, category: string, price: number, discountPercentage: number, image: string);
    displayDetails(): string;
    getPriceWithDiscount(): number;
    getFinalPrice(): number;
}
//# sourceMappingURL=Product.d.ts.map