const db = supabase.createClient('https://mklwxiamfuszwnwzkfdb.supabase.co', 'sb_publishable_6JREzdnOZBnX22FBjgn74A_eP8lMnZ5');

function showTab(tabName) {
    document.querySelectorAll('.admin-section').forEach(sec => sec.style.display = 'none');
    document.querySelectorAll('.admin-nav button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabName + '-tab').style.display = 'block';
    event.target.classList.add('active');
    
    const titles = { 'orders': 'Заказы', 'users': 'Пользователи' };
    document.querySelector('.admin-header h2').textContent = titles[tabName] || '';
}

// Загрузка данных
document.addEventListener("DOMContentLoaded", async function () {
    // 1. Загружаем пользователей
    const { data: users, error: usersError } = await db
        .from('users')
        .select('*')
        .order('id', { ascending: false });

    if (usersError) {
        console.error("Ошибка загрузки пользователей:", usersError);
    } else {
        renderUsers(users);
    }

    // 2. Загружаем заказы
    const { data: orders, error: ordersError } = await db
        .from('orders')
        .select('*')
        .order('id', { ascending: false });

    if (ordersError) {
        console.error("Ошибка загрузки заказов:", ordersError);
    } else {
        renderOrders(orders);
    }
});

function renderOrders(orders) {
    const tbody = document.querySelector("#orders-table tbody");
    tbody.innerHTML = "";
    
    if (orders.length === 0) {
        tbody.innerHTML = "<tr><td colspan='6'>Заказов пока нет</td></tr>";
        return;
    }

    orders.forEach(order => {
        const date = new Date(order.created_at).toLocaleDateString('ru-RU');
        const statusClass = order.status === 'Новый' ? 'status-new' : 'status-done';
        
        tbody.innerHTML += `
            <tr>
                <td>#${order.id}</td>
                <td>${order.user_email}</td>
                <td>${order.items_count} шт.</td>
                <td>${Number(order.total).toLocaleString('ru-RU')} ₽</td>
                <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                <td>${date}</td>
            </tr>
        `;
    });
}

function renderUsers(users) {
    const tbody = document.querySelector("#users-table tbody");
    tbody.innerHTML = "";
    
    if (users.length === 0) {
        tbody.innerHTML = "<tr><td colspan='4'>Пользователей пока нет</td></tr>";
        return;
    }

    users.forEach(user => {
        const date = new Date(user.created_at).toLocaleDateString('ru-RU');
        tbody.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${date}</td>
            </tr>
        `;
    });
}