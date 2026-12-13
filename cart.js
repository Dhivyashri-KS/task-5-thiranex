let cart = JSON.parse(localStorage.getItem("shopease-cart")) || [];

export function addToCart(product) {
    cart.push(product);
    saveCart();
    displayCart();
    alert(product.name + " added to cart!");
}

export function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
    updateCartCount();
}

function saveCart() {
    localStorage.setItem("shopease-cart", JSON.stringify(cart));
}

export function displayCart() {
    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <div class="product-card">
            <h3>${item.emoji} ${item.name}</h3>
            <p>Price: ₹${item.price}</p>
            <button data-remove="${index}">Remove</button>
        </div>
    `).join("");

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    cartItems.innerHTML += `<h3>Total: ₹${total}</h3>`;
}

export function getCartCount() {
    return cart.length;
}

export function updateCartCount() {
    const countElement = document.getElementById("cart-count");

    if (countElement) {
        countElement.textContent = getCartCount();
    }
}
