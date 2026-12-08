// Small helper functions shared by home, product details and cart pages.

const USD_TO_INR = 90; // DummyJSON prices are in dollars, we show rupees

// 499.5 (dollars) -> 44955 (rupees)
function toRupees(usd) {
    return Math.round(usd * USD_TO_INR);
}

// 499.5 -> "₹44,955"
function formatPrice(usd) {
    return "₹" + toRupees(usd).toLocaleString("en-IN");
}

// If the user is not logged in, send them to the login page.
function requireLogin() {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "../login/login.html";
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "../login/login.html";
}

// ---------- Cart helpers ----------
// The cart is an array saved in localStorage:
// [ { id, title, thumbnail, price, stock, ..., quantity }, ... ]

function getCart() {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Returns "ok", "out" (no stock) or "max" (already added all available stock)
function addToCart(product) {
    if (product.stock <= 0) {
        return "out";
    }

    let cart = getCart();
    let existing = cart.find((item) => item.id === product.id);

    if (existing) {
        // same product again -> only increase quantity
        if (existing.quantity < product.stock) {
            existing.quantity++;
        } else {
            return "max";
        }
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            thumbnail: product.thumbnail,
            price: product.price,
            category: product.category,
            stock: product.stock,
            availabilityStatus: product.availabilityStatus,
            returnPolicy: product.returnPolicy,
            shippingInformation: product.shippingInformation,
            warrantyInformation: product.warrantyInformation,
            quantity: 1
        });
    }
    saveCart(cart);
    return "ok";
}

// Shows total number of items next to the cart link in the navbar
function updateCartCount() {
    let countElement = document.getElementById("cartCount");
    if (countElement) {
        let total = 0;
        getCart().forEach((item) => {
            total += item.quantity;
        });
        countElement.textContent = total;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    let logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", logout);
    }
});
