const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const header = $('#header');
const nav = $('#nav');
const menuToggle = $('#menuToggle');
const toTop = $('#toTop');
const toast = $('#toast');
const menuGrid = $('#menuGrid');
const menuFilters = $('#menuFilters');
const galleryGrid = $('#galleryGrid');
const reviewCard = $('#reviewCard');
const cursorGlow = $('.cursor-glow');
let currentReview = 0;

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    toTop.classList.toggle('visible', window.scrollY > 600);
});

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuToggle.classList.toggle('active');
});

$$('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuToggle.classList.remove('active');
    });
});

toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.addEventListener('mousemove', (event) => {
    cursorGlow.style.transform = `translate(${event.clientX - 180}px, ${event.clientY - 180}px)`;
});

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3200);
}

function formatPrice(price) {
    return new Intl.NumberFormat('uk-UA').format(price) + ' ₴';
}

function getCategories() {
    return ['Усе', ...new Set(menuItems.map(item => item.category))];
}

function renderFilters() {
    menuFilters.innerHTML = getCategories().map((category, index) => `
        <button class="filter-btn ${index === 0 ? 'active' : ''}" data-category="${category}">${category}</button>
    `).join('');

    $$('.filter-btn', menuFilters).forEach(button => {
        button.addEventListener('click', () => {
            $$('.filter-btn', menuFilters).forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            renderMenu(button.dataset.category);
        });
    });
}

function renderMenu(category = 'Усе') {
    const filtered = category === 'Усе' ? menuItems : menuItems.filter(item => item.category === category);
    menuGrid.innerHTML = filtered.map((item, index) => `
        <article class="menu-card reveal ${index % 3 === 1 ? 'delay-1' : index % 3 === 2 ? 'delay-2' : ''}">
            <div class="menu-img-wrap">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <span>${item.tag}</span>
            </div>
            <div class="menu-card-body">
                <div class="menu-card-top">
                    <h3>${item.title}</h3>
                    <strong>${formatPrice(item.price)}</strong>
                </div>
                <p>${item.description}</p>
                <div class="menu-meta">
                    <span>${item.category}</span>
                    <span>${item.weight}</span>
                </div>
            </div>
        </article>
    `).join('');
    observeReveals();
}

function renderGallery() {
    galleryGrid.innerHTML = galleryItems.map((item, index) => `
        <button class="gallery-item reveal ${index === 0 || index === 5 ? 'wide' : ''}" data-index="${index}">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <span>${item.title}</span>
        </button>
    `).join('');

    $$('.gallery-item').forEach(item => {
        item.addEventListener('click', () => openModal(Number(item.dataset.index)));
    });
}

function renderStars(rating) {
    return Array.from({ length: 5 }, (_, i) => `<i class="fa-${i < rating ? 'solid' : 'regular'} fa-star"></i>`).join('');
}

function renderReview() {
    const review = reviews[currentReview];
    reviewCard.innerHTML = `
        <div class="stars">${renderStars(review.rating)}</div>
        <blockquote>“${review.text}”</blockquote>
        <div class="review-author">
            <div class="avatar">${review.author[0]}</div>
            <div>
                <strong>${review.author}</strong>
                <span>${review.meta}</span>
            </div>
        </div>
    `;
}

$('#prevReview').addEventListener('click', () => {
    currentReview = (currentReview - 1 + reviews.length) % reviews.length;
    renderReview();
});

$('#nextReview').addEventListener('click', () => {
    currentReview = (currentReview + 1) % reviews.length;
    renderReview();
});

setInterval(() => {
    currentReview = (currentReview + 1) % reviews.length;
    renderReview();
}, 7000);

function openModal(index) {
    const modal = $('#galleryModal');
    const modalImage = $('#modalImage');
    const modalCaption = $('#modalCaption');
    const item = galleryItems[index];

    modalImage.src = item.image;
    modalImage.alt = item.title;
    modalCaption.textContent = item.caption;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
    const modal = $('#galleryModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

$('#modalClose').addEventListener('click', closeModal);
$('#galleryModal').addEventListener('click', event => {
    if (event.target.id === 'galleryModal') closeModal();
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeModal();
});

$('#bookingForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const phone = String(formData.get('phone')).trim();

    if (!form.checkValidity()) {
        form.reportValidity();
        showToast('Заповни обов’язкові поля для бронювання.');
        return;
    }

    if (!/^\+?\d[\d\s()\-]{8,}$/.test(phone)) {
        showToast('Введи коректний номер телефону.');
        return;
    }

    showToast('Заявку прийнято! Для реального сайту підключи відправку в Telegram або email.');
    form.reset();
});

let observer;
function observeReveals() {
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    $$('.reveal').forEach(element => observer.observe(element));
}

$('#year').textContent = new Date().getFullYear();
renderFilters();
renderMenu();
renderGallery();
renderReview();
observeReveals();
