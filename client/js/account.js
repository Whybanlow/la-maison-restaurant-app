
const token = localStorage.getItem("accessToken");

const profileElement = document.getElementById("profile");
const ordersElement = document.getElementById("orders");
const logoutButton = document.getElementById("logoutButton");

if (!token) {
    window.location.href = "/login.html";
}

logoutButton.addEventListener("click", () => {
    localStorage.removeItem("accessToken");
    window.location.href = "/";
});

async function loadAccount() {
    try {
        const [profileResponse, ordersResponse] = await Promise.all([
            fetch("/api/auth/me", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }),
            fetch("/api/orders/my", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
        ]);

        if (profileResponse.status === 401 || ordersResponse.status === 401) {
            localStorage.removeItem("accessToken");
            window.location.href = "/login.html";
            return;
        }

        if (!profileResponse.ok || !ordersResponse.ok) {
            throw new Error("Ошибка загрузки данных");
        }

        const profileData = await profileResponse.json();
        const orders = await ordersResponse.json();

        const user = profileData.user;

        profileElement.innerHTML = `
            <p><strong>Имя:</strong> ${escapeHTML(user.name)}</p>
            <p><strong>Email:</strong> ${escapeHTML(user.email)}</p>
            <p><strong>Статус:</strong> ${user.role === "ADMIN" ? "Администратор" : "Пользователь"}</p>
        `;

        if (!orders.length) {
            ordersElement.innerHTML = "<p>У вас пока нет заказов.</p>";
            return;
        }

        ordersElement.innerHTML = orders.map(order => `
            <article class="account-order">
                <div class="order-top">
                    <strong>Заказ №${order.id}</strong>
                    <span>${new Date(order.createdAt).toLocaleDateString("ru-RU")}</span>
                </div>

                <p>Статус: ${escapeHTML(order.status)}</p>

                <div class="order-items">
                    ${order.items.map(item => `
                        <p>
                            ${escapeHTML(item.dish.name)}
                            × ${item.quantity}
                        </p>
                    `).join("")}
                </div>

                <strong class="order-total">
                    ${Number(order.total).toLocaleString("ru-RU")} ₸
                </strong>
            </article>
        `).join("");

    } catch (error) {
        profileElement.textContent = "Не удалось загрузить профиль.";
        ordersElement.textContent = "Не удалось загрузить заказы.";
        console.error(error);
    }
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

loadAccount();
