// =====================================
//  GENERATE RECENT UPDATES
// =====================================
function addUpdate(name, message, image) {

    const updatesBox =
        document.querySelector(".updates");

    const update =
        document.createElement("div");

    update.classList.add("update");

    update.innerHTML = `
    
    <div class="profile-photo">
        <img src="${image}">
    </div>

    <div class="message">
        <p>
            <b>${name}</b> ${message}
        </p>
        <small class="text-muted">
            Just now
        </small>
    </div>

    `;

    updatesBox.prepend(update);

    if (updatesBox.children.length > 5) {
        updatesBox.lastElementChild.remove();
    }
}
// ==============================
// DARK MODE
// ==============================

const themeToggler = document.querySelector(".theme-toggler");

themeToggler.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    themeToggler
        .querySelectorAll("span")
        .forEach(span => span.classList.toggle("active"));

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-theme")
            ? "dark"
            : "light"
    );
});

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-theme");
}



// ==============================
// TODAY DATE AUTO SELECT
// ==============================

const dateInput = document.querySelector(
    'input[type="date"]'
);

dateInput.valueAsDate = new Date();



// ==============================
// COUNT UP ANIMATION
// ==============================

function animateValue(id,target){

    let element = document.getElementById(id);

    let current = 0;

    let increment = target / 100;

    let interval = setInterval(()=>{

        current += increment;

        if(current >= target){

            current = target;

            clearInterval(interval);
        }

        element.textContent =
            "$" + Math.floor(current).toLocaleString();

    },20);
}

animateValue("sales-value",25023);
animateValue("expenses-value",14160);
animateValue("income-value",10864);




// ==============================
// SIDEBAR ACTIVE MENU
// ==============================

const sidebarLinks =
document.querySelectorAll(".sidebar a");

sidebarLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        sidebarLinks.forEach(item=>
            item.classList.remove("active")
        );

        link.classList.add("active");
    });
});




// ==============================
// ORDER SEARCH
// ==============================

const searchInput =
document.getElementById("searchOrder");

searchInput.addEventListener("keyup",()=>{

    const searchValue =
    searchInput.value.toLowerCase();

    const rows =
    document.querySelectorAll(
        "#orders-body tr"
    );

    rows.forEach(row=>{

        const text =
        row.innerText.toLowerCase();

        row.style.display =
        text.includes(searchValue)
        ? ""
        : "none";
    });

});




// ==============================
// SAMPLE DATA STORAGE
// ==============================

let orders =
JSON.parse(
localStorage.getItem("orders")
) || [];



// ==============================
// SAVE ORDERS
// ==============================

function saveOrders(){

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );
}



// ==============================
// RENDER ORDERS
// ==============================

function renderOrders(){

    const tbody =
    document.getElementById("orders-body");

    tbody.innerHTML = "";

    orders.forEach((order,index)=>{

        const row = document.createElement("tr");

        row.innerHTML = `

        <td>${order.product}</td>
        <td>${order.number}</td>

        <td>

        <select
        class="paymentSelect"
        data-id="${index}"
        >

        <option value="Due"
        ${order.payment === "Due" ? "selected" : ""}
        >
        Due
        </option>

        <option value="Paid"
        ${order.payment === "Paid" ? "selected" : ""}
        >
        Paid
        </option>

        </select>

        </td>

        <td>

        <select
        class="statusSelect"
        data-id="${index}"
        >

        <option value="Pending"
        ${order.status === "Pending" ? "selected" : ""}
        >
        Pending
        </option>

        <option value="Processing"
        ${order.status === "Processing" ? "selected" : ""}
        >
        Processing
        </option>

        <option value="Completed"
        ${order.status === "Completed" ? "selected" : ""}
        >
        Completed
        </option>

        </select>

        </td>

            <button
            class="deleteBtn"
            data-id="${index}"
            style="
            background:red;
            color:white;
            padding:6px 10px;
            border-radius:5px;
            cursor:pointer;
            ">
            Delete
            </button>

        </td>

        `;

        tbody.appendChild(row);

    });

}

renderOrders();




// ==============================
// DELETE ORDER
// ==============================

document.addEventListener("click",(e)=>{

    if(
        e.target.classList.contains(
            "deleteBtn"
        )
    ){

        const id =
        e.target.dataset.id;

        const deletedProduct =
        orders[id].product;

        orders.splice(id,1);

        addUpdate(
            "Admin",
            `deleted order for "${deletedProduct}"`,
            "images/photo4.jpg"
        );

        saveOrders();

        renderOrders();

    }

});

// ====================================
//   CHANGE 
// ====================================

document.addEventListener("change",(e)=>{

    // Payment Update

    if(
        e.target.classList.contains(
            "paymentSelect"
        )
    ){

        const id =
        e.target.dataset.id;

        orders[id].payment =
        e.target.value;

        saveOrders();

        addUpdate(
            "Admin",
            `updated payment to ${e.target.value}`,
            "images/photo4.jpg"
        );
    }

    // Status Update

    if(
        e.target.classList.contains(
            "statusSelect"
        )
    ){

        const id =
        e.target.dataset.id;

        orders[id].status =
        e.target.value;

        saveOrders();

        addUpdate(
            "Admin",
            `changed status to ${e.target.value}`,
            "images/photo4.jpg"
        );
    }

});

// ==============================
// ADD PRODUCT BUTTON
// ==============================

const addProductBtn =
document.querySelector(".add-product");

addProductBtn.addEventListener("click",()=>{

    const product =
    prompt("Enter Product Name");

    if(!product) return;

    const number =
    Math.floor(
        Math.random()*100000
    );

    const payment = "Due";
    
    const status = "Pending";

    orders.push({

        product,
        number,
        payment,
        status

    });

    saveOrders();

    renderOrders();

    addUpdate(
        "Admin",
        `added product "${product}"`,
        "images/photo4.jpg"
    );

    alert("Product Added Successfully");

});




