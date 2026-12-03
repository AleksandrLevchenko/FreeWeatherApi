import {
    renderGeneralForecast,
    renderGardenForecast,
    renderFishingForecast,
    renderWaterForecast,
    renderSeazonsSport,
    renderRoadsForecast,
    renderPolenForecast,
} from './weatherCard.js'

import { initHoursSlider,enableTouchSwipe } from './sliders.js';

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
    const state={
        //==STATE
currentIndex:0,
//=======================
// Это lazy-loading, но без async — лучший вариант для UI.
renderedTabs: new Set(),
//состояние анимации
 currentTranslate: 0,
 targetTranslate:0,
 animationFrameId:null,

 //===================DOM
//==========tabs and panels
//tab buttons /кнопки
 tabButtons:document.querySelectorAll('[role="tab"]'),
//tab panels /панель от кнопок
 tabPanels:document.querySelectorAll('[role="tabpanel"]'),
//buttons
 prevBtn:document.querySelector('.slider__prevBtn'),
 nextBtn:document.querySelector('.slider__nextBtn'),
// console.log(prevBtn,nextBtn)
//==========слайдер
sliderTrack :document.querySelector('.slider-track'),
tablistSlider:document.querySelector('.tablist-slider'),
    }



    state.tabButtons.forEach((button,index)=>{
        button.addEventListener('click',()=>{
            setActiveIndex(state,index,weatherData)
        })
    })
    
    state.prevBtn.addEventListener('click',()=>{
        setActiveIndex(state,state.currentIndex-1,weatherData)
    })
    state.nextBtn.addEventListener('click',()=>{
        setActiveIndex(state,state.currentIndex+1,weatherData)
    })
    // initTabsSwipe(weatherData);
    enableTouchSwipe(state.sliderTrack,
        () => setActiveIndex(state,state.currentIndex + 1, weatherData),
        () => setActiveIndex(state,state.currentIndex - 1, weatherData)
    );

    // optional: swipe tablist as navigation
    enableTouchSwipe(state.tablistSlider,
        () => setActiveIndex(state,state.currentIndex + 1, weatherData),
        () => setActiveIndex(state,state.currentIndex - 1, weatherData)
    );
   
    setActiveIndex(state,0,weatherData)//стартовый таб
}


function setActiveIndex(state,index, weatherData) {
    if (index < 0 || index >= state.tabPanels.length) return;

    state.currentIndex = index;

    syncTabs(state);
    syncPanels(state);
    state.sliderTrack.style.transform=`translateX(-${state.currentIndex*100}%)`
    centerActiveTab(state,index)
    renderIfNeeded(state,weatherData);
}


function syncTabs(state) {
    state.tabButtons.forEach((btn, i) => {
        const active = i === state.currentIndex;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active);
    });
}

function syncPanels(state) {
    state.tabPanels.forEach((panel, i) => {
        panel.classList.toggle('active', i === state.currentIndex);
    });
}
/* ================= LAZY RENDER ================= */

function renderIfNeeded(state,weatherData) {
    const panel = state.tabPanels[state.currentIndex];
    if (state.renderedTabs.has(panel.id)) return;

    const renderFn = forecastTabs[panel.id];
    if (!renderFn) return;

    panel.innerHTML = renderFn(weatherData);
    state.renderedTabs.add(panel.id);
}

/* ================= TABLIST CENTER (rAF) ================= */

function centerActiveTab(state,index) {
    const activeTab = state.tabButtons[state.currentIndex];
    if (!activeTab) return;

    const wrapperWidth = state.tablistSlider.parentElement.clientWidth;
    const tabWidth = activeTab.clientWidth;
    const tabLeft = activeTab.offsetLeft;
    const maxTranslate = state.tablistSlider.scrollWidth - wrapperWidth;

    state.targetTranslate = Math.max(
        0,
        Math.min(
            tabLeft - wrapperWidth / 2 + tabWidth / 2,
            maxTranslate
        )
    );

    if (state.animationFrameId) cancelAnimationFrame(state.animationFrameId);
    animateTablist(state);
}

function animateTablist(state) {
    state.currentTranslate += (state.targetTranslate - state.currentTranslate) * 0.12;
    state.tablistSlider.style.transform =`translateX(-${state.currentTranslate}px)`;

    if (Math.abs(state.targetTranslate - state.currentTranslate) > 0.5) {
        state.animationFrameId = requestAnimationFrame(()=>animateTablist(state));
    } else {
        state.currentTranslate = state.targetTranslate;
        state.tablistSlider.style.transform =`translateX(-${state.currentTranslate}px)`;
        state.animationFrameId = null;
    }
}



