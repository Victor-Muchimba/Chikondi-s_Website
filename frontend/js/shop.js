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