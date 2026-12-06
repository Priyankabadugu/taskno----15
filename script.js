
const products = [
    { id: 1, name: "Wireless Headphones", price: 1499 },
    { id: 2, name: "Smart Watch", price: 2499 },
    { id: 3, name: "Sports Shoes", price: 1999 },
    { id: 4, name: "Fitness Watch", price: 1799 }
];

let cart = [];

function addToCart(id) {
    const product = products.find(p => p.id === id);

    cart.push(product);

    updateCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const totalPrice = document.getElementById("total-price");

    cartCount.textContent = cart.length;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>
                <button class="remove-btn"
                onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    totalPrice.textContent = total.toLocaleString("en-IN");
}

// Search products
document.getElementById("search").addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();

    const productCards = document.querySelectorAll(".product");

    productCards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();

        card.style.display = name.includes(searchValue)
            ? "block"
            : "none";
    });
});

updateCart();
