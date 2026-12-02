
const menuToggle = document.querySelector('#menuToggle');
const mainNav = document.querySelector('#mainNav');

menuToggle?.addEventListener('click', () => {
    mainNav?.classList.toggle('open');
});

mainNav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('open');
    });
});

// Проверка авторизации
async function updateAccountButtons() {
    const guestActions = document.getElementById('guestActions');
    const userActions = document.getElementById('userActions');
    const logoutButton = document.getElementById('logoutButton');

    if (!guestActions || !userActions) return;

    const token = localStorage.getItem('accessToken');

    if (!token) {
        guestActions.hidden = false;
        userActions.hidden = true;
        return;
    }

    try {
        const response = await fetch('/api/auth/me', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Сессия недействительна');
        }

        guestActions.hidden = true;
        userActions.hidden = false;

    } catch (error) {
        localStorage.removeItem('accessToken');
        guestActions.hidden = false;
        userActions.hidden = true;
    }

    logoutButton?.addEventListener('click', () => {
        localStorage.removeItem('accessToken');
        window.location.href = '/';
    });
}

updateAccountButtons();

// Избранные блюда
const featuredDishes = [
    {
        id: 13,
        name: "Ribeye Steak",
        price: 12500,
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800"
    },
    {
        id: 20,
        name: "Truffle Pasta",
        price: 7500,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800"
    },
    {
        id: 24,
        name: "Chocolate Fondant",
        price: 3800,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800"
    }
];

document.addEventListener("click", function(event) {
    const button = event.target.closest(".featured-add-button");

    if (!button) return;

    const id = Number(button.dataset.dishId);
    const dish = featuredDishes.find(item => item.id === id);

    if (!dish) return;

    let cart = [];

    try {
        const saved = JSON.parse(localStorage.getItem("laMaisonCart"));

        if (Array.isArray(saved)) {
            cart = saved;
        } else if (saved && Array.isArray(saved.items)) {
            cart = saved.items;
        }
    } catch {
        cart = [];
    }

    const existingItem = cart.find(item => Number(item.id) === dish.id);

    if (existingItem) {
        existingItem.quantity = Number(existingItem.quantity || existingItem.qty || 1) + 1;
        delete existingItem.qty;
    } else {
        cart.push({
            id: dish.id,
            name: dish.name,
            price: dish.price,
            image: dish.image,
            quantity: 1
        });
    }

    localStorage.setItem("laMaisonCart", JSON.stringify(cart));

    button.innerHTML = "ДОБАВЛЕНО ✓";
    button.classList.add("added");
    button.disabled = true;

    setTimeout(() => {
        button.innerHTML = 'ДОБАВИТЬ В КОРЗИНУ <span>+</span>';
        button.classList.remove("added");
        button.disabled = false;
    }, 1000);
});
