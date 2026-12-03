// weather/src/js/ui/sliders.js

/**
 * 1. ОЖИВЛЕНИЕ ПОЧАСОВОГО ПРОГНОЗА
 * Активирует стрелочки, автоскролл к текущему часу и drag-and-drop мыши.
 */
 export function initHoursSlider() {
    const slider = document.querySelector('.forecast-hours');
    const prevBtn = document.querySelector('.slider-btn--prev');
    const nextBtn = document.querySelector('.slider-btn--next');

    // Если данных еще нет и элементы не отрендерились — мягко выходим
    if (!slider || !prevBtn || !nextBtn) return;

    const scrollAmount = 150; // Шаг прокрутки при клике

    // Клик по стрелочкам (onclick заменяет старые события при повторном поиске)
    prevBtn.onclick = () => {
        slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    };

    nextBtn.onclick = () => {
        slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    };

    // Автофокус на текущем часе
    const active = slider.querySelector('.forecast-hours__item--active');
    if (active) {
        setTimeout(() => {
            active.scrollIntoView({
                behavior: 'smooth',
                inline: 'center', // Центрируем строго посередине
                block:'nearest'
            });
        }, 100);
    }

    // Drag-and-drop прокрутка мышкой (для десктопа)
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('dragging');
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });

    const stopDrag = () => {
        isDown = false;
        slider.classList.remove('dragging');
    };

    slider.addEventListener('mouseleave', stopDrag);
    slider.addEventListener('mouseup', stopDrag);

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault(); // Запрещаем выделение текста и картинок

        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; // Скорость перетаскивания

        slider.scrollLeft = scrollLeft - walk;
    });
}

/**
 * 2. ПРОСТОЙ СВАЙП ДЛЯ КАРТОЧЕК ПОГОДЫ
 * Позволяет перелистывать вкладки табов жестами на мобильных.
 */
export function enableTouchSwipe(element, onSwipeLeft, onSwipeRight) {
    if (!element) return;
    let startX = 0;

    element.addEventListener('touchstart', e => {
        startX = e.touches[0].clientX;
    }, { passive: true });

    element.addEventListener('touchend', e => {
        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;

        // Если свайпнули больше чем на 50 пикселей
        if (Math.abs(diff) > 50) {
            if (diff > 0) onSwipeLeft?.();  // Свайп влево -> листаем вперед
            else onSwipeRight?.();          // Свайп вправо -> листаем назад
        }
    });
}
