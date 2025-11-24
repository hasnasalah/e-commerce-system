import { taxedPrice } from "../utils/taxCalculator.js";
import { calculateDiscount } from "../utils/discountCalculator.js";
export class Product {
    id;
    title;
    description;
    category;
    price;
    discountPercentage;
    groceryTax = 0.03;
    otherTx = 0.0475;
    images;
    constructor(id, title, description, category, price, discountPercentage, image) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.price = price;
        this.discountPercentage = discountPercentage;
        this.images = image;
    }
    displayDetails() {
        return `ID: ${this.id}\n Title: ${this.title}\n Description: ${this.description}\n Caterory: ${this.category}\n Price: ${this.getFinalPrice().toFixed(2)}\n Discount: ${this.discountPercentage}  `;
    }
    getPriceWithDiscount() {
        return this.price + calculateDiscount(this.price, this.discountPercentage);
    }
    getFinalPrice() {
        if (this.category === "groceries") {
            return this.getPriceWithDiscount() + taxedPrice(this.price, this.groceryTax);
        }
        else {
            return this.getPriceWithDiscount() + taxedPrice(this.price, this.otherTx);
        }
    }
}
//# sourceMappingURL=Product.js.map