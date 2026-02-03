// Основные элементы DOM
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация
    initApp();
});

function initApp() {
    // Установка даты
    setCurrentDate();
    
    // Инициализация карусели фото
    initPhotoCarousel();
    
    // Инициализация музыкального плеера
    initMusicPlayer();
    
    // Инициализация пожеланий
    initWishes();
    
    // Инициализация модальных окон
    initModals();
    
    // Инициализация анимации сердечного ритма
    initHeartbeat();
    
    // Инициализация параллакс эффекта
    initParallax();
    
    // Добавление случайных сердечек
    createFloatingHearts();
}

// Установка текущей даты
function setCurrentDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const dateString = now.toLocaleDateString('ru-RU', options);
    document.getElementById('currentDate').textContent = dateString;
}

// Карусель фото
function initPhotoCarousel() {
    const photos = document.querySelectorAll('.carousel-photo');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentIndex = 0;
    
    function showPhoto(index) {
        photos.forEach(photo => photo.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        photos[index].classList.add('active');
        dots[index].classList.add('active');
        currentIndex = index;
    }
    
    function nextPhoto() {
        currentIndex = (currentIndex + 1) % photos.length;
        showPhoto(currentIndex);
    }
    
    function prevPhoto() {
        currentIndex = (currentIndex - 1 + photos.length) % photos.length;
        showPhoto(currentIndex);
    }
    
    // Автоматическая смена фото
    let carouselInterval = setInterval(nextPhoto, 5000);
    
    // Обработчики событий
    nextBtn.addEventListener('click', () => {
        clearInterval(carouselInterval);
        nextPhoto();
        carouselInterval = setInterval(nextPhoto, 5000);
    });
    
    prevBtn.addEventListener('click', () => {
        clearInterval(carouselInterval);
        prevPhoto();
        carouselInterval = setInterval(nextPhoto, 5000);
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(carouselInterval);
            showPhoto(index);
            carouselInterval = setInterval(nextPhoto, 5000);
        });
    });
    
    // Пауза при наведении
    const carousel = document.querySelector('.photo-carousel');
    carousel.addEventListener('mouseenter', () => {
        clearInterval(carouselInterval);
    });
    
    carousel.addEventListener('mouseleave', () => {
        carouselInterval = setInterval(nextPhoto, 5000);
    });
}

// Музыкальный плеер
function initMusicPlayer() {
    const audio = document.getElementById('loveSong');
    const playBtn = document.getElementById('playBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const playIcon = playBtn.querySelector('i');
    
    // Загрузка музыки
    audio.addEventListener('loadeddata', function() {
        console.log('Музыка загружена');
    });
    
    audio.addEventListener('error', function() {
        console.log('Ошибка загрузки музыки. Проверьте путь к файлу.');
        playBtn.disabled = true;
        playBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
    });
    
    // Управление воспроизведением
    playBtn.addEventListener('click', function() {
        if (audio.paused) {
            audio.play();
            playIcon.className = 'fas fa-pause';
            playBtn.style.background = '#ff6699';
        } else {
            audio.pause();
            playIcon.className = 'fas fa-play';
            playBtn.style.background = '#ff3366';
        }
    });
    
    // Управление громкостью
    volumeSlider.addEventListener('input', function() {
        audio.volume = this.value / 100;
    });
    
    // Обновление иконки при окончании
    audio.addEventListener('ended', function() {
        playIcon.className = 'fas fa-play';
        playBtn.style.background = '#ff3366';
    });
}

// Пожелания
function initWishes() {
    const wishes = document.querySelectorAll('.wish');
    const nextWishBtn = document.getElementById('nextWishBtn');
    let currentWish = 0;
    
    // Показываем первое пожелание
    wishes[currentWish].classList.add('active');
    
    nextWishBtn.addEventListener('click', function() {
        // Скрываем текущее пожелание
        wishes[currentWish].classList.remove('active');
        
        // Переходим к следующему
        currentWish = (currentWish + 1) % wishes.length;
        
        // Показываем новое пожелание
        wishes[currentWish].classList.add('active');
        
        // Анимация кнопки
        this.style.transform = 'translateX(20px)';
        setTimeout(() => {
            this.style.transform = 'translateX(0)';
        }, 300);
        
        // Обновляем текст кнопки
        const wishNumber = (currentWish + 1).toString().padStart(2, '0');
        this.innerHTML = `Пожелание ${wishNumber} <i class="fas fa-arrow-right"></i>`;
    });
    
    // Автоматическая смена пожеланий
    setInterval(() => {
        wishes[currentWish].classList.remove('active');
        currentWish = (currentWish + 1) % wishes.length;
        wishes[currentWish].classList.add('active');
        
        // Обновляем кнопку
        const wishNumber = (currentWish + 1).toString().padStart(2, '0');
        nextWishBtn.innerHTML = `Пожелание ${wishNumber} <i class="fas fa-arrow-right"></i>`;
    }, 8000);
}

// Модальные окна
function initModals() {
    const secretBtn = document.getElementById('secretBtn');
    const memoryBtn = document.getElementById('memoryBtn');
    const secretModal = document.getElementById('secretModal');
    const memoryModal = document.getElementById('memoryModal');
    const closeButtons = document.querySelectorAll('.close-modal');
    
    // Открытие модального окна с секретным посланием
    secretBtn.addEventListener('click', function() {
        secretModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Анимация появления
        gsap.fromTo(secretModal.querySelector('.modal-content'),
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
        );
    });
    
    // Открытие модального окна с воспоминаниями
    memoryBtn.addEventListener('click', function() {
        memoryModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Анимация появления
        gsap.fromTo(memoryModal.querySelector('.modal-content'),
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
        );
    });
    
    // Закрытие модальных окон
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            gsap.to(modal.querySelector('.modal-content'), {
                scale: 0.8,
                opacity: 0,
                duration: 0.3,
                onComplete: () => {
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
        });
    });
    
    // Закрытие по клику вне окна
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            gsap.to(event.target.querySelector('.modal-content'), {
                scale: 0.8,
                opacity: 0,
                duration: 0.3,
                onComplete: () => {
                    event.target.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
        }
    });
    
    // Добавление воспоминания
    const addMemoryBtn = document.querySelector('.add-memory-btn');
    addMemoryBtn.addEventListener('click', function() {
        const memoryList = document.querySelector('.memory-list');
        const newMemory = document.createElement('div');
        newMemory.className = 'memory-item';
        newMemory.innerHTML = `
            <div class="memory-date">Новое воспоминание</div>
            <div class="memory-desc">Напишите здесь ваше особое воспоминание...</div>
        `;
        
        memoryList.appendChild(newMemory);
        
        // Анимация добавления
        gsap.fromTo(newMemory,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5 }
        );
        
        // Изменение текста кнопки
        this.textContent = 'Воспоминание добавлено!';
        this.style.background = 'linear-gradient(45deg, #4CAF50, #8BC34A)';
        
        setTimeout(() => {
            this.textContent = 'Добавить наше воспоминание';
            this.style.background = 'linear-gradient(45deg, #3366ff, #6699ff)';
        }, 2000);
    });
}

