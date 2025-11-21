"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
const taxCalculator_js_1 = require("../utils/taxCalculator.js");
const discountCalculator_js_1 = require("../utils/discountCalculator.js");
class Product {
    id;
    title;
    description;
    category;
    price;
    discountPercentage;
    groceryTax = 0.03;
    otherTx = 0.0475;
    constructor(id, title, description, category, price, discountPercentage) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.price = price;
        this.discountPercentage = discountPercentage;
    }
    displayDetails() {
        return `ID: ${this.id}\n Title: ${this.title}\n Description: ${this.description}\n Caterory: ${this.category}\n Price: ${this.getFinalPrice().toFixed(2)}\n Discount: ${this.discountPercentage}  `;
    }
    getPriceWithDiscount() {
        return this.price + (0, discountCalculator_js_1.calculateDiscount)(this.price, this.discountPercentage);
    }
    getFinalPrice() {
        if (this.category === "groceries") {
            return this.getPriceWithDiscount() + (0, taxCalculator_js_1.taxedPrice)(this.price, this.groceryTax);
        }
        else {
            return this.getPriceWithDiscount() + (0, taxCalculator_js_1.taxedPrice)(this.price, this.otherTx);
        }
    }
}
exports.Product = Product;
//# sourceMappingURL=Product.js.map