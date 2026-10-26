// Функция переключения вкладок
function showTab(tabName) {
    document.querySelectorAll('.admin-section').forEach(sec => sec.style.display = 'none');
    document.querySelectorAll('.admin-nav button').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabName + '-tab').style.display = 'block';
    event.target.classList.add('active');
    
    // Меняем заголовок
    const titles = { 'orders': 'Заказы', 'users': 'Пользователи' };
    document.querySelector('.admin-header h2').textContent = titles[tabName] || '';
}

// Загрузка данных
document.addEventListener("DOMContentLoaded", function () {
    // В реальном проекте здесь был бы fetch('/api/orders')
    // А пока берем из localStorage
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Если пусто, добавим тестовые данные для наглядности
    if (orders.length === 0) {
        orders = [
            { id: 1048, name: "Анастасия К.", items: 3, total: 8970, status: "Новый", date: "30.04.2026" },
            { id: 1047, name: "Екатерина П.", items: 2, total: 5900, status: "В обработке", date: "29.04.2026" },
            { id: 1046, name: "Софья Г.", items: 4, total: 12480, status: "Новый", date: "29.04.2026" }
        ];
        localStorage.setItem("orders", JSON.stringify(orders));
    }
    if (users.length === 0) {
        users = [
            { id: 1, name: "Александра", email: "admin@memoryheapshop.ru", date: "01.01.2026" },
            { id: 2, name: "Анастасия К.", email: "anastasia@mail.ru", date: "30.04.2026" }
        ];
        localStorage.setItem("users", JSON.stringify(users));
    }

    renderOrders(orders);
    renderUsers(users);
});

function renderOrders(orders) {
    const tbody = document.querySelector("#orders-table tbody");
    tbody.innerHTML = "";
    
    orders.reverse().forEach(order => {
        const statusClass = order.status === 'Новый' ? 'status-new' : 
                            order.status === 'В обработке' ? 'status-process' : 'status-done';
        
        tbody.innerHTML += `
            <tr>
                <td>#${order.id}</td>
                <td>${order.name}<br><small>${order.email || 'email@mail.ru'}</small></td>
                <td>${order.items} шт.</td>
                <td>${order.total.toLocaleString('ru-RU')} ₽</td>
                <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                <td>${order.date}</td>
            </tr>
        `;
    });
}

function renderUsers(users) {
    const tbody = document.querySelector("#users-table tbody");
    tbody.innerHTML = "";
    
    users.forEach(user => {
        tbody.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.date || 'Неизвестно'}</td>
            </tr>
        `;
    });
}