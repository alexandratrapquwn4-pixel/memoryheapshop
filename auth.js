// ===============================
// РЕГИСТРАЦИЯ
// ===============================

const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("register-name").value;
        const email = document.getElementById("register-email").value;
        const password = document.getElementById("register-password").value;

        const user = { name, email, password };

        // Сохраняем текущего пользователя
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("loggedIn", "true");

        // --- СОХРАНЕНИЕ В СПИСОК ДЛЯ АДМИНКИ ---
        let allUsers = JSON.parse(localStorage.getItem("users")) || [];
        allUsers.push({
            id: allUsers.length + 1,
            name: name,
            email: email,
            date: new Date().toLocaleDateString('ru-RU')
        });
        localStorage.setItem("users", JSON.stringify(allUsers));
        // ---------------------------------------

        // --- ОТПРАВКА ПИСЬМА ЧЕРЕЗ WEB3FORMS ---
        const formData = {
            access_key: "a5c5d294-1c10-4a08-b28f-c20983daf67e",
            subject: "Новая регистрация на MemoryHeapShop",
            from_name: "MemoryHeapShop",
            Имя: name,
            Email_пользователя: email,
            Сообщение: "Вы успешно зарегистрировались на нашем сайте!"
        };

        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: JSON.stringify(formData)
        }).then(function() {
            alert("Аккаунт успешно создан! Проверьте почту.");
            window.location.href = "account.html";
        }).catch(function() {
            alert("Аккаунт создан, но письмо не отправилось.");
            window.location.href = "account.html";
        });
        // ---------------------------------------
    });
}


// ===============================
// ВХОД
// ===============================

const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (!savedUser) {
            alert("Аккаунт не найден. Сначала зарегистрируйтесь.");
            return;
        }

        if (email === savedUser.email && password === savedUser.password) {
            localStorage.setItem("loggedIn", "true");
            alert("Вы успешно вошли!");
            window.location.href = "account.html";
        } else {
            alert("Неверный email или пароль.");
        }
    });
}


// ===============================
// ВЫХОД
// ===============================

function logout() {
    localStorage.removeItem("loggedIn");
    alert("Вы вышли из аккаунта.");
    window.location.href = "index.html";
}