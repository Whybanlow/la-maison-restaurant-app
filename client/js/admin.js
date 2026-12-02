const API = '/api/admin';

const token = localStorage.getItem('accessToken');
const savedUser = JSON.parse(localStorage.getItem('user') || 'null');

const sections = document.querySelectorAll('.admin-section');
const navItems = document.querySelectorAll('.nav-item');

const dishForm = document.getElementById('dishForm');
const categoryForm = document.getElementById('categoryForm');

let categories = [];
let dishes = [];
let orders = [];

const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
};

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[char]);
}

async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            ...headers,
            ...options.headers
        }
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || 'Ошибка выполнения запроса');
    }

    return data;
}

function getArray(data, key) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data[key])) return data[key];
    return [];
}

function showMessage(error) {
    alert(error.message || 'Произошла ошибка');
}

function showSection(sectionId) {
    sections.forEach(section => {
        section.classList.toggle('active', section.id === sectionId);
    });

    navItems.forEach(button => {
        button.classList.toggle(
            'active',
            button.dataset.section === sectionId
        );
    });

    const titles = {
        dashboard: 'Обзор',
        dishes: 'Блюда',
        categories: 'Категории',
        orders: 'Заказы'
    };

    document.getElementById('pageTitle').textContent =
        titles[sectionId] || 'Панель';
}

navItems.forEach(button => {
    button.addEventListener('click', () => {
        const section = button.dataset.section;
        showSection(section);

        if (section === 'dishes') loadDishes();
        if (section === 'categories') loadCategories();
        if (section === 'orders') loadOrders();
    });
});

document.getElementById('logoutButton').addEventListener('click', () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    window.location.href = '/login.html';
});

// Проверка администратора

async function checkAdmin() {
    if (!token || !savedUser || savedUser.role !== 'ADMIN') {
        window.location.href = '/login.html';
        return false;
    }

    try {
        const data = await request('/api/auth/me');
        const user = data.user;

        if (!user || user.role !== 'ADMIN') {
            throw new Error('Нет прав администратора');
        }

        document.getElementById('adminName').textContent = user.name;
        return true;

    } catch (error) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        window.location.href = '/login.html';
        return false;
    }
}

// Категории

async function loadCategories() {
    try {
        const data = await request(`${API}/categories`);
        categories = getArray(data, 'categories');

        renderCategories();
        updateCategorySelect();
        updateStats();

    } catch (error) {
        showMessage(error);
    }
}

function renderCategories() {
    const container = document.getElementById('categoriesList');

    if (!categories.length) {
        container.innerHTML = '<p class="empty-message">Категорий пока нет</p>';
        return;
    }

    container.innerHTML = categories.map(category => `
        <div class="admin-item">
            <div>
                <h3>${escapeHTML(category.name)}</h3>
                <p>ID категории: ${category.id}</p>
            </div>
        </div>
    `).join('');
}

function updateCategorySelect() {
    const select = document.getElementById('dishCategory');

    select.innerHTML = categories.map(category => `
        <option value="${category.id}">
            ${escapeHTML(category.name)}
        </option>
    `).join('');
}

categoryForm.addEventListener('submit', async event => {
    event.preventDefault();

    const name = document.getElementById('categoryName').value.trim();

    if (!name) return;

    try {
        await request(`${API}/categories`, {
            method: 'POST',
            body: JSON.stringify({ name })
        });

        categoryForm.reset();
        await loadCategories();

    } catch (error) {
        showMessage(error);
    }
});

// Блюда

async function loadDishes() {
    try {
        const data = await request(`${API}/dishes`);
        dishes = getArray(data, 'dishes');

        renderDishes();
        updateStats();

    } catch (error) {
        showMessage(error);
    }
}

function renderDishes() {
    const container = document.getElementById('dishesList');

    if (!dishes.length) {
        container.innerHTML = '<p class="empty-message">Блюд пока нет</p>';
        return;
    }

    container.innerHTML = dishes.map(dish => `
        <div class="admin-item">
            <div>
                <h3>${escapeHTML(dish.name)}</h3>
                <p>${escapeHTML(dish.category?.name || 'Без категории')}</p>
                <p>${Number(dish.price).toLocaleString('ru-RU')} ₸</p>
                <p>${dish.isAvailable ? 'Доступно' : 'Нет в наличии'}</p>
            </div>

            <div class="item-actions">
                <button data-edit-dish="${dish.id}">Изменить</button>
                <button class="delete-button" data-delete-dish="${dish.id}">
                    Удалить
                </button>
            </div>
        </div>
    `).join('');
}

document.getElementById('showDishForm').addEventListener('click', () => {
    dishForm.reset();
    document.getElementById('dishId').value = '';
    document.getElementById('dishAvailable').checked = true;
    document.getElementById('dishFormTitle').textContent = 'Новое блюдо';
    dishForm.classList.remove('hidden');
});

document.getElementById('cancelDishForm').addEventListener('click', () => {
    dishForm.classList.add('hidden');
});

