import {
    renderGeneralForecast,
    renderGardenForecast,
    renderFishingForecast,
    renderWaterForecast,
    renderSeazonsSport,
    renderRoadsForecast,
    renderPolenForecast,
} from './weatherCard.js'

import { initSwipe } from './sliders/gestureManager.js';

//===================DOM
//==========tabs and panels
//tab buttons /кнопки
const tabButtons=document.querySelectorAll('[role="tab"]');
//tab panels /панель от кнопок
const tabPanels =document.querySelectorAll('[role="tabpanel"]');
//buttons
let prevBtn=document.querySelector('.slider__prevBtn')
let nextBtn=document.querySelector('.slider__nextBtn')
// console.log(prevBtn,nextBtn)
//==========слайдер
const sliderTrack =document.querySelector('.slider-track')
const tablistSlider=document.querySelector('.tablist-slider')


//==STATE
let currentIndex=0
//=======================
// Это настоящий lazy-loading, но без async — лучший вариант для UI.
const renderedTabs= new Set()
//состояние анимации
let currentTranslate= 0;
let targetTranslate=0;
let animationFrameId=null;

//функциии рендера
//id-tabpanel -> render fn
export const forecastTabs={
    mainTabpanel:renderGeneralForecast,
    gardenTabpanel:renderGardenForecast,
    roadsTabpanel:renderRoadsForecast,
    waterSportTabpanel:renderWaterForecast,
    fishingTabpanel:renderFishingForecast,
    seazonsSportTabpanel:renderSeazonsSport,
    pollenTabpanel:renderPolenForecast
}
//иницыализация таба
export function initTabs(weatherData){
    tabButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>{
            setActiveIndex(index,weatherData)
        })
    })
    
    prevBtn.addEventListener('click',()=>{
        setActiveIndex(currentIndex-1,weatherData)
    })
    nextBtn.addEventListener('click',()=>{
        setActiveIndex(currentIndex+1,weatherData)
    })
    // initSwipe(weatherData);
    initSwipe(sliderTrack,
        () => setActiveIndex(currentIndex + 1, weatherData),
        () => setActiveIndex(currentIndex - 1, weatherData)
    );

    // optional: swipe tablist as navigation
    initSwipe(tablistSlider,
        () => setActiveIndex(currentIndex + 1, weatherData),
        () => setActiveIndex(currentIndex - 1, weatherData)
    );
   
    setActiveIndex(0,weatherData)//стартовый таб
}


function setActiveIndex(index, weatherData) {
    if (index < 0 || index >= tabPanels.length) return;

    currentIndex = index;

    syncTabs();
    syncPanels();
    sliderTrack.style.transform=`translateX(-${currentIndex*100}%)`
    centerActiveTab(index)
    renderIfNeeded(weatherData);
}

/* ================= SYNC ================= */

function syncTabs() {
    tabButtons.forEach((btn, i) => {
        const active = i === currentIndex;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active);
    });
}

function syncPanels() {
    tabPanels.forEach((panel, i) => {
        panel.classList.toggle('active', i === currentIndex);
    });
}
/* ================= LAZY RENDER ================= */

function renderIfNeeded(weatherData) {
    const panel = tabPanels[currentIndex];
    if (renderedTabs.has(panel.id)) return;

    const renderFn = forecastTabs[panel.id];
    if (!renderFn) return;

    panel.innerHTML = renderFn(weatherData);
    renderedTabs.add(panel.id);
}

/* ================= TABLIST CENTER (rAF) ================= */

function centerActiveTab(index) {
    const activeTab = tabButtons[index];
    if (!activeTab) return;

    const wrapperWidth = tablistSlider.parentElement.clientWidth;
    const tabWidth = activeTab.clientWidth;
    const tabLeft = activeTab.offsetLeft;
    const maxTranslate = tablistSlider.scrollWidth - wrapperWidth;

    targetTranslate = Math.max(
        0,
        Math.min(
            tabLeft - wrapperWidth / 2 + tabWidth / 2,
            maxTranslate
        )
    );

    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    animateTablist();
}

function animateTablist() {
    currentTranslate += (targetTranslate - currentTranslate) * 0.12;
    tablistSlider.style.transform =`translateX(-${currentTranslate}px)`;

    if (Math.abs(targetTranslate - currentTranslate) > 0.5) {
        animationFrameId = requestAnimationFrame(animateTablist);
    } else {
        currentTranslate = targetTranslate;
        tablistSlider.style.transform =`translateX(-${currentTranslate}px)`;
        animationFrameId = null;
    }
}



