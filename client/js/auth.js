const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const message = document.getElementById('message');
        const button = document.getElementById('loginButton');

        button.disabled = true;
        button.textContent = 'Выполняется вход...';
        message.textContent = '';

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Ошибка входа');
            }

            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('user', JSON.stringify(data.user));

            message.style.color = '#83bd91';
            message.textContent = 'Вход выполнен!';

            window.location.href = data.user.role === 'ADMIN'
                ? '/admin.html'
                : '/menu.html';

        } catch (error) {
            message.textContent = error.message;
        } finally {
            button.disabled = false;
            button.textContent = 'Войти в аккаунт';
        }
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const message = document.getElementById('message');
        const button = document.getElementById('registerButton');

        button.disabled = true;
        button.textContent = 'Создание аккаунта...';
        message.textContent = '';

        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Ошибка регистрации');
            }

            message.style.color = '#83bd91';
            message.textContent = 'Регистрация успешна!';

            setTimeout(() => {
                window.location.href = '/login.html';
            }, 1000);

        } catch (error) {
            message.textContent = error.message;
        } finally {
            button.disabled = false;
            button.textContent = 'Зарегистрироваться';
        }
    });
}
