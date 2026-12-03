export function closeModal() {
    const menu = document.querySelector('.menu');
    const modal = document.querySelector('.history-modal');
    
    modal.classList.remove('active');
    menu.setAttribute('aria-expanded', 'false');
}
export function initBurgerMenu(){
    const menu = document.querySelector('.menu');
    const modal = document.querySelector('.history-modal');
    const closeBtn = document.querySelector('.history-modal__close');

if(!menu||!modal||!closeBtn){
    console.log('Burger not found')
    return
}
function openModal() {
    modal.classList.add('active');
    menu.setAttribute('aria-expanded', 'true');
}
menu.addEventListener('click', () => {
    console.log('hi menu')
    const isOpen = modal.classList.contains('active');
    isOpen ? closeModal() : openModal();
});
console.log('closeBtn:', closeBtn);
closeBtn.addEventListener('click',(event)=>{
event.stopPropagation();
closeModal();
});

// Клик по подложке (за пределами content) тоже закрывает
modal.addEventListener('click', (e) => {
    if (e.target !== modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

}

