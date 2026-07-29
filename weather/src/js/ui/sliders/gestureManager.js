/* ================= GENERIC SWIPE ================= */

export function initSwipe(element, onSwipeLeft, onSwipeRight) {
    let startX = 0;
    let dragging = false;

    element.addEventListener('touchstart', e => {
        startX = e.touches[0].clientX;
        dragging = true;
    }, { passive: true });

    element.addEventListener('touchend', e => {
        if (!dragging) return;

        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;

        if (Math.abs(diff) > 50) {
            diff > 0 ? onSwipeLeft?.() : onSwipeRight?.();
        }

        dragging = false;
    });
}