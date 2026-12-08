# Qmart – Simple E-Commerce Website

A front-end shopping website built with **HTML, CSS and Plain JavaScript**.
Products come from the free [DummyJSON](https://dummyjson.com/products) API, and
users, login state and the cart are stored in the browser's `localStorage`
(no backend needed).

## Features

- Register with validation (name, 10-digit mobile, email, password ≥ 6 characters)
- Login / logout, with pages protected so you must log in first
- Product listing fetched from an API, with loading and error messages
- Search by product name, brand or category
- Product details page with description, stock and customer reviews
- Cart with quantity (+ / −), remove button, live cart count and total amount in ₹
- Out-of-stock and maximum-stock handling when adding to cart

## Screenshots

> Screenshots use sample products so they work offline; the real site shows DummyJSON products and images.

### Register
![Register](screenshots/register.png)

### Login
![Login](screenshots/login.png)

### Home
![Home](screenshots/home.png)

### Product details
![Details](screenshots/details.png)

### Cart
![Cart](screenshots/cart.png)

## Project structure

```
Qmart/
├── index.html            # redirects to the login page
├── shared/
│   ├── style.css         # navbar, buttons (used by home, details, cart)
│   └── common.js         # price format, login check, cart helpers
├── register/             # register page
├── login/                # login page
├── home/                 # product list + search
├── productDetails/       # single product page (details.html?id=5)
├── cart/                 # cart page
└── screenshots/
```

## How to run

1. Clone the repository
   ```bash
   git clone https://github.com/chinthalarakesh-03/Qmart-E-Commerce-Website.git
   ```
2. Open the folder in VS Code and start it with the **Live Server** extension
   (or run `python -m http.server` and open `http://localhost:8000`).
3. Register a new account, log in and start shopping.

An internet connection is needed to load products from the API.

## How it works (short version)

| Part            | What happens |
|-----------------|--------------|
| Register        | Validates the form and saves the user in `localStorage` (`userData`). |
| Login           | Compares email and password with `userData`, then sets `loggedIn = "true"`. |
| Page protection | `requireLogin()` in `common.js` redirects to login if `loggedIn` is not set. |
| Home            | `fetch()` gets the products, saves them as `allproducts`, and builds one card per product. |
| Search          | Filters the products array on every key press. |
| Details         | Reads `?id=` from the URL, finds the product, then shows it with reviews. |
| Cart            | Stored as an array in `localStorage` (`cart`). Adding the same product again increases `quantity`, up to the available stock. |
| Price           | API prices are in dollars, so `toRupees()` multiplies by 90 (`USD_TO_INR`). |

## Limitations

- This is a learning project: passwords are stored as plain text in `localStorage`.
  A real site must use a backend and hashed passwords.
- There is no checkout or payment.
- Data stays only in your browser.

## Technologies

HTML5 · CSS3 · JavaScript (ES6) · DummyJSON API · localStorage
