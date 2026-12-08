// ===== FRUVELLA NAVIGATION & REVEAL EFFECTS =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');
const whatsappBtn = document.getElementById('whatsappBtn');

window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });
}

navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks?.classList.remove('open');
        hamburger?.classList.remove('active');
        hamburger?.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });
});

// Highlight navigation according to the section currently in view.
const trackedSections = document.querySelectorAll('section[id]');
function highlightNav() {
    const marker = window.scrollY + 150;
    let currentId = 'home';
    trackedSections.forEach(section => {
        if (marker >= section.offsetTop) currentId = section.id;
    });
    navLinkItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
}
window.addEventListener('scroll', highlightNav, { passive: true });
highlightNav();

// Gentle reveal animations; content remains visible if reduced motion is preferred.
const revealTargets = document.querySelectorAll('.about-text, .about-images, .menu-header, .product-card, .experience-text, .experience-image, .order-step');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    revealTargets.forEach(el => el.classList.add('reveal-pending'));
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
}

if (whatsappBtn) {
    whatsappBtn.style.opacity = '0';
    whatsappBtn.style.transform = 'translateY(18px)';
    window.addEventListener('load', () => {
        window.setTimeout(() => {
            whatsappBtn.style.transition = 'opacity .45s ease, transform .45s ease';
            whatsappBtn.style.opacity = '1';
            whatsappBtn.style.transform = 'translateY(0)';
        }, 500);
    });
}


