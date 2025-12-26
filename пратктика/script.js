    // Мобильное меню
        const menuBtn = document.getElementById('menuBtn');
        const mainNav = document.getElementById('mainNav');
        
        menuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            menuBtn.innerHTML = mainNav.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Плавная прокрутка для якорных ссылок
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                if (this.getAttribute('href') === '#') return;
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Закрываем мобильное меню после клика
                    if (mainNav.classList.contains('active')) {
                        mainNav.classList.remove('active');
                        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    }
                }
            });
        });
        
        // Фильтры программы
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Здесь можно добавить логику фильтрации мероприятий
                console.log('Выбран фильтр: ' + this.textContent);
            });
        });
        
        // Эффект при прокрутке
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 50) {
                header.style.backgroundColor = 'rgba(15, 11, 31, 0.98)';
            } else {
                header.style.backgroundColor = 'rgba(15, 11, 31, 0.95)';
            }
        });

        //регистрация

        const loginBtn = document.getElementById('loginBtn');
        const registerBtn = document.getElementById('registerBtn');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        
        loginBtn.addEventListener('click', () => {
            loginBtn.classList.add('active');
            registerBtn.classList.remove('active');
            loginForm.classList.add('active-form');
            registerForm.classList.remove('active-form');
        });
        
        registerBtn.addEventListener('click', () => {
            registerBtn.classList.add('active');
            loginBtn.classList.remove('active');
            registerForm.classList.add('active-form');
            loginForm.classList.remove('active-form');
        });
        
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            if (!email || !password) {
                showNotification('Заполните все поля', 'error');
                return;
            }
            
            console.log('Попытка входа:', { email, password, rememberMe });
            
            showNotification('Вход выполнен успешно!', 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        });
        
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const acceptTerms = document.getElementById('acceptTerms').checked;
            
            if (!name || !email || !password || !confirmPassword) {
                showNotification('Заполните все поля', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showNotification('Пароли не совпадают!', 'error');
                return;
            }
            
            if (password.length < 8) {
                showNotification('Пароль должен быть не менее 8 символов', 'error');
                return;
            }
            
            if (!acceptTerms) {
                showNotification('Необходимо принять условия использования', 'error');
                return;
            }

            console.log('Попытка регистрации:', { name, email, password });
            
            showNotification('Аккаунт успешно создан!', 'success');

            setTimeout(() => {
                loginBtn.click();
                document.getElementById('loginEmail').value = email;
                document.getElementById('loginPassword').value = password;
            }, 1500);
        });
        
        // восстановление пароля
        document.querySelector('.forgot-password').addEventListener('click', (e) => {
            e.preventDefault();
            const email = prompt('Введите ваш email для восстановления пароля:');
            if (email) {
                console.log('Запрос на восстановление пароля для:', email);
                showNotification('Инструкции по восстановлению отправлены на ваш email', 'info');
            }
        });
        
        // показ уведомлений
        function showNotification(message, type) {
            const notification = document.createElement('div');
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 10px;
                color: white;
                font-weight: 500;
                z-index: 10000;
                animation: slideIn 0.3s ease;
                max-width: 300px;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
            `;
            
            
            if (type === 'success') {
                notification.style.background = 'linear-gradient(90deg, #4CAF50, #45a049)';
                notification.style.borderLeft = '4px solid #2E7D32';
            } else if (type === 'error') {
                notification.style.background = 'linear-gradient(90deg, #f44336, #d32f2f)';
                notification.style.borderLeft = '4px solid #b71c1c';
            } else {
                notification.style.background = 'linear-gradient(90deg, var(--primary), var(--secondary))';
                notification.style.borderLeft = '4px solid var(--accent)';
            }
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    
        document.addEventListener('DOMContentLoaded', () => {
            document.getElementById('loginEmail').focus();
        });