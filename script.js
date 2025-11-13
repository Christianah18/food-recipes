const url = "https://dummyjson.com/recipes?limit=28&skip=30&select=name,image";
const fetchData = {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
};

let recipes = [];
async function searchRecipe() {
    let response = await fetch(url, fetchData);
    let data = await response.json();
    console.log(data);
    recipes = data.recipes;

    let myUsers = document.querySelector('#allRecipe');
    myUsers.innerHTML = recipes.map(function (value, index, array) {
        return `
        <div class="eachRecipes">
        <img src="${value.image}" alt="">
        <p>ID No: ${value.id}</p>
        <p>Food Name: ${value.name}</p>
        <button id="btn-${value.id}" onclick="addCart(${value.id})">Add To Cart</button>
        </div>
        `
    }).join('')
}
searchRecipe();


function addCart(id) {
  id = Number(id);


  const recipe = recipes.find((item) => Number(item.id) === id);
  if (!recipe) return alert("Recipe not found!");


  let cart = JSON.parse(localStorage.getItem("followers")) || [];


  const existsIndex = cart.findIndex((item) => Number(item.id) === id);

  if (existsIndex === -1) {

    cart.push({
      id: recipe.id,
      name: recipe.name,
      image: recipe.image,
    });
    alert(`${recipe.name} added to cart!`);
    document.getElementById(`btn-${id}`).textContent = "Remove From Cart";
  } else {

    cart.splice(existsIndex, 1);
    alert(`${recipe.name} removed from cart!`);
    document.getElementById(`btn-${id}`).textContent = "Add To Cart";
  }

  localStorage.setItem("followers", JSON.stringify(cart));
  console.log("cart successfully saved", cart);
  
  
}



