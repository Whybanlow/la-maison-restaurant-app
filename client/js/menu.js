let dishes = [
    {
        id: 1, category: "appetizers", name: "Beef Carpaccio",
        description: "Тонкие ломтики говядины, пармезан, рукола и оливковое масло.",
        price: 5900, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800"
    },
    {
        id: 2, category: "appetizers", name: "French Cheese Plate",
        description: "Ассорти французских сыров, орехи, мёд и виноград.",
        price: 6800, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800"
    },
    {
        id: 3, category: "appetizers", name: "Bruschetta",
        description: "Хрустящий хлеб, томаты, базилик и оливковое масло.",
        price: 3200, image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=800"
    },
    {
        id: 4, category: "appetizers", name: "Shrimp Cocktail",
        description: "Креветки, свежий салат и домашний коктейльный соус.",
        price: 6200, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=800"
    },
    {
        id: 5, category: "appetizers", name: "Foie Gras",
        description: "Фуа-гра, ягодный соус и тост из бриоши.",
        price: 7500, image: "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=800"
    },

    {
        id: 6, category: "salads", name: "Caesar Salad",
        description: "Курица, пармезан, салат романо и соус Цезарь.",
        price: 4200, image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800"
    },
    {
        id: 7, category: "salads", name: "Niçoise",
        description: "Тунец, яйца, зелёная фасоль, томаты и оливки.",
        price: 5600, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
    },
    {
        id: 8, category: "salads", name: "Pear & Gorgonzola",
        description: "Груша, горгонзола, орехи и салатные листья.",
        price: 4800, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
    },
    {
        id: 9, category: "salads", name: "Burrata Salad",
        description: "Буррата, томаты, базилик и бальзамический соус.",
        price: 5300, image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800"
    },

    {
        id: 10, category: "soups", name: "French Onion Soup",
        description: "Карамелизированный лук, говяжий бульон и сырная корочка.",
        price: 3900, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800"
    },
    {
        id: 11, category: "soups", name: "Creamy Mushroom Soup",
        description: "Крем-суп из шампиньонов с сливками и ароматными травами.",
        price: 4200, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
    },
    {
        id: 12, category: "soups", name: "Seafood Soup",
        description: "Насыщенный бульон, креветки, мидии и рыба.",
        price: 5900, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800"
    },

    {
        id: 13, category: "main", name: "Ribeye Steak",
        description: "Сочный рибай, розмарин и фирменный соус.",
        price: 12500, image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800"
    },
    {
        id: 14, category: "main", name: "Filet Mignon",
        description: "Говяжья вырезка с картофельным пюре.",
        price: 14500, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800"
    },
    {
        id: 15, category: "main", name: "Duck Confit",
        description: "Утиная ножка, картофель и соус из красного вина.",
        price: 11800, image: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?w=800"
    },
    {
        id: 16, category: "main", name: "Sea Bass",
        description: "Запечённый сибас, овощи и лимонный соус.",
        price: 9800, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800"
    },
    {
        id: 17, category: "main", name: "Salmon Steak",
        description: "Лосось на гриле, овощи и сливочный соус.",
        price: 10500, image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800"
    },
    {
        id: 18, category: "main", name: "Lamb Rack",
        description: "Каре ягнёнка, травы и картофель гратен.",
        price: 15900, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800"
    },
    {
        id: 19, category: "main", name: "Beef Wellington",
        description: "Говяжья вырезка в слоёном тесте с грибами.",
        price: 16900, image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800"
    },

    {
        id: 20, category: "pasta", name: "Truffle Pasta",
        description: "Паста, трюфельный соус, пармезан и сливки.",
        price: 7500, image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800"
    },
    {
        id: 21, category: "pasta", name: "Carbonara",
        description: "Паста, бекон, яйцо, пармезан и чёрный перец.",
        price: 5900, image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800"
    },
    {
        id: 22, category: "pasta", name: "Seafood Risotto",
        description: "Рис арборио, морепродукты и пармезан.",
        price: 8900, image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800"
    },

    {
        id: 23, category: "desserts", name: "Tiramisu",
        description: "Кофе, маскарпоне, какао и нежный бисквит.",
        price: 3500, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800"
    },
    {
        id: 24, category: "desserts", name: "Chocolate Fondant",
        description: "Шоколадный десерт с жидкой начинкой.",
        price: 3800, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800"
    },
    {
        id: 25, category: "desserts", name: "Crème Brûlée",
        description: "Ванильный крем с хрустящей карамельной корочкой.",
        price: 3200, image: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=800"
    },
    {
        id: 26, category: "desserts", name: "Cheesecake",
        description: "Нежный чизкейк с ягодным соусом.",
        price: 3600, image: "https://images.unsplash.com/photo-1524351199678-941a58a0d474?w=800"
    },

    {
        id: 27, category: "bar", name: "Fresh Lemonade",
        description: "Домашний лимонад, лимон, мята и лёд.",
        price: 2200, image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?w=800"
    },
    {
        id: 28, category: "bar", name: "Berry Cocktail",
        description: "Ягодный микс, фруктовый сок и лёд.",
        price: 2800, image: "https://images.unsplash.com/photo-1536935338788846-4c9a6b7f2d0?w=800"
    },
    {
        id: 29, category: "bar", name: "Cappuccino",
        description: "Эспрессо, молоко и нежная молочная пена.",
        price: 1800, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800"
    },
    {
        id: 30, category: "bar", name: "French Tea",
        description: "Ароматный чай с лимоном и сезонными добавками.",
        price: 1700, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800"
    },
    {
        id: 31, category: "bar", name: "Orange Fresh",
        description: "Свежевыжатый апельсиновый сок.",
        price: 2500,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800",
        label: "БЕЗАЛКОГОЛЬНЫЙ"
    },
    {
        id: 32, category: "bar", name: "Strawberry Lemonade",
        description: "Домашний лимонад с клубникой и мятой.",
        price: 2800,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?w=800",
        label: "БЕЗАЛКОГОЛЬНЫЙ"
    },
    {
        id: 33, category: "bar", name: "Mojito Zero",
        description: "Мята, лайм, содовая и дроблёный лёд.",
        price: 2700,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?w=800",
        label: "БЕЗАЛКОГОЛЬНЫЙ"
    },
    {
        id: 34, category: "bar", name: "Peach Iced Tea",
        description: "Холодный чай с персиком и лимоном.",
        price: 2300,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800",
        label: "БЕЗАЛКОГОЛЬНЫЙ"
    },
    {
        id: 35, category: "bar", name: "Espresso Tonic",
        description: "Эспрессо, тоник и лёд.",
        price: 2600,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800",
        label: "БЕЗАЛКОГОЛЬНЫЙ"
    },
    {
        id: 36, category: "bar", name: "Mineral Water",
        description: "Минеральная вода с газом.",
        price: 1500,
        image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800",
        label: "БЕЗАЛКОГОЛЬНЫЙ"
    },
    {
        id: 37, category: "bar", name: "French 75",
        description: "Классический коктейль на основе джина и шампанского.",
        price: 6500,
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800",
        label: "АЛКОГОЛЬНЫЙ"
    },
    {
        id: 38, category: "bar", name: "Aperol Spritz",
        description: "Апероль, игристое вино и содовая.",
        price: 5900,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?w=800",
        label: "АЛКОГОЛЬНЫЙ"
    },
    {
        id: 39, category: "bar", name: "Negroni",
        description: "Джин, красный вермут и биттер.",
        price: 6200,
        image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800",
        label: "АЛКОГОЛЬНЫЙ"
    },
    {
        id: 40, category: "bar", name: "Classic Mojito",
        description: "Ром, лайм, мята, сахар и содовая.",
        price: 5500,
        image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800",
        label: "АЛКОГОЛЬНЫЙ"
    },
    {
        id: 41, category: "bar", name: "Margarita",
        description: "Текила, апельсиновый ликёр и лайм.",
        price: 5800,
        image: "https://images.unsplash.com/photo-1556855810-ac404aa91e85?w=800",
        label: "АЛКОГОЛЬНЫЙ"
    },
    {
        id: 42, category: "bar", name: "Whiskey Sour",
        description: "Виски, лимонный сок и сахарный сироп.",
        price: 6100,
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800",
        label: "АЛКОГОЛЬНЫЙ"
    },
    {
        id: 43, category: "bar", name: "Gin Tonic",
        description: "Джин, тоник, лайм и лёд.",
        price: 5600,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?w=800",
        label: "АЛКОГОЛЬНЫЙ"
    },
    {
        id: 44, category: "bar", name: "Kir Royale",
        description: "Французский коктейль с кремом де кассис и игристым вином.",
        price: 6800,
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800",
        label: "АЛКОГОЛЬНЫЙ"
    },
    {
        id: 45, category: "bar", name: "Bordeaux Red Wine",
        description: "Красное французское вино, бокал 150 мл.",
        price: 7500,
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800",
        label: "АЛКОГОЛЬНЫЙ"
    },

];

