/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== GSAP ANIMATION ===============*/

gsap.from('.home__programador', 1.5, {opacity: 0, y: 300, delay: .8})
gsap.from('.home__linguagem', 1.5, {opacity: 0, x: -200, delay: .8})
gsap.from('.home__ideia', 1.5, {opacity: 0, x: 200, delay: 1})
gsap.from('.home__content', 1.5, {opacity: 0, y: -100, delay: 1.4})

gsap.from('.home__cat', 1.5, {opacity: 0, y: 300, delay: 2})
