const productsContainer = document.getElementById("products-container");
const filterButtons = document.querySelectorAll(".filter-button");

const urlParams = new URLSearchParams(window.location.search);
const urlCategory = urlParams.get("category");

let activeCategory = urlCategory || "all";

function displayProducts(category = "all") {
    productsContainer.innerHTML = "";

    let filteredProducts = products;

    if (category !== "all") {
        filteredProducts = products.filter(
            product => product.category === category
        );
    }

    filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.dataset.name = product.name;
        card.dataset.price = product.price;
        card.dataset.image = product.image;

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <p class="product-brand">${product.brand}</p>
                <h3>${product.name}</h3>
                <p class="product-price">${product.price.toLocaleString('ru-RU')} ₽</p>
                <div class="product-actions">
                    <a href="product.html?id=${product.id}" class="main-button">Подробнее</a>
                    <button class="like-button" onclick="addToFavorites(${product.id}, this)">♡</button>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Добавить в корзину</button>
            </div>
        `;

        productsContainer.appendChild(card);
    });
}

filterButtons.forEach(button => {
    if (button.dataset.category === activeCategory) {
        button.classList.add("active");
    } else {
        button.classList.remove("active");
    }
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.category;
        displayProducts(category);

        const url = new URL(window.location);
        url.searchParams.set("category", category);
        window.history.pushState({}, "", url);
    });
});

function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Товар добавлен в корзину!");
}

function addToFavorites(productId, button) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (!favorites.includes(productId)) {
        favorites.push(productId);
        localStorage.setItem("favorites", JSON.stringify(favorites));

        button.textContent = "♥";
        button.classList.add("liked");

        alert("Товар добавлен в избранное!");
    } else {
        favorites = favorites.filter(id => id !== productId);
        localStorage.setItem("favorites", JSON.stringify(favorites));

        button.textContent = "♡";
        button.classList.remove("liked");

        alert("Товар удалён из избранного!");
    }
}

displayProducts(activeCategory);