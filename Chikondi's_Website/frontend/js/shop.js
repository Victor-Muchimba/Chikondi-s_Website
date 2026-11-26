console.log("Lux & Lash JS is connected");


const products = [

{
id:1,
name:"Luxury Lipstick",
category:"Makeup",
price:350,
image:"../images/products/lipstick.jpg"
},

{
id:2,
name:"Gold Necklace",
category:"Jewelry",
price:850,
image:"../images/products/necklace.jpg"
},

{
id:3,
name:"Diamond Earrings",
category:"Jewelry",
price:250,
image:"../images/products/earrings.jpg"
},

{
id:4,
name:"Luxury Perfume",
category:"Skincare",
price:950,
image:"../images/products/perfume.jpg"
}

];

const productContainer =
document.getElementById("product-container");


function displayProducts(items){

productContainer.innerHTML="";


items.forEach(product=>{


productContainer.innerHTML += `

<div class="product-card">

<div class="product-badge">
    NEW
</div>

<img src="${product.image}">

<h3>${product.name}</h3>

<p class="price">
K${product.price}
</p>

<button class="cart-btn">
Add To Cart
</button>

</div>

`;

});


}


displayProducts(products);

// SEARCH FUNCTION

const searchInput = document.getElementById("search-input");


searchInput.addEventListener("input", function(){

    const searchValue = searchInput.value.toLowerCase();


    const filteredProducts = products.filter(product => {

        return product.name
        .toLowerCase()
        .includes(searchValue);

    });


    displayProducts(filteredProducts);

});


// CATEGORY FILTERING

const categoryButtons = document.querySelectorAll(".category");


categoryButtons.forEach(button => {


    button.addEventListener("click", function(){


        const selectedCategory = this.dataset.category;


        if(selectedCategory === "All"){

            displayProducts(products);

        } else {


            const filteredProducts = products.filter(product => {

                return product.category === selectedCategory;

            });


            displayProducts(filteredProducts);

        }


    });


});