requireLogin();

document.addEventListener("DOMContentLoaded", displayCart);

function displayCart() {
    let cartContent = document.getElementById("cartContent");
    let totalPrice = document.getElementById("totalPrice");
    let cart = getCart();

    if (cart.length === 0) {
        cartContent.innerHTML = `<p class="message">Your cart is empty. <a href="../home/index.html" style="color:white">Start shopping</a></p>`;
        totalPrice.innerHTML = "";
        return;
    }

    let output = "";
    let totalBill = 0;

    cart.forEach((item) => {
        // price of this row = price x quantity
        totalBill += toRupees(item.price) * item.quantity;

        output += `
        <div class="cart-item">
            <img src="${item.thumbnail}" alt="${item.title}">

            <div class="middle">
                <h2>${item.title}</h2>
                <p><b>Availability:</b> ${item.availabilityStatus}</p>
                <p><b>Category:</b> ${item.category}</p>
                <p><b>Return Policy:</b> ${item.returnPolicy}</p>
                <p><b>Shipping Information:</b> ${item.shippingInformation}</p>
                <p><b>Warranty:</b> ${item.warrantyInformation}</p>
                <p><b>Price:</b> ${formatPrice(item.price)}</p>
            </div>

            <div class="actions">
                <div class="qty">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="btn btn-red" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>`;
    });

    cartContent.innerHTML = output;
    totalPrice.innerHTML = `<h1 class="totalAmount">Total Amount: ₹${totalBill.toLocaleString("en-IN")}</h1>`;
}

// change = +1 or -1
function changeQuantity(id, change) {
    let cart = getCart();
    let item = cart.find((i) => i.id === id);

    if (item) {
        let newQuantity = item.quantity + change;
        // keep quantity between 1 and the available stock
        if (newQuantity >= 1 && newQuantity <= item.stock) {
            item.quantity = newQuantity;
            saveCart(cart);
            displayCart();
        }
    }
}

function removeFromCart(id) {
    let cart = getCart().filter((i) => i.id !== id);
    saveCart(cart);
    displayCart();
}
