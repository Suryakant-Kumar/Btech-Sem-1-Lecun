const URL = "https://dummyjson.com/products?select=title,price&limit=10&skip=25";

async function getData(){
    const res = await fetch(URL);
    const data = await res.json();
    renderUi(data);
}

function renderUi(data){
    const {products} = data;
    let i = 0;
    const parent = document.getElementById("root")
    while (i < products.length){
        const newDiv = document.createElement("div")
        newDiv.className = "card"
        newDiv.innerHTML = `
        <img src"${products[i].thumbnail}" height="100px">
        <h3>${products[i].title}</h3>
        <p>Price: ${products[i].price}`
        parent.appendChild(newDiv);
        i++;
    }
}



getData();
// console.log("B")