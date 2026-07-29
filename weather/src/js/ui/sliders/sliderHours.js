const slider = document.querySelector('.forecast-hours');
const prevBtn = document.querySelector('.slider-btn--prev');
const nextBtn = document.querySelector('.slider-btn--next');

const scrollAmount = 150;

prevBtn.addEventListener('click', () => {
    console.log('hi')
    slider.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
    });
});

nextBtn.addEventListener('click', () => {
    slider.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
    });
});
const active = document.querySelector('.forecast-hours__item--active');

active?.scrollIntoView({
    behavior: 'smooth',
    inline: 'center'
});
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => isDown = false);
slider.addEventListener('mouseup', () => isDown = false);

slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();

    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;

    slider.scrollLeft = scrollLeft - walk;
});