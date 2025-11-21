"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apiSevice_js_1 = require("./services/apiSevice.js");
async function diplayData() {
    const products = await (0, apiSevice_js_1.getProductData)();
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