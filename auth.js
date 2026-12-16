// ===============================
// РЕГИСТРАЦИЯ (ЧЕРЕЗ SUPABASE)
// ===============================
const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("register-name").value;
        const email = document.getElementById("register-email").value;
        const password = document.getElementById("register-password").value;

        // Отправляем в Supabase
        const { data, error } = await supabase
            .from('users')
            .insert([{ name: name, email: email, password: password }]);

        if (error) {
            alert("Ошибка при регистрации: " + error.message);
            return;
        }

        // Сохраняем локально, чтобы сайт "помнил" пользователя
        const user = { name, email, password };
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("loggedIn", "true");

        // --- ОТПРАВКА ПИСЬМА ЧЕРЕЗ WEB3FORMS ---
        const formData = {
            access_key: "a5c5d294-1c10-4a08-b28f-c20983daf67e",
            subject: "Новая регистрация на MemoryHeapShop",
            from_name: "MemoryHeapShop",
            Имя: name,
            Email_пользователя: email
        };

        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(formData)
        });

        alert("Аккаунт успешно создан! Проверьте почту.");
        window.location.href = "account.html";
    });
}

// ===============================
// ВХОД (ЧЕРЕЗ SUPABASE)
// ===============================
const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;

        // Ищем пользователя в базе
        const { data: users, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .eq('password', password);

        if (error) {
            alert("Ошибка сервера: " + error.message);
            return;
        }

        if (users.length === 0) {
            alert("Неверный email или пароль.");
            return;
        }

        // Сохраняем локально
        localStorage.setItem("user", JSON.stringify(users[0]));
        localStorage.setItem("loggedIn", "true");
        
        alert("Вы успешно вошли!");
        window.location.href = "account.html";
    });
}

function logout() {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("user");
    alert("Вы вышли из аккаунта.");
    window.location.href = "index.html";
}