
const CART_KEY = "laMaisonCart";
const DELIVERY_PRICE = 1500;

const cartList = document.getElementById("cart-list");
const emptyCart = document.getElementById("empty-cart");
const subtotalElement = document.getElementById("subtotal");
const deliveryElement = document.getElementById("delivery");
const totalElement = document.getElementById("total");
const clearButton = document.getElementById("clear-cart");
const checkoutButton = document.getElementById("checkout-button");
const checkoutSection = document.getElementById("checkout");
const checkoutForm = document.getElementById("checkout-form");
const addressGroup = document.getElementById("address-group");
const addressInput = document.getElementById("address");

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

let cart = loadCart();

function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem(CART_KEY));
        if (Array.isArray(savedCart)) return savedCart;
        if (savedCart && Array.isArray(savedCart.items)) return savedCart.items;
        return [];
    } catch {
        return [];
    }
}

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function formatPrice(price) {
    return `${Math.round(price).toLocaleString("ru-RU")} ₸`;
}

function getPrice(item) {
    const price = Number(String(item.price ?? 0).replace(/[^\d.-]/g, ""));
    return Number.isFinite(price) ? price : 0;
}

function getQuantity(item) {
    return Math.max(1, Number(item.quantity ?? item.qty ?? 1));
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function getOrderType() {
    return document.querySelector('input[name="orderType"]:checked')?.value || "delivery";
}

function getDeliveryPrice() {
    return getOrderType() === "pickup" ? 0 : DELIVERY_PRICE;
}

function updateAddressField() {
    const isDelivery = getOrderType() === "delivery";
    addressGroup.hidden = !isDelivery;
    addressInput.required = isDelivery;
    addressInput.disabled = !isDelivery;
}

function renderCart() {
    cartList.innerHTML = "";

    const hasItems = cart.length > 0;

    emptyCart.hidden = hasItems;
    cartList.hidden = !hasItems;
    clearButton.hidden = !hasItems;
    checkoutSection.hidden = true;
    checkoutButton.disabled = !hasItems;

    cart.forEach((item, index) => {
        const name = item.name || item.title || "Блюдо";
        const image = item.image || item.img || item.imageUrl || "";
        const price = getPrice(item);
        const quantity = getQuantity(item);
        const id = item.id ?? index;

        const imageHTML = image
            ? `<img class="cart-item-image" src="${escapeHTML(image)}" alt="${escapeHTML(name)}">`
            : `<div class="cart-item-image"></div>`;

        cartList.insertAdjacentHTML("beforeend", `
            <article class="cart-item">
                ${imageHTML}
                <div class="cart-item-info">
                    <h3>${escapeHTML(name)}</h3>
                    <span class="cart-item-price">${formatPrice(price)}</span>
                    <div class="cart-item-controls">
                        <button class="quantity-button" data-action="decrease" data-id="${escapeHTML(id)}">−</button>
                        <span class="quantity-value">${quantity}</span>
                        <button class="quantity-button" data-action="increase" data-id="${escapeHTML(id)}">+</button>
                    </div>
                </div>
                <div class="cart-item-total">
                    ${formatPrice(price * quantity)}
                    <button class="remove-button" data-action="remove" data-id="${escapeHTML(id)}">Удалить</button>
                </div>
            </article>
        `);
    });

    updateSummary();
}

function updateSummary() {
    const subtotal = cart.reduce(
        (sum, item) => sum + getPrice(item) * getQuantity(item), 0
    );

    const delivery = getDeliveryPrice();

    subtotalElement.textContent = formatPrice(subtotal);
    deliveryElement.textContent = formatPrice(delivery);
    totalElement.textContent = formatPrice(subtotal + (cart.length ? delivery : 0));
}

cartList.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const id = button.dataset.id;
    const index = cart.findIndex((item, i) => String(item.id ?? i) === id);
    if (index === -1) return;

    if (button.dataset.action === "increase") {
        cart[index].quantity = getQuantity(cart[index]) + 1;
    }

    if (button.dataset.action === "decrease") {
        cart[index].quantity = getQuantity(cart[index]) - 1;
        if (cart[index].quantity <= 0) cart.splice(index, 1);
    }

    if (button.dataset.action === "remove") {
        cart.splice(index, 1);
    }

    saveCart();
    renderCart();
});

clearButton.addEventListener("click", () => {
    if (!cart.length) return;

    if (confirm("Вы действительно хотите очистить корзину?")) {
        cart = [];
        saveCart();
        renderCart();
    }
});

checkoutButton.addEventListener("click", () => {
    if (!cart.length) return;

    checkoutSection.hidden = false;
    updateAddressField();

    checkoutSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

document.querySelectorAll('input[name="orderType"]').forEach(input => {
    input.addEventListener("change", () => {
        updateAddressField();
        updateSummary();
    });
});

checkoutForm.addEventListener("submit", async event => {
    event.preventDefault();

    if (!cart.length) {
        alert("Корзина пуста.");
        return;
    }

    const token = localStorage.getItem("accessToken");

    if (!token) {
        alert("Для оформления заказа необходимо войти в аккаунт.");
        window.location.href = "/login.html";
        return;
    }

    const formData = new FormData(checkoutForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const orderType = getOrderType();
    const address = String(formData.get("address") || "").trim();
    const comment = String(formData.get("comment") || "").trim();

    const customerNote = [
        `Имя: ${name}`,
        `Телефон: ${phone}`,
        `Получение: ${orderType === "delivery" ? "Доставка" : "Самовывоз"}`,
        orderType === "delivery" ? `Адрес: ${address}` : "",
        `Комментарий: ${comment || "Нет"}`
    ].filter(Boolean).join("\n");

    const submitButton = checkoutForm.querySelector('[type="submit"]');
    const originalText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "ОФОРМЛЯЕМ...";

    try {
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                items: cart.map(item => ({
                    id: Number(item.id),
                    quantity: getQuantity(item)
                })),
                customerNote
            })
        });

        const data = await response.json();

        if (response.status === 401) {
            localStorage.removeItem("accessToken");
            alert("Сессия закончилась. Войдите снова.");
            window.location.href = "/login.html";
            return;
        }

        if (!response.ok) {
            throw new Error(data.message || "Не удалось оформить заказ");
        }

        cart = [];
        saveCart();
        checkoutForm.reset();
        updateAddressField();
        renderCart();

        alert(
            `Спасибо, ${name}!\n\n` +
            `Заказ №${data.order.id} успешно оформлен!\n` +
            `Сумма: ${formatPrice(Number(data.order.total))}`
        );

        window.location.href = "/account.html";

    } catch (error) {
        alert(error.message);
        console.error("Ошибка оформления заказа:", error);
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
    }
});

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("open");
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
        });
    });
}

const currentYear = document.getElementById("currentYear");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

updateAddressField();
renderCart();