const menuGrid = document.getElementById("menu-grid");
const cartCount = document.getElementById("cart-count");
const dishTotal = document.getElementById("dish-total");
const categoryList = document.getElementById("category-list");

let selectedCategory = "all";

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem("laMaisonCart"));

        if (Array.isArray(saved)) return saved;
        if (saved && Array.isArray(saved.items)) return saved.items;

        return [];
    } catch {
        return [];
    }
}

let cart = loadCart();

function saveCart() {
    localStorage.setItem("laMaisonCart", JSON.stringify(cart));
}

function formatPrice(price) {
    return `${price.toLocaleString("ru-RU")} ₸`;
}

const availableImageUrls = [...new Set(dishes.map(dish => dish.image).filter(Boolean))];

function handleImageError(img) {
    img.onerror = null;
    img.src = "https://placehold.co/800x600/22211f/eee9e1?text=LA+MAISON";
}

function renderMenu() {
    const filteredDishes = selectedCategory === "all"
        ? dishes
        : dishes.filter(dish => dish.category === selectedCategory);

    menuGrid.innerHTML = filteredDishes.map(dish => `
        <article class="dish-card">
            <div class="dish-image-wrap">
                <img
                    class="dish-image"
                    src="${dish.image || 'https://placehold.co/800x600/22211f/eee9e1?text=LA+MAISON'}"
                    alt="${dish.name}"
                    loading="lazy"
                >
            </div>

            <div class="dish-info">
                <h3>${dish.name}</h3>
                ${dish.label ? `<span class="dish-category-label">${dish.label}</span>` : ""}
                <p class="dish-description">${dish.description}</p>

                <div class="dish-bottom">
                    <span class="dish-price">${formatPrice(Number(dish.price))}</span>
                    <button class="add-button" data-id="${dish.id}">
                        Добавить +
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    dishTotal.textContent = `${filteredDishes.length} позиций`;
}


function updateCartCount() {
    const total = cart.reduce((sum, item) => {
        return sum + Number(item.quantity || item.qty || 1);
    }, 0);

    cartCount.textContent = total;
}

function addToCart(id) {
    const dish = dishes.find(item => item.id === id);

    if (!dish) return;

    const existingItem = cart.find(item => Number(item.id) === id);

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

    saveCart();
    updateCartCount();
}

menuGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-button");

    if (!button) return;

    addToCart(Number(button.dataset.id));

    button.textContent = "Добавлено ✓";
    button.classList.add("added");
    button.disabled = true;

    setTimeout(() => {
        button.textContent = "Добавить +";
        button.classList.remove("added");
        button.disabled = false;
    }, 800);
});

categoryList.addEventListener("click", event => {
    const button = event.target.closest(".category-button");

    if (!button) return;

    selectedCategory = button.dataset.category;

    categoryList.querySelectorAll(".category-button").forEach(item => {
        item.classList.toggle("active", item === button);
    });

    renderMenu();
});

async function loadDishes() {
    try {
        const response = await fetch('/api/menu/dishes');

        if (!response.ok) {
            throw new Error('Не удалось загрузить меню');
        }

        const data = await response.json();

        dishes = data.map(dish => ({
            ...dish,
            category: dish.category.name === 'Appetizers' ? 'appetizers' :
                dish.category.name === 'Салаты' ? 'salads' :
                dish.category.name === 'Супы' ? 'soups' :
                dish.category.name === 'Main dishes' ? 'main' :
                dish.category.name === 'Паста' ? 'pasta' :
                dish.category.name === 'Desserts' ? 'desserts' :
                dish.category.name === 'Drinks' ? 'bar' : 'all'
        }));

        renderMenu();
    } catch (error) {
        menuGrid.innerHTML = '<p>Не удалось загрузить меню. Обновите страницу.</p>';
        console.error(error);
    }
}

loadDishes();
updateCartCount();