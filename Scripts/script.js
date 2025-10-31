const swiper = new Swiper('.carrusel', {
  
  loop: true,
  grabCursor: true,
  slidesPerView: 'auto',
  
  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  
})