dishForm.addEventListener('submit', async event => {
    event.preventDefault();

    const id = document.getElementById('dishId').value;

    const dish = {
        name: document.getElementById('dishName').value.trim(),
        description: document.getElementById('dishDescription').value.trim(),
        price: Number(document.getElementById('dishPrice').value),
        image: document.getElementById('dishImage').value.trim(),
        categoryId: Number(document.getElementById('dishCategory').value),
        isAvailable: document.getElementById('dishAvailable').checked
    };

    try {
        await request(
            id ? `${API}/dishes/${id}` : `${API}/dishes`,
            {
                method: id ? 'PUT' : 'POST',
                body: JSON.stringify(dish)
            }
        );

        dishForm.reset();
        dishForm.classList.add('hidden');

        await loadDishes();

    } catch (error) {
        showMessage(error);
    }
});

document.getElementById('dishesList').addEventListener('click', async event => {
    const editButton = event.target.closest('[data-edit-dish]');
    const deleteButton = event.target.closest('[data-delete-dish]');

    if (editButton) {
        const dish = dishes.find(item =>
            item.id === Number(editButton.dataset.editDish)
        );

        if (!dish) return;

        document.getElementById('dishId').value = dish.id;
        document.getElementById('dishName').value = dish.name;
        document.getElementById('dishDescription').value = dish.description;
        document.getElementById('dishPrice').value = dish.price;
        document.getElementById('dishImage').value = dish.image || '';
        document.getElementById('dishCategory').value = dish.categoryId;
        document.getElementById('dishAvailable').checked = dish.isAvailable;

        document.getElementById('dishFormTitle').textContent = 'Изменить блюдо';
        dishForm.classList.remove('hidden');
        dishForm.scrollIntoView({ behavior: 'smooth' });
    }

    if (deleteButton) {
        const id = deleteButton.dataset.deleteDish;

        if (!confirm('Удалить это блюдо?')) return;

        try {
            await request(`${API}/dishes/${id}`, {
                method: 'DELETE'
            });

            await loadDishes();

        } catch (error) {
            showMessage(error);
        }
    }
});

// Заказы

async function loadOrders() {
    try {
        const data = await request(`${API}/orders`);
        orders = getArray(data, 'orders');

        renderOrders();
        updateStats();

    } catch (error) {
        showMessage(error);
    }
}

function renderOrders() {
    const container = document.getElementById('ordersList');

    if (!orders.length) {
        container.innerHTML = '<p class="empty-message">Заказов пока нет</p>';
        return;
    }

    const statuses = [
        'PENDING',
        'CONFIRMED',
        'PREPARING',
        'READY',
        'COMPLETED',
        'CANCELLED'
    ];

    const statusNames = {
        PENDING: 'Ожидает',
        CONFIRMED: 'Подтверждён',
        PREPARING: 'Готовится',
        READY: 'Готов',
        COMPLETED: 'Завершён',
        CANCELLED: 'Отменён'
    };

    container.innerHTML = orders.map(order => `
        <div class="admin-item">
            <div>
                <h3>Заказ №${order.id}</h3>
                <p>Клиент: ${escapeHTML(order.user?.name || 'Неизвестно')}</p>
                <p>Email: ${escapeHTML(order.user?.email || '—')}</p>
                <p>Сумма: ${Number(order.total).toLocaleString('ru-RU')} ₸</p>
                <p>Дата: ${new Date(order.createdAt).toLocaleString('ru-RU')}</p>
                <p>Статус: ${statusNames[order.status] || order.status}</p>
                <p>Состав: ${(order.items || []).map(item =>
                    `${escapeHTML(item.dish?.name || 'Блюдо')} × ${item.quantity}`
                ).join(', ') || 'Нет позиций'}</p>
            </div>

            <div class="item-actions">
                <select class="status-select" data-order-status="${order.id}">
                    ${statuses.map(status => `
                        <option value="${status}" ${order.status === status ? 'selected' : ''}>
                            ${statusNames[status]}
                        </option>
                    `).join('')}
                </select>
            </div>
        </div>
    `).join('');
}

document.getElementById('ordersList').addEventListener('change', async event => {
    const select = event.target.closest('[data-order-status]');

    if (!select) return;

    const id = select.dataset.orderStatus;

    try {
        await request(`${API}/orders/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({
                status: select.value
            })
        });

        await loadOrders();

    } catch (error) {
        showMessage(error);
    }
});

document.getElementById('refreshOrders').addEventListener('click', loadOrders);

// Статистика

function updateStats() {
    document.getElementById('dishCount').textContent = dishes.length;
    document.getElementById('categoryCount').textContent = categories.length;
    document.getElementById('orderCount').textContent = orders.length;
}

// Запуск панели

async function initAdmin() {
    const authorized = await checkAdmin();

    if (!authorized) return;

    await loadCategories();
    await loadDishes();
    await loadOrders();

    updateStats();
}

initAdmin();
