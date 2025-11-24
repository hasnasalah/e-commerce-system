import { getProductData } from "../services/apiService.js";

const productBtn = document.getElementById("products") as HTMLElement | null;
const ul = document.getElementById("ul") as HTMLUListElement | null;
const filterBtn = document.getElementById("filterBtn") as HTMLButtonElement | null;
const categorySelect = document.getElementById("Category") as HTMLSelectElement | null;

let allProducts=[];

productBtn?.addEventListener("click", async function() {

    if (!ul) return;
    ul.style.display = "grid";
    productBtn.style.display="none";
    ul.innerHTML = ""; 
    allProducts = await getProductData();

   
    const data = await getProductData(); 
    const fragment = document.createDocumentFragment();

    data.forEach(item => {
        const li = document.createElement("li");
        
        const name:HTMLElement = document.createElement("h3");
        name.innerText = item.title;

        const price:HTMLElement = document.createElement("p");
        price.innerText = `$${item.price.toFixed(2)}`; 

        const desc = document.createElement("p");
        desc.innerText = item.description;

        const img = document.createElement("img");
        img.src = item.images;  
        img.alt = item.title;
        img.style.width = "100px"; 
        img.style.height = "auto";

         const btn = document.createElement("button");
        btn.innerText = "Add to Cart";

        const message = document.createElement("p");
        message.style.color = "green";
        message.style.marginTop = "5px";
        message.style.fontWeight = "bold";
        message.style.display = "none";

        btn.addEventListener("click", () => {
            message.innerText = `${item.title} added to cart successfully!`;
            message.style.display = "block";
            setTimeout(() => {
                message.style.display = "none";
            }, 2000);
        });


        li.appendChild(name);
        li.appendChild(price);
        li.appendChild(desc);
        li.appendChild(img);
        li.appendChild(btn);
        li.appendChild(message);

        fragment.appendChild(li);
    });

    ul.appendChild(fragment);
});





