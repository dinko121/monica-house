// Lightbox functionality
// Lightbox functionality
// Add navigation buttons
// Lightbox functionality

const images = Array.from(document.querySelectorAll('.gallery-container img'));
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close');

// Add navigation buttons
let prevBtn = document.getElementById('prev');
let nextBtn = document.getElementById('next');
if (!prevBtn || !nextBtn) {
    prevBtn = document.createElement('span');
    nextBtn = document.createElement('span');
    prevBtn.id = 'prev';
    nextBtn.id = 'next';
    prevBtn.textContent = '⟨';
    nextBtn.textContent = '⟩';
    prevBtn.style.cssText = 'position:absolute;left:2rem;top:50%;font-size:2.5rem;color:#fff;cursor:pointer;z-index:1010;user-select:none;';
    nextBtn.style.cssText = 'position:absolute;right:2rem;top:50%;font-size:2.5rem;color:#fff;cursor:pointer;z-index:1010;user-select:none;';
    lightbox.appendChild(prevBtn);
    lightbox.appendChild(nextBtn);
}

let currentIndex = 0;

function showImage(index) {
    currentIndex = index;
    lightboxImg.src = images[index].src;
    lightboxImg.alt = images[index].alt;
    lightbox.style.display = 'flex';
}

images.forEach((img, idx) => {
    img.addEventListener('click', () => {
        showImage(idx);
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

prevBtn.addEventListener('click', e => {
    e.stopPropagation();
    showImage((currentIndex - 1 + images.length) % images.length);
});

nextBtn.addEventListener('click', e => {
    e.stopPropagation();
    showImage((currentIndex + 1) % images.length);
});

/*/
Къща за гости Моника
Спокойствие, уют и природа в село Горна Брезница, България

Двор през нощта Двор през деня Градина и фасада
Добре дошли!
Къща за гости Моника се намира в село Горна Брезница, България — тих и живописен район, подходящ за отдих, семейни събирания и бягство от шума на града. Насладете се на просторен двор, удобства и уютна атмосфера.

Разполагаме с красива градина, места за сядане на открито и приятна атмосфера както през деня, така и вечер.

За района
Село Горна Брезница се намира в подножието на Пирин планина и предлага прекрасни възможности за разходки сред природата, планински туризъм и посещение на минерални извори. Районът е известен с чистия въздух, гостоприемните хора и традиционната българска култура.

Контакти
Телефон за връзка: 0876 305 432

Очаквайте още!
Скоро ще добавим още снимки и полезна информация за престоя, цените и възможностите в района.

Благодарим Ви за интереса към Къща за гости Моника!

© 2025 Къща за гости Моника, Горна Брезница. Всички права запазени.  /*/