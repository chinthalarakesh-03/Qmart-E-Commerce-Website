requireLogin();

let box = document.getElementById("productDetails");

// The home page links here like details.html?id=5
let productId = new URLSearchParams(window.location.search).get("id");

if (!productId) {
    box.innerHTML = `<p class="message">Product not found!</p>`;
} else {
    findProduct(Number(productId));
}

// Look in the saved products first, if not there ask the API
function findProduct(id) {
    let saved = JSON.parse(localStorage.getItem("allproducts")) || [];
    let product = saved.find((p) => p.id === id);

    if (product) {
        showProduct(product);
        return;
    }

    fetch(`https://dummyjson.com/products/${id}`)
        .then((res) => {
            if (!res.ok) {
                throw new Error("Not found");
            }
            return res.json();
        })
        .then((p) => showProduct(p))
        .catch(() => {
            box.innerHTML = `<p class="message">Product not available!</p>`;
        });
}

function showProduct(p) {
    let reviews = p.reviews || [];

    box.innerHTML = `
        <div class="product-box">
            <img src="${p.thumbnail}" alt="${p.title}">

            <div class="info">
                <h1>${p.title}</h1>
                <p><b>Brand:</b> ${p.brand || "N/A"}</p>
                <p><b>Category:</b> ${p.category}</p>
                <p><b>Description:</b> ${p.description}</p>
                <p><b>Price:</b> ${formatPrice(p.price)}</p>
                <p><b>Stock:</b> ${p.stock}</p>

                <p id="addMessage"></p>
                <div class="buttons">
                    <button class="btn btn-blue" id="addBtn">Add to cart</button>
                    <a class="btn btn-red" href="../home/index.html">Back to Home</a>
                </div>
            </div>
        </div>

        <h2 class="reviews-title">Customer Reviews</h2>
        ${reviews.map((r) => `
            <div class="review">
                <h4>${r.reviewerName}</h4>
                <p>⭐ ${r.rating}/5</p>
                <p>${r.comment}</p>
            </div>`).join("")}
    `;

    document.getElementById("addBtn").addEventListener("click", () => {
        let result = addToCart(p);
        let message = document.getElementById("addMessage");
        if (result === "out") {
            message.textContent = "Sorry, this product is out of stock.";
        } else if (result === "max") {
            message.textContent = "You already added all available stock.";
        } else {
            message.textContent = "Added to cart ✔";
        }
        setTimeout(() => { message.textContent = ""; }, 2000);
    });
}
