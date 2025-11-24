import {taxedPrice} from "../utils/taxCalculator.js"
import {calculateDiscount} from "../utils/discountCalculator.js"

export class Product{
     id:number;
     title: string
     description:string
      category:string
      price:number
      discountPercentage:number;
      groceryTax:number=0.03;
      otherTx:number=0.0475;
      images:string;
      constructor(id:number,title:string,description:string,category:string,price:number,discountPercentage:number,image:string){
        this.id=id;
        this.title=title;
        this.description=description;
        this.category=category;
        this.price=price;
        this.discountPercentage=discountPercentage;
        this.images=image;
      }
displayDetails():string{
return `ID: ${this.id}\n Title: ${this.title}\n Description: ${this.description}\n Caterory: ${this.category}\n Price: ${this.getFinalPrice().toFixed(2)}\n Discount: ${this.discountPercentage}  `}
getPriceWithDiscount():number{
     return this.price+calculateDiscount(this.price,this.discountPercentage);
}
getFinalPrice():number{
   if(this.category==="groceries"){
    return this.getPriceWithDiscount()+taxedPrice(this.price,this.groceryTax);
   } 
   else{
     return this.getPriceWithDiscount()+taxedPrice(this.price,this.otherTx);
   }
}

}