// Сердечный ритм
function initHeartbeat() {
    const heartbeatCounter = document.getElementById('heartbeatCounter');
    let count = 0;
    
    // Начальное значение
    heartbeatCounter.textContent = count;
    
    // Анимация увеличения счетчика
    function increaseHeartbeat() {
        count += Math.floor(Math.random() * 3) + 1;
        if (count > 9999) count = 0;
        
        // Анимация
        gsap.to(heartbeatCounter, {
            scale: 1.2,
            duration: 0.2,
            onComplete: () => {
                heartbeatCounter.textContent = count;
                gsap.to(heartbeatCounter, {
                    scale: 1,
                    duration: 0.2
                });
            }
        });
        
        // Случайный интервал для естественности
        const nextInterval = Math.random() * 1000 + 500;
        setTimeout(increaseHeartbeat, nextInterval);
    }
    
    // Запуск через 2 секунды после загрузки
    setTimeout(increaseHeartbeat, 2000);
}

// Параллакс эффект
function initParallax() {
    const container = document.querySelector('.container');
    
    window.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        gsap.to(container, {
            x: (mouseX - 0.5) * 20,
            y: (mouseY - 0.5) * 20,
            duration: 1,
            ease: "power2.out"
        });
        
        // Движение фоновых элементов
        const hearts = document.querySelector('.hearts-background');
        gsap.to(hearts, {
            backgroundPosition: `${mouseX * 50}px ${mouseY * 50}px`,
            duration: 1,
            ease: "power2.out"
        });
    });
}

// Плавающие сердечки
function createFloatingHearts() {
    const hearts = ['💖', '💝', '💗', '💓', '💞', '💕', '❣️', '❤️', '🧡', '💛', '💚', '💙', '💜'];
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.cssText = `
            position: fixed;
            font-size: ${Math.random() * 20 + 15}px;
            left: ${Math.random() * 100}vw;
            top: 100vh;
            opacity: ${Math.random() * 0.5 + 0.3};
            z-index: -1;
            pointer-events: none;
            filter: drop-shadow(0 0 5px rgba(255, 51, 102, 0.5));
        `;
        
        document.body.appendChild(heart);
        
        // Анимация плавания
        const duration = Math.random() * 10 + 10;
        const xMovement = (Math.random() - 0.5) * 200;
        
        gsap.to(heart, {
            y: '-100vh',
            x: xMovement,
            rotation: Math.random() * 360,
            duration: duration,
            ease: "none",
            onComplete: () => heart.remove()
        });
    }
    
    // Создаем сердечки каждые 500-1500ms
    setInterval(createHeart, Math.random() * 1000 + 500);
    
    // Создаем несколько сердечек при загрузке
    for (let i = 0; i < 10; i++) {
        setTimeout(createHeart, i * 300);
    }
}

