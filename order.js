const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const confirmBtn = document.getElementById("confirm-order");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function calculateTotal() {

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    totalPrice.innerHTML = total + " جنيه";

}

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>السلة فارغة</p>";

        totalPrice.innerHTML = "0 جنيه";

        return;

    }

    cart.forEach((item, index) => {

        cartItems.innerHTML += `

        <div class="cart-item">

            <div>

                <h3>${item.name}</h3>

                <p>${item.price} جنيه</p>

            </div>

            <div class="quantity">

                <button onclick="decrease(${index})">-</button>

                <span>${item.quantity}</span>

                <button onclick="increase(${index})">+</button>

            </div>

            <button onclick="removeItem(${index})">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

    });

    calculateTotal();

}

function increase(index) {

    cart[index].quantity++;

    saveCart();

    displayCart();

}

function decrease(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index,1);

    }

    saveCart();

    displayCart();

}

function removeItem(index){

    cart.splice(index,1);

    saveCart();

    displayCart();

}

confirmBtn.addEventListener("click", () => {

    if(cart.length===0){

        alert("السلة فارغة");

        return;

    }

    alert("✅ تم تأكيد الطلب بنجاح");

    cart=[];

    saveCart();

    displayCart();

});

document.addEventListener("cart:updated", () => {

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    displayCart();

});

displayCart();