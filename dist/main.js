import { getProductData } from "./services/apiService.js";
async function diplayData() {
    const products = await getProductData();
    try {
        for (let product of products) {
            console.log(product.displayDetails());
        }
    }
    catch (error) {
        console.error("Error:", error.message);
    }
}
diplayData();
//# sourceMappingURL=main.js.map