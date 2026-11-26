// CART SYSTEM


const cartContainer = document.getElementById("cart-container");

const cartTotal = document.getElementById("cart-total");
const summaryTotal = document.getElementById("summary-total");


// GET CART FROM LOCAL STORAGE

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// DISPLAY CART

function displayCart() {

    cartContainer.innerHTML = "";


    if (cart.length === 0) {

        cartContainer.innerHTML = `
        
            <p class="empty-cart">
                Your shopping bag is empty.
            </p>
        
        `;

        cartTotal.textContent = "K0";
summaryTotal.textContent = "K0";

        return;

    }


    let total = 0;


    cart.forEach(function(product) {

        const itemTotal = product.price * product.quantity;

        total += itemTotal;


        const cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");


        cartItem.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <div class="cart-item-info">

                <h3>${product.name}</h3>

                <p>K${product.price}</p>

                <span>
                    Quantity: ${product.quantity}
                </span>

            </div>

        `;


        cartContainer.appendChild(cartItem);

    });


    cartTotal.textContent = "K" + total;

summaryTotal.textContent = "K" + total;

}


// RUN

displayCart();