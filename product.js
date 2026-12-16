const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

const product = products.find(item => item.id === productId);
const container = document.getElementById("product-detail");

if (!product) {
    container.innerHTML = `<h1>Товар не найден</h1>`;
} else {
    container.innerHTML = `
        <div class="product-detail-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-detail-info">
            <p class="brand">${product.brand}</p>
            <h1>${product.name}</h1>
            <p class="detail-price">${product.price.toLocaleString('ru-RU')} ₽</p>
            <p class="detail-description">${product.description}</p>

            <div class="detail-row">
                <span class="detail-label">Размер:</span>
                <span>${product.size}</span>
            </div>

            <div class="detail-row">
                <span class="detail-label">Стиль:</span>
                <span>${product.category}</span>
            </div>

            ${product.measurements ? `
                <div class="measurements">
                    <p class="measurements-title">Замеры</p>
                    ${Object.entries(product.measurements).map(([name, value]) => `
                        <div class="measure-row">
                            <span>${name}</span>
                            <span>${value}</span>
                        </div>
                    `).join('')}
                    <p class="measurements-note">Замеры сняты с вещи в расправленном виде. Сравни с похожей вещью из своего гардероба.</p>
                </div>
            ` : ''}

            <button class="main-button" onclick="addProductToCart(${product.id})">
                Добавить в корзину
            </button>
        </div>
    `;
}

function addProductToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Товар добавлен в корзину!");
}