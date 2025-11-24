const slider = document.querySelector('.services-slider');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');

prevBtn.addEventListener('click', () => {
    slider.scrollBy({
        left: -300,
        behavior: 'smooth'
    });
});

nextBtn.addEventListener('click', () => {
    slider.scrollBy({
        left: 300,
        behavior: 'smooth'
    });
});
