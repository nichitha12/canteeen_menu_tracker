// ===============================
// Smart Canteen - Staff Dashboard
// ===============================

let orders = JSON.parse(localStorage.getItem("orders")) || [];

const container = document.getElementById("ordersContainer");

const totalOrders = document.getElementById("totalOrders");
const pendingOrders = document.getElementById("pendingOrders");
const readyOrders = document.getElementById("readyOrders");

// ===============================
// Load Orders
// ===============================

displayOrders();

function displayOrders(){

    container.innerHTML = "";

    totalOrders.innerHTML = orders.length;

    pendingOrders.innerHTML =
        orders.filter(order => order.status === "Pending").length;

    readyOrders.innerHTML =
        orders.filter(order => order.status === "Ready").length;

    if(orders.length === 0){

        container.innerHTML = `
        <div class="empty">
            <h2>No Orders Available</h2>
        </div>
        `;

        return;

    }

    orders.forEach((order,index)=>{

        let items = "";

        order.items.forEach(food=>{

            items += `
                <li>
                    ${food.name}
                    × ${food.quantity}
                    - ₹${food.price * food.quantity}
                </li>
            `;

        });

        let statusClass = order.status.toLowerCase();

        container.innerHTML += `

        <div class="order-card">

            <h3>Order ID : ${order.id}</h3>

            <p><strong>Student :</strong> ${order.student}</p>

            <p><strong>Date :</strong> ${order.date}</p>

            <span class="status ${statusClass}">
                ${order.status}
            </span>

            <h4 style="margin-top:15px;">Ordered Items</h4>

            <ul>
                ${items}
            </ul>

            <h3>Total : ₹${order.total}</h3>

            <div class="buttons">

                <button class="btn1"
                onclick="updateStatus(${index},'Preparing')">

                    Preparing

                </button>

                <button class="btn2"
                onclick="updateStatus(${index},'Ready')">

                    Ready

                </button>

                <button class="btn3"
                onclick="updateStatus(${index},'Completed')">

                    Completed

                </button>

            </div>

        </div>

        `;

    });

}

// ===============================
// Update Status
// ===============================

function updateStatus(index,newStatus){

    orders[index].status = newStatus;

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

    displayOrders();

}

// ===============================
// Auto Refresh Every 5 Seconds
// ===============================

setInterval(displayOrders,5000);