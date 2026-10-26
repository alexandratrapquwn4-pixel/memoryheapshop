document.addEventListener("DOMContentLoaded", function () {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (cartItems) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let total = 0;

        if (cart.length === 0) {
            cartItems.innerHTML = "<p>Корзина пока пуста.</p>";
        } else {
            cart.forEach(function (product, index) {
                let fullProduct = product;

                if (product.id) {
                    fullProduct = products.find(item => item.id === product.id) || product;
                }

                total += fullProduct.price * product.quantity;

                const item = document.createElement("div");
                item.className = "cart-item";
                item.innerHTML = `
                    <img src="${fullProduct.image}" alt="${fullProduct.name}">
                    <div>
                        <h3>${fullProduct.name}</h3>
                        <p>Цена: ${fullProduct.price.toLocaleString('ru-RU')} ₽</p>
                        <p>Количество: ${product.quantity}</p>
                        <button class="remove-item" data-index="${index}">Удалить</button>
                    </div>
                `;

                cartItems.appendChild(item);
            });
        }

        cartTotal.textContent = total.toLocaleString('ru-RU');

        const removeButtons = document.querySelectorAll(".remove-item");

        removeButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                const index = Number(button.dataset.index);
                cart.splice(index, 1);
                localStorage.setItem("cart", JSON.stringify(cart));
                location.reload();
            });
        });
    }
});

function checkout() {
    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn === "true") {
        window.location.href = "checkout.html";
    } else {
        alert("Для оформления заказа необходимо зарегистрироваться или войти в аккаунт.");
        window.location.href = "login.html";
    }
}