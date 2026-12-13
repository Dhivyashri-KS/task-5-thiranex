import { products } from "./products.js";

import {
    addToCart,
    removeFromCart,
    displayCart,
    updateCartCount
} from "./cart.js";

import { initRouter } from "./router.js";

function displayProducts(filteredProducts = products) {
    const productList = document.getElementById("product-list");

    productList.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <h3>${product.emoji} ${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: ₹${product.price}</p>
            <button data-add="${product.id}">
                Add to Cart
            </button>
        </div>
    `).join("");

    if (filteredProducts.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
    }
}

// Handle product and cart buttons
document.addEventListener("click", function(event) {

    const addButton = event.target.closest("[data-add]");
    const removeButton = event.target.closest("[data-remove]");

    if (addButton) {
        const productId = Number(addButton.dataset.add);

        const product = products.find(
            item => item.id === productId
        );

        if (product) {
            addToCart(product);
        }
    }

    if (removeButton) {
        removeFromCart(Number(removeButton.dataset.remove));
    }

});

// Initialize application
displayProducts();
// Search and category filtering
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category-filter");

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);
displayCart();
updateCartCount();
initRouter();

console.log("ShopEase application started successfully!");