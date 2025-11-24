"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProductData = getProductData;
const errorHandler_js_1 = require("../utils/errorHandler.js");
const Product_js_1 = require("../models/Product.js");
async function getProductData() {
    const url = "https://dummyjson.com/products";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new errorHandler_js_1.NetworkError(`Response status: ${response.status}`);
        }
        const result = await response.json();
        const products = [];
        for (const item of result.products) {
            const product = new Product_js_1.Product(item.id, item.title, item.description, item.category, item.price, item.discountPercentage, item.images);
            products.push(product);
        }
        return products;
    }
    catch (error) {
        console.error(error.message);
        throw new errorHandler_js_1.DataError("Failed to load product data");
    }
}
;
//# sourceMappingURL=apiSevice.js.map