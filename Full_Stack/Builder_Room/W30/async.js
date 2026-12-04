const URL = "https://dummyjson.com/products?select=title,price&limit=10&skip=25";
async function getData() {
    const response = await fetch(URL);
    console.log(response);
    const data = await response.json();
    console.log(data);
}
getData();
