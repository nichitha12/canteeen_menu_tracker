// ================================
// Smart Canteen - Menu
// ================================

// Load Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================================
// Add To Cart
// ================================

function addToCart(name, price) {

    let item = cart.find(food => food.name === name);

    if (item) {

        item.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    showPopup(name + " added to cart!");

}

// ================================
// Popup Message
// ================================

function showPopup(message) {

    const popup = document.createElement("div");

    popup.className = "popup";

    popup.innerHTML = "✅ " + message;

    document.body.appendChild(popup);

    setTimeout(() => {

        popup.remove();

    }, 2000);

}

// ================================
// Search Food
// ================================

const search = document.getElementById("search");

if (search) {

    search.addEventListener("keyup", function () {

        let value = this.value.toLowerCase();

        let cards = document.querySelectorAll(".food-card");

        cards.forEach(card => {

            let title = card.querySelector("h3").innerText.toLowerCase();

            if (title.includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}

// ================================
// Filter Food
// ================================

function filterFood(category) {

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(card => {

        if (category === "all") {

            card.style.display = "block";

        }

        else if (card.classList.contains(category)) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

}