// Анимация появления элементов при скролле
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Разные анимации для разных элементов
                if (entry.target.classList.contains('feeling-card')) {
                    gsap.fromTo(entry.target,
                        { y: 50, opacity: 0 },
                        { y: 0, opacity: 1, duration: 0.6, delay: Math.random() * 0.3 }
                    );
                } else if (entry.target.classList.contains('quality-item')) {
                    gsap.fromTo(entry.target,
                        { scale: 0, rotation: -180 },
                        { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.7)" }
                    );
                } else {
                    gsap.fromTo(entry.target,
                        { opacity: 0 },
                        { opacity: 1, duration: 0.8 }
                    );
                }
            }
        });
    }, observerOptions);
    
    // Наблюдаем за всеми элементами, которые нужно анимировать
    document.querySelectorAll('.feeling-card, .quality-item, .message-paragraph, .wish').forEach(el => {
        observer.observe(el);
    });
}

// Инициализация анимаций при скролле
window.addEventListener('load', initScrollAnimations);

// Контекстное меню (бонус)
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    
    const customMenu = document.createElement('div');
    customMenu.className = 'custom-context-menu';
    customMenu.innerHTML = `
        <div class="menu-item" onclick="copyLoveMessage()">💝 Скопировать признание</div>
        <div class="menu-item" onclick="shareLoveMessage()">📤 Поделиться любовью</div>
        <div class="menu-item" onclick="sendLoveHeart()">💌 Отправить сердечко</div>
    `;
    customMenu.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        background: rgba(26, 26, 46, 0.95);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 51, 102, 0.3);
        border-radius: 10px;
        padding: 10px 0;
        min-width: 200px;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(customMenu);
    
    // Скрыть меню при клике
    setTimeout(() => {
        document.addEventListener('click', hideMenu);
    }, 100);
    
    function hideMenu() {
        customMenu.remove();
        document.removeEventListener('click', hideMenu);
    }
});

// Функции для контекстного меню
function copyLoveMessage() {
    const message = "Я безумно люблю тебя! Ты - самое прекрасное, что есть в моей жизни! ❤️";
    navigator.clipboard.writeText(message).then(() => {
        showNotification('Сообщение скопировано! 💝');
    });
}

function shareLoveMessage() {
    if (navigator.share) {
        navigator.share({
            title: 'Моё признание в любви',
            text: 'Я создал(а) специальную открытку с признанием! ❤️',
            url: window.location.href
        });
    } else {
        showNotification('Поделитесь ссылкой вручную! 💌');
    }
}

function sendLoveHeart() {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.cssText = `
        position: fixed;
        font-size: 40px;
        z-index: 10000;
        pointer-events: none;
        animation: flyToTop 1.5s ease-in-out forwards;
    `;
    
    // Добавляем стили для анимации
    const style = document.createElement('style');
    style.textContent = `
        @keyframes flyToTop {
            0% { transform: translateY(0) scale(1); opacity: 1; }
            100% { transform: translateY(-100vh) scale(0.5); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(heart);
    
    // Позиционируем по центру
    heart.style.left = '50%';
    heart.style.top = '50%';
    heart.style.transform = 'translate(-50%, -50%)';
    
    // Удаляем после анимации
    setTimeout(() => {
        heart.remove();
        style.remove();
        showNotification('Сердечко отправлено! 💝');
    }, 1500);
}

// Всплывающие уведомления
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #ff3366, #ff6699);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 10000;
        box-shadow: 0 5px 15px rgba(255, 51, 102, 0.3);
        animation: slideIn 0.3s ease, slideOut 0.3s ease 2.7s;
    `;
    
    // Добавляем стили для анимации
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
        style.remove();
    }, 3000);
}

// Запуск фейерверка (бонус)
function launchFireworks() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const colors = ['#ff3366', '#3366ff', '#ffcc00', '#00cc66', '#cc66ff'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            const particleCount = 30;
            const explosion = document.createElement('div');
            explosion.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}vw;
                top: ${Math.random() * 100}vh;
                z-index: 1000;
                pointer-events: none;
            `;
            
            document.body.appendChild(explosion);
            
            for (let j = 0; j < particleCount; j++) {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: absolute;
                    width: 8px;
                    height: 8px;
                    background: ${color};
                    border-radius: 50%;
                `;
                
                explosion.appendChild(particle);
                
                const angle = (j / particleCount) * Math.PI * 2;
                const distance = Math.random() * 50 + 50;
                const duration = Math.random() * 0.5 + 0.5;
                
                gsap.to(particle, {
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance,
                    opacity: 0,
                    duration: duration,
                    ease: "power2.out",
                    onComplete: () => particle.remove()
                });
            }
            
            setTimeout(() => explosion.remove(), 1000);
        }, i * 100);
    }
}

// Запускаем фейерверк через 5 секунд после загрузки (опционально)
setTimeout(launchFireworks, 5000);