// ===== FRUVELLA TAHAP 3: FIXED PRICE & PO INFORMATION (ORDER ALWAYS AVAILABLE) =====
(() => {
    const cart = new Map();
    const UNIT_PRICE = 15000;
    const PO_START = '2026-12-11';
    const PO_END = '2026-12-16';
    const PO_LABEL = '11–16 Desember 2026';
    const ADMIN_WHATSAPP = '62882003598967';
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const form = document.getElementById('customerOrderForm');
    const result = document.getElementById('orderResult');
    const receipt = document.getElementById('orderReceipt');
    const sendWhatsApp = document.getElementById('sendWhatsApp');
    const address = document.getElementById('customerAddress');
    const addressLabel = document.getElementById('addressLabel');
    const poStatus = document.getElementById('poStatus');
    const addButtons = [...document.querySelectorAll('.add-to-order')];
    if (!cartItems || !form) return;

    const money = value => new Intl.NumberFormat('id-ID', {
        style: 'currency', currency: 'IDR', maximumFractionDigits: 0
    }).format(value);

    // PO dates are informational only. Ordering remains available at all times.
    function updatePoState() {
        addButtons.forEach(button => {
            button.disabled = false;
            button.textContent = '+ Tambah ke pesanan';
            button.setAttribute('aria-disabled', 'false');
        });
        const submit = form.querySelector('button[type="submit"]');
        if (submit) {
            submit.disabled = false;
            submit.textContent = 'BUAT RINGKASAN PESANAN →';
        }
        if (poStatus) {
            poStatus.innerHTML = `<strong>Informasi Pre-Order Fruvella</strong><span>${PO_LABEL} · ${money(UNIT_PRICE)} per produk</span><small>Pemesanan melalui website tetap dapat dilakukan kapan saja. Jadwal PO: ${PO_LABEL}.</small>`;
            poStatus.dataset.state = 'information';
        }
        return true;
    }

    function renderCart() {
        const entries = [...cart.entries()];
        const totalQty = entries.reduce((sum, [, qty]) => sum + qty, 0);
        const total = totalQty * UNIT_PRICE;
        cartCount.textContent = `${totalQty} item`;
        cartItems.innerHTML = '';
        if (!entries.length) {
            cartItems.innerHTML = '<p class="empty-cart">Belum ada menu dipilih. Silakan pilih smoothies untuk mulai memesan.</p>';
        } else {
            entries.forEach(([name, qty]) => {
                const row = document.createElement('div');
                row.className = 'cart-row';
                const details = document.createElement('div');
                const title = document.createElement('span');
                title.className = 'cart-name';
                title.textContent = name;
                const price = document.createElement('small');
                price.className = 'cart-line-price';
                price.textContent = `${qty} × ${money(UNIT_PRICE)} = ${money(qty * UNIT_PRICE)}`;
                details.append(title, price);
                const controls = document.createElement('div');
                controls.className = 'cart-controls';
                const minus = document.createElement('button');
                minus.type = 'button'; minus.textContent = '−'; minus.setAttribute('aria-label', `Kurangi ${name}`);
                minus.addEventListener('click', () => changeQty(name, -1));
                const amount = document.createElement('span');
                amount.className = 'cart-qty'; amount.textContent = qty;
                const plus = document.createElement('button');
                plus.type = 'button'; plus.textContent = '+'; plus.setAttribute('aria-label', `Tambah ${name}`);
                plus.addEventListener('click', () => changeQty(name, 1));
                controls.append(minus, amount, plus);
                row.append(details, controls);
                cartItems.append(row);
            });
        }
        cartTotal.textContent = money(total);
        result.hidden = true;
    }

    function changeQty(name, delta) {
        const next = (cart.get(name) || 0) + delta;
        if (next <= 0) cart.delete(name); else cart.set(name, next);
        renderCart();
    }

    addButtons.forEach(button => {
        button.addEventListener('click', () => {
            changeQty(button.dataset.product, 1);
            document.getElementById('order').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    document.querySelectorAll('input[name="fulfillment"]').forEach(input => {
        input.addEventListener('change', () => {
            const delivery = document.querySelector('input[name="fulfillment"]:checked')?.value === 'Delivery';
            addressLabel.textContent = delivery ? 'Alamat pengantaran' : 'Alamat / catatan lokasi (opsional)';
            address.required = delivery;
            address.placeholder = delivery ? 'Masukkan alamat lengkap untuk pengantaran' : 'Alamat atau patokan lokasi jika diperlukan';
        });
    });

    form.addEventListener('submit', event => {
        event.preventDefault();

        // Validasi dibuat eksplisit agar pengguna selalu mendapat petunjuk
        // ketika menekan tombol ringkasan, bukan tombol seolah tidak merespons.
        if (!cart.size) {
            alert('Pilih minimal satu menu smoothies terlebih dahulu. Tekan tombol + Tambah ke pesanan pada menu yang kamu inginkan.');
            document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
        }

        const nameInput = document.getElementById('customerName');
        const phoneInput = document.getElementById('customerPhone');
        const fulfillment = form.querySelector('input[name="fulfillment"]:checked')?.value || 'Pickup';
        if (!nameInput.value.trim()) {
            alert('Nama lengkap belum diisi.');
            nameInput.focus();
            return;
        }
        if (!phoneInput.value.trim()) {
            alert('Nomor WhatsApp belum diisi.');
            phoneInput.focus();
            return;
        }
        if (fulfillment === 'Delivery' && !address.value.trim()) {
            alert('Alamat pengantaran wajib diisi untuk pilihan Delivery.');
            address.focus();
            return;
        }

        const data = new FormData(form);
        const totalQty = [...cart.values()].reduce((sum, qty) => sum + qty, 0);
        const total = totalQty * UNIT_PRICE;
        const lines = [...cart.entries()].map(([name, qty]) => `- ${name} x ${qty} @ ${money(UNIT_PRICE)} = ${money(qty * UNIT_PRICE)}`);
        const jakartaDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
        const orderId = `FV-${jakartaDate.replaceAll('-', '')}-${String(Date.now()).slice(-4)}`;
        const summary = [
            'PRE-ORDER FRUVELLA', `Kode draft: ${orderId}`, `Periode PO: ${PO_LABEL}`,
            `Nama: ${data.get('customerName')}`, `WhatsApp: ${data.get('customerPhone')}`,
            '', 'Pesanan:', ...lines, '', `Jumlah produk: ${totalQty}`,
            `Harga per produk: ${money(UNIT_PRICE)}`, `TOTAL PRODUK: ${money(total)}`,
            'Biaya delivery (jika ada): dikonfirmasi admin, belum termasuk total produk.',
            `Metode: ${data.get('fulfillment')}`,
            `Alamat/catatan lokasi: ${data.get('customerAddress') || '-'}`,
            `Catatan: ${data.get('orderNotes') || '-'}`
        ].join('\n');
        receipt.textContent = summary;
        result.hidden = false;
        try { localStorage.setItem('fruvella-order-draft', JSON.stringify({ orderId, summary, savedAt: new Date().toISOString() })); } catch (_) { /* storage may be unavailable */ }
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    sendWhatsApp?.addEventListener('click', () => {
        if (!receipt.textContent.trim()) {
            alert('Buat ringkasan pesanan terlebih dahulu.');
            return;
        }
        const message = `${receipt.textContent}\n\nPesanan ini dikirim melalui website Fruvella.`;
        const whatsappUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });

    document.getElementById('copyOrder')?.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(receipt.textContent);
            document.getElementById('copyOrder').textContent = 'TERSALIN';
        } catch (_) {
            const range = document.createRange(); range.selectNodeContents(receipt);
            const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
            document.getElementById('copyOrder').textContent = 'PILIH TEKS UNTUK DISALIN';
        }
    });

    updatePoState();
    renderCart();
})();
