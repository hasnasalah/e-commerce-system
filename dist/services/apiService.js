import { NetworkError, DataError } from "../utils/errorHandler.js";
import { Product } from "../models/Product.js";
export async function getProductData() {
    const url = "https://dummyjson.com/products";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new NetworkError(`Response status: ${response.status}`);
        }
        const result = await response.json();
        const products = [];
        for (const item of result.products) {
            const product = new Product(item.id, item.title, item.description, item.category, item.price, item.discountPercentage, item.images);
            products.push(product);
        }
        return products;
    }
    catch (error) {
        console.error(error.message);
        throw new DataError("Failed to load product data");
    }
}
;
//# sourceMappingURL=apiService.js.map