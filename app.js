// js todo

// select hamburger
const hamburger= document.querySelector('.hamburger')

// slect nav-menu
const navMenu=document.querySelector('.nav-menu')
// add event listener
hamburger.addEventListener('click',mobileMenu)
// navmenu fuction
// toggle active
function mobileMenu(){
    hamburger.classList.toggle('active')
    navMenu.classList.toggle('active')
}