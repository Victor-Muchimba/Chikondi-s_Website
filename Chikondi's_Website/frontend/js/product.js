// PRODUCT PAGE

let quantity = 1;


// QUANTITY BUTTONS

const minusButton = document.querySelector(".quantity button:first-child");
const plusButton = document.querySelector(".quantity button:last-child");
const quantityDisplay = document.querySelector(".quantity span");


// PLUS BUTTON

plusButton.onclick = function () {

    quantity++;

    quantityDisplay.textContent = quantity;

};


// MINUS BUTTON

minusButton.onclick = function () {

    if (quantity > 1) {

        quantity--;

        quantityDisplay.textContent = quantity;

    }

};


// ADD TO CART

const cartButton = document.querySelector(".cart-btn");

cartButton.onclick = function () {

    const product = {

        name: "Luxury Lipstick",

        price: 350,

        image: "../images/products/lipstick.jpg",

        quantity: quantity

    };


    // Get existing cart

    let cart = JSON.parse(localStorage.getItem("cart")) || [];


    // Check if product already exists

    const existingProduct = cart.find(item => item.name === product.name);


    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push(product);

    }


    // Save cart

    localStorage.setItem("cart", JSON.stringify(cart));


    alert("Luxury Lipstick added to your cart!");

};