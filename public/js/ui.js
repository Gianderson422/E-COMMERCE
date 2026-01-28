function initHeroBubbles() {
    const wrap = document.querySelector('.hero__bubbles');
    if (!wrap) return;

    const COLORS = ['#FF3CAC', '#FFB302', '#FFD3A5'];

    for (let i = 0; i < 22; i++) {
        const size = 8 + Math.random() * 22;
        const bubble = document.createElement('span');

        bubble.classList.add('bubble');
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}%`;
        bubble.style.animationDuration = `${5 + Math.random() * 7}s`;
        bubble.style.animationDelay = `${Math.random() * 3}s`;

        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        bubble.style.background = `radial-gradient(circle, rgba(255,255,255,.35) 0%, ${color} 80%)`;

        wrap.appendChild(bubble);
    }
}

function renderProducts(list = products) {
    if (!list) return;

    const grid = document.querySelector('.products-grid');
    if (!grid) return;

    grid.innerHTML = '';

    list.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <img src="${product.image}" class="product-card__image" alt="${product.name}">
            <div class="product-card__info">
                <span class="product-card__category">${product.category}</span>
                <h3 class="product-card__title">${product.name}</h3>
                <div class="product-card__footer">
                    <span class="product-card__price">R$ ${product.price}</span>
                    <button class="product-card__button">Adicionar</button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function renderFeaturedProducts() {
    const grid = document.querySelector('#featured-products');
    if (!grid || typeof products === 'undefined') return;

    const featured = products.filter(p => p.featured);

    grid.innerHTML = '';

    featured.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <img src="${product.image}" class="product-card__image" alt="${product.name}">
            <div class="product-card__info">
                <span class="product-card__category">${product.category}</span>
                <h3 class="product-card__title">${product.name}</h3>
                <div class="product-card__footer">
                    <span class="product-card__price">R$ ${product.price}</span>
                    <button class="product-card__button">Adicionar</button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}


function initProductFilter() {
    const filter = document.querySelector('.products-filter');
    if (!filter || typeof products === 'undefined') return;

    const toggle = filter.querySelector('.filter-toggle');
    const buttons = filter.querySelectorAll('[data-category]');

    toggle.addEventListener('click', () => {
        filter.classList.toggle('is-open');
    });

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;

            buttons.forEach(b => b.classList.remove('is-active'));
            button.classList.add('is-active');

            const filtered =
                category === 'all'
                    ? products
                    : products.filter(p => p.category === category);

            renderProducts(filtered);

            toggle.innerHTML = `
                ${button.textContent}
                <span class="filter-arrow">▾</span>
            `;

            filter.classList.remove('is-open');
        });
    });
}

function applyCategoryFromURL() {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');

    if (!category || typeof products === 'undefined') return;

    const filtered =
        category === 'all'
            ? products
            : products.filter(p => p.category === category);

    renderProducts(filtered);

    // Atualiza o botão ativo do filtro
    const buttons = document.querySelectorAll('[data-category]');
    buttons.forEach(button => {
        button.classList.toggle(
            'is-active',
            button.dataset.category === category
        );
    });

    // Atualiza texto do toggle
    const activeButton = document.querySelector(
        `[data-category="${category}"]`
    );

    if (activeButton) {
        const toggle = document.querySelector('.filter-toggle');
        toggle.innerHTML = `
            ${activeButton.textContent}
            <span class="filter-arrow">▾</span>
        `;
    }
}

function renderCarouselProducts() {
    const carousel = document.querySelector('#products-carousel');
    if (!carousel || typeof products === 'undefined') return;

    carousel.innerHTML = '';

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <img src="${product.image}" class="product-card__image" alt="${product.name}">
            <div class="product-card__info">
                <span class="product-card__category">${product.category}</span>
                <h3 class="product-card__title">${product.name}</h3>
                <div class="product-card__footer">
                    <span class="product-card__price">R$ ${product.price}</span>
                    <button class="product-card__button">Adicionar</button>
                </div>
            </div>
        `;

        carousel.appendChild(card);
    });
}

function initCarouselControls() {
    const carousel = document.querySelector('#products-carousel');
    if (!carousel) return;

    const prev = document.querySelector('[data-carousel-prev]');
    const next = document.querySelector('[data-carousel-next]');

    const scrollAmount = 300;

    prev.addEventListener('click', () => {
        carousel.scrollLeft -= scrollAmount;
    });

    next.addEventListener('click', () => {
        carousel.scrollLeft += scrollAmount;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initHeroBubbles();

    if (document.body.dataset.page === 'products') {
        renderProducts();
        initProductFilter();
        applyCategoryFromURL();
    }

    if (document.body.dataset.page === 'home') {
        renderFeaturedProducts();
        renderCarouselProducts();
        initCarouselControls();
    }
});





