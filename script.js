// Получаем кнопку
const scrollBtn = document.getElementById('scrollTopBtn');

// Показываем кнопку, когда прокрутили вниз на 200px
window.addEventListener('scroll', function () {
    if (window.scrollY > 200) {
        scrollBtn.style.display = 'flex'; // Показываем
        scrollBtn.style.alignItems = 'center';
        scrollBtn.style.justifyContent = 'center';
    } else {
        scrollBtn.style.display = 'none'; // Скрываем
    }
});

// При клике — плавно поднимаем наверх
scrollBtn.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

(function () {
    'use strict';

    const orderForm = document.getElementById('orderForm');

    // заказ и сброс корзины

    if (orderForm) {
        orderForm.addEventListener('submit', function (event) {
            event.preventDefault();
            if (!orderForm.checkValidity()) {
                event.stopPropagation();
                orderForm.classList.add('was-validated');
                return;
            }
            alert('Заявка успешно отправлена! Наш специалист свяжется с вами.');
            // Очищаем корзину
            localStorage.removeItem('cart');
            // Обнуляем счетчик
            const cartCount = document.getElementById('cartCount');
            if (cartCount) {
                cartCount.textContent = '0';
            }
            // Очищаем форму
            orderForm.reset();
            orderForm.classList.remove('was-validated');
        });

    }

})();


// Вход и регистрация

(function () {
    'use strict';

    // === МОДАЛКА ВХОДА ===
    const loginForm = document.getElementById('loginForm');
    let loginAttempts = 0;
    let cooldown = false;
    if (loginForm) {
        loginForm.addEventListener('submit', function (event) {
            event.preventDefault();
            if (cooldown) {
                alert('Слишком много попыток. Подождите 30 секунд.');
                return;
            }
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const user = JSON.parse(localStorage.getItem('user'));
            if (!user) {
                alert('Пользователь не зарегистрирован');
                return;
            }
            if (email === user.email && password === user.password) {
                loginAttempts = 0;
                alert('Добро пожаловать, ' + user.name);
                const modal = bootstrap.Modal.getInstance(
                    document.getElementById('loginModal')
                );
                modal.hide();
                loginForm.reset();
            } else {
                loginAttempts++;
                alert('Неверный логин или пароль');
                if (loginAttempts >= 3) {
                    cooldown = true;
                    alert('Вход заблокирован на 30 секунд');
                    setTimeout(() => {
                        cooldown = false;
                        loginAttempts = 0;
                    }, 30000);
                }
            }
        });
    }

    // === МОДАЛКА РЕГИСТРАЦИИ ===
    const registerForm = document.getElementById('registerForm');
    const regPassword = document.getElementById('regPassword');
    const regPasswordRepeat = document.getElementById('regPasswordRepeat');
    const passwordMatchError = document.getElementById('passwordMatchError');

    function checkPasswordMatch() {
        if (regPassword && regPasswordRepeat) {
            if (regPassword.value !== regPasswordRepeat.value) {
                regPasswordRepeat.setCustomValidity('Пароли не совпадают');
                if (passwordMatchError) passwordMatchError.style.display = 'block';
            } else {
                regPasswordRepeat.setCustomValidity('');
                if (passwordMatchError) passwordMatchError.style.display = 'none';
            }
        }
    }

    if (regPassword && regPasswordRepeat) {
        regPassword.addEventListener('input', checkPasswordMatch);
        regPasswordRepeat.addEventListener('input', checkPasswordMatch);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', function (event) {
            event.preventDefault();

            checkPasswordMatch();

            if (!registerForm.checkValidity()) {
                event.stopPropagation();
                registerForm.classList.add('was-validated');
                return;
            }

            const user = {
                name: regName.value,
                email: regEmail.value,
                password: regPassword.value
            };

            localStorage.setItem('user', JSON.stringify(user));

            alert('Регистрация успешна');

            const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
            modal.hide();

            registerForm.reset();
        });
    }

    // === ПЕРЕКЛЮЧЕНИЕ МЕЖДУ МОДАЛКАМИ ===
    const goToRegister = document.getElementById('goToRegister');
    const goToLogin = document.getElementById('goToLogin');

    if (goToRegister) {
        goToRegister.addEventListener('click', function (e) {
            e.preventDefault();
            const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
            if (loginModal) loginModal.hide();
            const registerModal = new bootstrap.Modal(document.getElementById('registerModal'));
            registerModal.show();
        });
    }

    if (goToLogin) {
        goToLogin.addEventListener('click', function (e) {
            e.preventDefault();
            const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
            if (registerModal) registerModal.hide();
            const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
            loginModal.show();
        });
    }

    // === СБРОС ВАЛИДАЦИИ ПРИ ЗАКРЫТИИ ===
    document.getElementById('loginModal')?.addEventListener('hidden.bs.modal', function () {
        if (loginForm) loginForm.classList.remove('was-validated');
    });

    document.getElementById('registerModal')?.addEventListener('hidden.bs.modal', function () {
        if (registerForm) {
            registerForm.classList.remove('was-validated');
            if (regPasswordRepeat) {
                regPasswordRepeat.setCustomValidity('');
            }
            if (passwordMatchError) {
                passwordMatchError.style.display = 'none';
            }
        }
    });

    //добавление в корзина

    let cart = [];
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.getElementById('cartCount');
    cartCount.textContent = cart.length;
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', () => {
            const product = {
                name: button.dataset.name,
                price: Number(button.dataset.price)
            };
            cart.push(product);
            localStorage.setItem(
                'cart',
                JSON.stringify(cart)
            );
            cartCount.textContent = cart.length;
            alert('Товар добавлен в корзину');
        });
    });
})();
