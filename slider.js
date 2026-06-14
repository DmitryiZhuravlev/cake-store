const track = document.querySelector('.slider-track');
const cards = document.querySelectorAll('.card-central');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const slider = document.querySelector('.slider');

let currentIndex = 1; 

function centerCard(index) {
    const card = cards[index];

    const cardRect = card.getBoundingClientRect();
    const cardCenter = cardRect.left + cardRect.width / 2;

    const viewportCenter = window.innerWidth / 2;

    const currentTransform = getComputedStyle(track).transform;
    let currentTranslateX = 0;

    if (currentTransform !== 'none') {
        const matrix = new DOMMatrix(currentTransform);
        currentTranslateX = matrix.m41;
    }

    const diff = viewportCenter - cardCenter;

    track.style.transform = `translateX(${currentTranslateX + diff}px)`;
}

function updateActive(newIndex) {
    cards[currentIndex].classList.remove('active');
    currentIndex = newIndex;
    cards[currentIndex].classList.add('active');
    centerCard(currentIndex);
}

function next() {
    if (currentIndex < cards.length - 1) {
        updateActive(currentIndex + 1);
    }
}

function prev() {
    if (currentIndex > 0) {
        updateActive(currentIndex - 1);
    }
}

prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);

window.addEventListener('load', () => {
    cards[currentIndex].classList.add('active');
    centerCard(currentIndex);
});

window.addEventListener('resize', () => {
    centerCard(currentIndex);
});