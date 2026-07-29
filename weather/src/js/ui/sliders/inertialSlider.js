function initInertiaSwipe(element) {
    let startX = 0;
    let lastX = 0;
    let velocity = 0;
    let isDragging = false;
    let animationId;

    element.addEventListener('touchstart', e => {
        startX = lastX = e.touches[0].clientX;
        velocity = 0;
        isDragging = true;
        if (animationId) cancelAnimationFrame(animationId);
    }, { passive: true });

    element.addEventListener('touchmove', e => {
        if (!isDragging) return;
        const currentX = e.touches[0].clientX;
        const delta = currentX - lastX;
        lastX = currentX;

        velocity = delta; // простая скорость
        element.scrollLeft -= delta; // двигаем элемент
    }, { passive: true });

    element.addEventListener('touchend', e => {
        isDragging = false;

        function inertia() {
            velocity *= 0.95; // трение
            element.scrollLeft -= velocity;

            if (Math.abs(velocity) > 0.5) {
                animationId = requestAnimationFrame(inertia);
            } else {
                // "прилипание" к ближайшему табу
                snapToClosestTab();
            }
        }

        inertia();
    });

    function snapToClosestTab() {
        const tabs = Array.from(tabButtons);
        const container = element;
        const containerCenter = container.offsetWidth / 2;

        let closestIndex = 0;
        let minDistance = Infinity;
        tabs.forEach((tab, i) => {
            const tabCenter = tab.offsetLeft + tab.offsetWidth / 2 - container.scrollLeft;
            const distance = Math.abs(containerCenter - tabCenter);
            if (distance < minDistance) {
                minDistance = distance;
                closestIndex = i;
            }
        });

        setActiveIndex(closestIndex, weatherData); // плавно активируем ближайший таб
    }
}
