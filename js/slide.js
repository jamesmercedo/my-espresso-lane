const images = ['KV.jpg', 'Frame1.png', 'Frame3.png']
const slideshow = document.querySelector('.slideshow');

for (let i = 0; i < images.length; i++) {
    const img = document.createElement('img');
    img.src = `images/${images[i]}`;
    img.alt = `espresso${images[i + 1]}`;
    if (i === 0) {
        img.classList.add('active');
    }
    slideshow.appendChild(img);
}
console.log(slideshow);

let currentIndex = 0;
const changeImage = () => {
    const slides = document.querySelectorAll('.slideshow img');

    slides[currentIndex].classList.remove('active');

    currentIndex = (currentIndex + 1) % images.length;

    slides[currentIndex].classList.add('active');

}
setInterval(() => {
    changeImage();
}, 7000);