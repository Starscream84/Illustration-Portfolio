let currentIndex = 0;
let currentGallery = [];

const lightbox = document.getElementById('lightbox');
const lightboximg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
const lightboxText = document.querySelector('.lightbox-text');


function showImage () {
    lightboximg.src = currentGallery[currentIndex].src;
    lightboxText.textContent = currentGallery[currentIndex].dataset.title;
}

function nextImage() {
    currentIndex++;
    if (currentIndex >= currentGallery.length) {
        currentIndex = 0;
    }
    showImage();
}

function prevImage() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = currentGallery.length - 1;
    }
    showImage();
}

document.querySelectorAll('.thumb img').forEach(img => {
    img.addEventListener('click', () => {
        const gallery = img.closest('.grid');

        currentGallery = Array.from(gallery.querySelectorAll('img'));

        currentIndex = currentGallery.indexOf(img);

        showImage();
        lightbox.classList.add('active');
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    nextImage();
})

prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    prevImage();
})

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'ArrowRight') {
        nextImage();
    }

    if (e.key === 'ArrowLeft') {
        prevImage();
    }

    if (e.key === 'Escape') {
        lightbox.classList.remove('active');
    }
});