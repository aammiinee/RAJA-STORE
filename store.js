(() => {
    const products = [...document.querySelectorAll('.product-card')].map((card, index) => ({
        id: String(index),
        name: card.querySelector('.product-title').textContent.trim(),
        price: Number(card.querySelector('.product-price').textContent.match(/\d+/)[0]),
        category: card.dataset.category,
        card
    }));
    const dialog = document.querySelector('#panier');
    const list = document.querySelector('#cart-items');
    const total = document.querySelector('#cart-total');
    const badge = document.querySelector('.cart-badge');
    let cart = {};
    try {
        const saved = JSON.parse(localStorage.getItem('raja-cart') || '{}');
        for (const product of products) {
            const quantity = saved[product.id];
            if (Number.isInteger(quantity) && quantity > 0) cart[product.id] = Math.min(quantity, 99);
        }
    } catch { /* The cart remains available in memory. */ }

    function renderCart() {
        try { localStorage.setItem('raja-cart', JSON.stringify(cart)); } catch { /* Storage may be unavailable. */ }
        list.replaceChildren();
        let count = 0;
        let amount = 0;
        for (const product of products) {
            const quantity = cart[product.id] || 0;
            if (!quantity) continue;
            count += quantity;
            amount += quantity * product.price;
            const row = document.createElement('li');
            row.className = 'cart-row';
            const label = document.createElement('span');
            label.textContent = `${product.name} · ${quantity} × ${product.price} MAD`;
            const remove = document.createElement('button');
            remove.type = 'button';
            remove.className = 'btn btn-sm btn-outline-secondary';
            remove.textContent = 'Retirer un';
            remove.addEventListener('click', () => {
                if (--cart[product.id] <= 0) delete cart[product.id];
                renderCart();
            });
            row.append(label, remove);
            list.append(row);
        }
        if (!count) {
            const empty = document.createElement('li');
            empty.textContent = 'Votre panier est vide.';
            list.append(empty);
        }
        badge.textContent = count;
        total.textContent = `${amount} MAD`;
    }

    for (const product of products) {
        const button = product.card.querySelector('.btn-add-cart');
        let timer;
        button.addEventListener('click', () => {
            cart[product.id] = Math.min((cart[product.id] || 0) + 1, 99);
            renderCart();
            button.textContent = 'Ajouté !';
            clearTimeout(timer);
            timer = setTimeout(() => {
                button.innerHTML = '<i class="fas fa-cart-plus" aria-hidden="true"></i> Ajouter au Panier';
            }, 1500);
        });
    }
    document.querySelector('#open-cart').addEventListener('click', () => dialog.showModal());
    document.querySelector('#close-cart').addEventListener('click', () => dialog.close());

    const filters = [...document.querySelectorAll('[data-filter]')];
    function filterProducts(category) {
        for (const product of products) {
            product.card.parentElement.hidden = category !== 'tous' && product.category !== category;
        }
        for (const filter of filters) filter.setAttribute('aria-pressed', String(filter.dataset.filter === category));
    }
    for (const filter of filters) {
        filter.addEventListener('click', () => {
            filterProducts(filter.dataset.filter);
            document.querySelector('#produits').scrollIntoView({ behavior: 'smooth' });
        });
    }
    document.querySelector('#discover').addEventListener('click', () => filterProducts('tous'));
    renderCart();
    filterProducts('tous');
})();
