requireLogin();

let products = [];
let productContainer = document.getElementById("productContainer");

// ---------- 1. get products from the API ----------
function fetchingData() {
    productContainer.innerHTML = `<p class="message">Loading products...</p>`;

    fetch("https://dummyjson.com/products")
        .then((res) => {
            if (!res.ok) {
                throw new Error("Server error");
            }
            return res.json();
        })
        .then((data) => {
            products = data.products;
            // cache them so the details page can reuse them
            localStorage.setItem("allproducts", JSON.stringify(products));
            displayProducts(products);
        })
        .catch(() => {
            // API failed -> try the products saved last time
            let saved = JSON.parse(localStorage.getItem("allproducts"));
            if (saved) {
                products = saved;
                displayProducts(products);
            } else {
                productContainer.innerHTML = `<p class="message">Could not load products. Check your internet connection.</p>`;
            }
        });
}

fetchingData();

// ---------- 2. show products on the page ----------
function displayProducts(list) {
    if (list.length === 0) {
        productContainer.innerHTML = `<p class="message">No products found.</p>`;
        return;
    }

    let output = "";
    list.forEach((v) => {
        output += `
        <div class="card">
            <img src="${v.thumbnail}" alt="${v.title}">
            <h2>${v.title}</h2>

            <div class="row">
                <h2 class="rating">Rating: ${v.rating}</h2>
                <h2>${formatPrice(v.price)}</h2>
            </div>

            <div class="row">
                <h2 class="stock">Stock: ${v.stock}</h2>
                <a class="btn btn-blue" href="../productDetails/details.html?id=${v.id}">Details</a>
            </div>
        </div>`;
    });

    productContainer.innerHTML = output;
}

// ---------- 3. search ----------
document.getElementById("searchProduct").addEventListener("input", (e) => {
    let searchTerm = e.target.value.toLowerCase().trim();

    let filtered = products.filter((p) => {
        return p.title.toLowerCase().includes(searchTerm) ||
               p.category.toLowerCase().includes(searchTerm) ||
               (p.brand || "").toLowerCase().includes(searchTerm);
    });

    displayProducts(filtered);
});
