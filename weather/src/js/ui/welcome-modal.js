
export function initWelcomeModal() {
    console.log('WELCOME INIT START');



    
    const modalWindow = document.querySelector('.welcome-modal');
    console.log('Modal:', modalWindow);
    if (!modalWindow) return;
    const welcomeContent = modalWindow.querySelector('.welcome-modal__content');
    if (!welcomeContent) return;
    const btnNext = modalWindow.querySelector('.welcome-window__next');
    const btnBack = modalWindow.querySelector('.welcome-window__back');
    const btnFinish = modalWindow.querySelector('.welcome-window__finish');
    const faqBtn = document.querySelector('.Faq-Btn');

    

    btnNext?.addEventListener('click', nextWelcomePage);
    btnBack?.addEventListener('click', prevWelcomePage);
    btnFinish?.addEventListener('click', finishWelcome);

    faqBtn?.addEventListener('click', () => {
        if (!modalWindow.classList.contains('active')) {
            createWelcomeModal();
        }
    });

    if (localStorage.getItem('welcomeCompleted') !== 'true') {
        createWelcomeModal();
    }

    function nextWelcomePage() {
        const activeWindow = welcomeContent.querySelector('.welcome-window.active');
        const nextWindow = activeWindow?.nextElementSibling;

        if (!nextWindow) return;

        activeWindow.classList.remove('active');
        nextWindow.classList.add('active');
    }

    function prevWelcomePage() {
        const activeWindow = welcomeContent.querySelector('.welcome-window.active');
        const prevWindow = activeWindow?.previousElementSibling;

        if (!prevWindow) return;

        activeWindow.classList.remove('active');
        prevWindow.classList.add('active');
    }

    function finishWelcome() {
        localStorage.setItem('welcomeCompleted', 'true');
        modalWindow.classList.remove('active');
    }

    function createWelcomeModal() {
        modalWindow.classList.add('active');

        const activeWindow = welcomeContent.querySelector('.welcome-window.active');
        const firstWindow = welcomeContent.firstElementChild;

        activeWindow?.classList.remove('active');
        firstWindow.classList.add('active');
    }
}

// localStorage.removeItem('welcomeCompleted');
// location.reload();