const backtoTop = document.querySelector('#backtoTop');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;

    if (scrolled > 500) {
        backtoTop.classList.add('show');
    } else {
        backtoTop.classList.remove('show');
    }
});

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        header.classList.add('fixed');
    }
    if (window.scrollY < 100) {
        header.classList.remove('fixed');
    }
});