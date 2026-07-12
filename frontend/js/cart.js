// ==============================
// Smart Canteen - Cart
// ==============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

const cartContainer = document.getElementById("cartContainer");
const grandTotal = document.getElementById("grandTotal");
const placeOrderBtn = document.getElementById("placeOrderBtn");

// Load Cart
displayCart();

function displayCart(){

    cartContainer.innerHTML = "";

    if(cart.length === 0){

        cartContainer.innerHTML = `
            <div style="text-align:center;padding:40px;">
                <h2>Your Cart is Empty 🛒</h2>
                <br>
                <a href="order.html" class="btn">Order Food</a>
            </div>
        `;

        grandTotal.innerHTML = "Grand Total : ₹0";
        placeOrderBtn.style.display = "none";
        return;
    }

    placeOrderBtn.style.display = "block";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.quantity;

        cartContainer.innerHTML += `

        <div class="cart-item">

            <div class="cart-info">

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

            </div>

            <div class="cart-buttons">

                <button onclick="decreaseQty(${index})">-</button>

                <span>${item.quantity}</span>

                <button onclick="increaseQty(${index})">+</button>

            </div>

            <h3>₹${item.price * item.quantity}</h3>

            <button class="delete-btn"
            onclick="removeItem(${index})">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

    });

    grandTotal.innerHTML = `Grand Total : ₹${total}`;

}

// Increase Quantity

function increaseQty(index){

    cart[index].quantity++;

    saveCart();

}

// Decrease Quantity

function decreaseQty(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }else{

        cart.splice(index,1);

    }

    saveCart();

}

// Delete Item

function removeItem(index){

    cart.splice(index,1);

    saveCart();

}

// Save Cart

function saveCart(){

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();

}

// Place Order

placeOrderBtn.addEventListener("click",()=>{

    if(cart.length===0){

        alert("Cart is Empty!");

        return;

    }

    const currentUser =
JSON.parse(localStorage.getItem("user"));
    const order = {

        id:"SC"+Date.now(),

       student: currentUser ? currentUser.full_name : "Student",

        items:[...cart],

        total: cart.reduce((sum,item)=>
            sum + (item.price * item.quantity),0),

        status:"Pending",

        date:new Date().toLocaleString()

    };

    orders.push(order);

    localStorage.setItem("orders",JSON.stringify(orders));

    localStorage.removeItem("cart");

    alert("🎉 Order Placed Successfully!");

    window.location.href="myorders.html";

});