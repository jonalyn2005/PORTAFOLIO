// Funcionalidad del menú hamburguesa
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('nav a');

    // Toggle del menú hamburguesa
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevenir scroll del body cuando el menú está abierto
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Cerrar menú al hacer clic en el overlay (área oscura)
    navMenu.addEventListener('click', function(e) {
        if (e.target === navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Cerrar menú al redimensionar la ventana (para desktop)
    window.addEventListener('resize', function() {
        if (window.innerWidth > 995) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

const swiperProjects = new Swiper('.projects__swiper ', {
  loop: true,
  slidesPerView: 2.2,
  centeredSlides: true,
  spaceBetween: 30,
  grabCursor: true,
  speed: 600,
  effect: 'coverflow',
    coverflowEffect: {
      rotate: 15,
      depth: 200,
      modifier: 1,
      slideShadows: true,
    },
  
  breakpoints: {
    768: {
      slidesPerView: 2.5,
      spaceBetween: 40,
    },
    1024: {
      slidesPerView: 3.2,
      spaceBetween: 50,
    }
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,

  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  //autoplay: {
  //  delay: 3000,
  //  disableOnInteraction: false,
 // },

});