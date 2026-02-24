const list = document.get
const products = [
    { id: 101, name: "mAcBook PrO", price: 2500, inStock: true },
    { id: 102, name: "iPhOnE 15", price: 1200, inStock: false },
    { id: 103, name: "AiRpOds mAx", price: 500, inStock: true },
    { id: 104, name: "iPaD AiR", price: 800, inStock: true },
    { id: 105, name: "ApPle WaTcH", price: 400, inStock: false }
];



function getProducts() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Loading...");
            resolve(products);
        }, 2000);
    });
}

async function initInventory() {
    try {
        let products = await getProducts();
        let result = products.map((product) => {
            product.name = product.name.toUpperCase()
            product.price = product.price * 1.15
            return product
            
        })
        console.log(result)
        const container = document.getElementById("inventory-container");

container.innerHTML = "";

result.forEach((product) => {

    const card = document.createElement("div");
    card.style.border = "1px solid black";
    card.style.margin = "10px";
    card.style.padding = "10px";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = "$" + product.price.toFixed(2);

    const status = document.createElement("p");
    status.textContent = product.inStock ? "Disponible" : "Comprado ";

    const button = document.createElement("button");
    button.textContent = "Comprar";
    button.disabled = !product.inStock;

    button.addEventListener("click", () => {
        product.inStock = false;
        card.style.backgroundColor = "#c8f7c5";
        status.textContent = "Comprado ";
        button.disabled = true;
    });

    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(status);
    card.appendChild(button);

    container.appendChild(card);
});

    } catch (error) {
        console.log("cñor el codigo falló", error);
    }
}






initInventory();


