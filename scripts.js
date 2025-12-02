let btnMenu = document.querySelector("#btn-menu");
let nav= document.querySelector("header nav");

btnMenu.addEventListener('click' , function(){
    nav.classList.toggle("oculto");

});