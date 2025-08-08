//SHOW MENU
const navMenu = document.getElementById('nav-menu');
const navClose = document.getElementById('nav-close');
const navToggle = document.getElementById('nav-toggle');

if (navToggle) {
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu');
    })
}

if (navClose) {
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

//REMOVE MENU 
const navLink = document.querySelectorAll('.nav-link');

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

//Add blur to header
const scrollHeader = () =>{
    const header = document.getElementById('header')
    this.scrollY >= 50 ? header.classList.add('scroll-header')
                       : header.classList.remove('scroll-header')
}
window.addEventListener('scroll',scrollHeader);


const testSwiper = new Swiper(".test-swiper", {
      pagination: {
        el: ".swiper-pagination",
        dynamicBullets: true,
      },
});

//SCROLL REVEAL
const sr = ScrollReveal({
    origin : 'top',
    distance : '60px',
    duration : 2500,
    delay : 400,
    return: true,
})

sr.reveal(`.home-container, .about-image, .services-cont-1, .services-data, .test-container, .contact-form`)
sr.reveal(`.about-desc-1` , {origin: 'left'});
sr.reveal(`.about-info-2, .footer-container`, {origin:'bottom'});
sr.reveal(`.services-cont-2` ,{Interface : 100});
sr.reveal(`.contact-desc`, {origin:'right'});

