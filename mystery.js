document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".mystery-add");

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const product = {
                id: null,
                name: button.dataset.name,
                price: Number(button.dataset.price),
                image: button.dataset.image || "images/mystery-default.jpg",
                quantity: 1,
                type: "mystery"
            };

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            const existingProduct = cart.find(function (item) {
                return item.name === product.name && item.type === "mystery";
            });

            if (existingProduct) {
                existingProduct.quantity++;
            } else {
                cart.push(product);
            }

            localStorage.setItem("cart", JSON.stringify(cart));
            alert(product.name + " добавлен в корзину!");
        });
    });
});