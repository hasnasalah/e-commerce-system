import { Product } from "./models/Product.js";
import {getProductData} from "./services/apiSevice.js"

async function diplayData(){
    const products: Product[] = await getProductData();
    try{
      

        for(let product of products)
        {
            console.log(product.displayDetails());
        }

    }
    catch(error:any){
       console.error("Error:", error.message);
    }


}
diplayData();


