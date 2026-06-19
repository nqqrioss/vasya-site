    // Получаем кнопку
    const scrollBtn = document.getElementById('scrollTopBtn');

    // Показываем кнопку, когда прокрутили вниз на 200px
    window.addEventListener('scroll', function() {
        if (window.scrollY > 200) {
            scrollBtn.style.display = 'flex'; // Показываем
            scrollBtn.style.alignItems = 'center';
            scrollBtn.style.justifyContent = 'center';
        } else {
            scrollBtn.style.display = 'none'; // Скрываем
        }
    });

    // При клике — плавно поднимаем наверх
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    (function() {
        'use strict';

        const form = document.getElementById('callForm');

        // Валидация при отправке
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                event.preventDefault();
                alert('Спасибо! Мы перезвоним вам в ближайшее время.');
                const modal = bootstrap.Modal.getInstance(document.getElementById('callModal'));
                modal.hide();
                form.reset();
                form.classList.remove('was-validated');
            }
            form.classList.add('was-validated');
        });

        // Кнопка вызова модального окна
        document.getElementById('callBtn').addEventListener('click', function() {
            const modal = new bootstrap.Modal(document.getElementById('callModal'));
            modal.show();
        });

        // Сброс валидации при закрытии
        document.getElementById('callModal').addEventListener('hidden.bs.modal', function() {
            form.classList.remove('was-validated');
        });

    })();


    // Вход и регистрация

    (function() {
        'use strict';

        // === МОДАЛКА ВХОДА ===
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', function(event) {
                if (!loginForm.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                } else {
                    event.preventDefault();
                    alert('✅ Добро пожаловать!');
                    const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                    if (modal) modal.hide();
                    loginForm.reset();
                    loginForm.classList.remove('was-validated');
                }
                loginForm.classList.add('was-validated');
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
            registerForm.addEventListener('submit', function(event) {
                checkPasswordMatch();
                if (!registerForm.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                } else {
                    event.preventDefault();
                    alert('✅ Регистрация успешна! Теперь вы можете войти.');
                    const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
                    if (modal) modal.hide();
                    registerForm.reset();
                    registerForm.classList.remove('was-validated');
                }
                registerForm.classList.add('was-validated');
            });
        }

        // === ПЕРЕКЛЮЧЕНИЕ МЕЖДУ МОДАЛКАМИ ===
        const goToRegister = document.getElementById('goToRegister');
        const goToLogin = document.getElementById('goToLogin');

        if (goToRegister) {
            goToRegister.addEventListener('click', function(e) {
                e.preventDefault();
                const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                if (loginModal) loginModal.hide();
                const registerModal = new bootstrap.Modal(document.getElementById('registerModal'));
                registerModal.show();
            });
        }

        if (goToLogin) {
            goToLogin.addEventListener('click', function(e) {
                e.preventDefault();
                const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
                if (registerModal) registerModal.hide();
                const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
                loginModal.show();
            });
        }

                // === СБРОС ВАЛИДАЦИИ ПРИ ЗАКРЫТИИ ===
        document.getElementById('loginModal')?.addEventListener('hidden.bs.modal', function() {
            if (loginForm) loginForm.classList.remove('was-validated');
        });

        document.getElementById('registerModal')?.addEventListener('hidden.bs.modal', function() {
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

    })();
