const menu =document.querySelector('.menu');

menu.addEventListener('click',function(){
    this.classList.toggle('.active')
    console.log('menu')
})

