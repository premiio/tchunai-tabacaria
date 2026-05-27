// ====================================================
// BANCO DE DADOS DE PRODUTOS
// ====================================================
const products = [
    // --- ISQUEIROS ---
    { id: 1, name: "Isqueiro Vintage Latão Gravado", priceOriginal: 149.90, pricePromo: 99.90, image: "assets/produto-isqueiro.png", category: "isqueiros", promo: true, variations: null },
    { id: 2, name: "Isqueiro Maçarico 3 Chamas", priceOriginal: 85.00, pricePromo: 59.90, image: "assets/produto-isqueiro.png", category: "isqueiros", promo: false,
      variations: { type: 'Cores', options: ['Preto Fosco', 'Prata', 'Vermelho'] }
    },
    { id: 3, name: "Isqueiro Zippo Classic Chrome", priceOriginal: 199.90, pricePromo: 169.90, image: "assets/produto-isqueiro.png", category: "isqueiros", promo: true, variations: null },

    // --- SEDAS ---
    { id: 5, name: "Seda Cânhamo Organic King Size", priceOriginal: 12.00, pricePromo: 8.00, image: "assets/produto-seda.png", category: "sedas", promo: true, variations: null },
    { id: 6, name: "Seda Brown Alfafa Slim", priceOriginal: 10.00, pricePromo: 7.50, image: "assets/produto-seda.png", category: "sedas", promo: false, variations: null },

    // --- DICHAVADORES ---
    { id: 9, name: "Dichavador Madeira de Lei 4 Partes", priceOriginal: 89.00, pricePromo: 69.90, image: "assets/produto-dichavador.png", category: "dichavadores", promo: true, variations: null },
    { id: 10, name: "Dichavador Acrílico Transparente", priceOriginal: 35.00, pricePromo: 27.90, image: "assets/produto-dichavador.png", category: "dichavadores", promo: false,
      variations: { type: 'Cores', options: ['Transparente', 'Azul', 'Verde', 'Rosa'] }
    },

    // --- ACESSÓRIOS ---
    { id: 15, name: "Piteira de Vidro Borossilicato 6mm", priceOriginal: 25.00, pricePromo: 15.00, image: "assets/produto-seda.png", category: "acessorios", promo: true, variations: null },

    // --- BEBIDAS ---
    { id: 20, name: "Coca-Cola Lata 350ml", priceOriginal: 7.00, pricePromo: 6.00, image: "assets/logo.png", category: "bebidas", promo: false, variations: null },
    { id: 21, name: "Cerveja Heineken Long Neck", priceOriginal: 12.00, pricePromo: 9.90, image: "assets/logo.png", category: "bebidas", promo: true, variations: null },
    { id: 22, name: "Água Tônica Schweppes", priceOriginal: 6.00, pricePromo: 5.00, image: "assets/logo.png", category: "bebidas", promo: false, variations: null },

    // --- COMIDAS ---
    { id: 30, name: "Paçoca Rolha (Unidade)", priceOriginal: 1.50, pricePromo: 1.00, image: "assets/logo.png", category: "comidas", promo: false, variations: null },
    { id: 31, name: "Bala Halls", priceOriginal: 3.50, pricePromo: 2.50, image: "assets/logo.png", category: "comidas", promo: false,
      variations: { type: 'Sabores', options: ['Menta', 'Cereja', 'Extra Forte'] }
    },
    { id: 32, name: "Chiclete Trident", priceOriginal: 4.00, pricePromo: 3.50, image: "assets/logo.png", category: "comidas", promo: false,
      variations: { type: 'Sabores', options: ['Menta', 'Melancia', 'Tutti Frutti'] }
    },

    // --- CHURRASCO ---
    { id: 40, name: "Porção de Picanha Fatiada (500g)", priceOriginal: 90.00, pricePromo: 75.00, image: "assets/logo.png", category: "churrasco", promo: true, variations: null, requiresSchedule: true },
    { id: 41, name: "Frango Assado Completo (Domingo)", priceOriginal: 55.00, pricePromo: 45.00, image: "assets/logo.png", category: "churrasco", promo: false, variations: null, requiresSchedule: true },
    { id: 42, name: "Espetinho Misto (Carne e Linguiça)", priceOriginal: 15.00, pricePromo: 12.00, image: "assets/logo.png", category: "churrasco", promo: false, variations: null, requiresSchedule: true },
];

// ====================================================
// CONFIGURAÇÕES GLOBAIS
// ====================================================
const WHATSAPP_NUMBER = "5537999510966";

// ====================================================
// ESTADO DA APLICAÇÃO
// ====================================================
let cart = JSON.parse(localStorage.getItem('tchunai_cart')) || [];
let currentSlide = 0;
let carouselInterval = null;
let visibleProductsLimit = 8;
let currentCategory = 'todos';
let pendingProductToAdd = null; // Para o modal de variação

// ====================================================
// SELETORES DOM
// ====================================================
const carouselTrack       = document.getElementById('carouselTrack');
const indicators          = document.querySelectorAll('.indicator');
const promotionsGrid      = document.getElementById('promotionsGrid');
const productsGrid        = document.getElementById('productsGrid');
const filterButtons       = document.querySelectorAll('.filter-btn');

// Cart e Checkout Modals
const cartDrawer          = document.getElementById('cartDrawer');
const cartOverlay         = document.getElementById('cartOverlay');
const cartItemsContainer  = document.getElementById('cartItemsContainer');
const cartSubtotal        = document.getElementById('cartSubtotal');
const cartCountDesktop    = document.getElementById('cartCountDesktop');
const cartCountMobile     = document.getElementById('cartCountMobile');

const variationModal        = document.getElementById('variationModal');
const variationModalOverlay = document.getElementById('variationModalOverlay');
const checkoutModal         = document.getElementById('checkoutModal');
const checkoutModalOverlay  = document.getElementById('checkoutModalOverlay');

// ====================================================
// INICIALIZAÇÃO E LÓGICA DE HORÁRIO (CHURRASCO)
// ====================================================
function isChurrascoAvailable() {
    const now = new Date();
    const day = now.getDay(); // 0=Dom, 1=Seg... 5=Sex, 6=Sáb
    const hour = now.getHours();

    // Sexta (5) ou Sábado (6) após 18h
    if ((day === 5 || day === 6) && hour >= 18) {
        return true;
    }
    // Domingo (0) para o Frango Assado (opcionalmente) - Vamos liberar das 10h às 13h
    if (day === 0 && hour >= 10 && hour <= 13) {
        return true;
    }
    return false;
}

document.addEventListener('DOMContentLoaded', () => {
    renderPromotions();
    renderProducts('todos');
    updateCartUI();
    startCarousel();
    setupEventListeners();
    setupRevealAnimations();
    lucide.createIcons();
});

// ====================================================
// REVEAL ANIMATION (Intersection Observer)
// ====================================================
function setupRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });
    revealElements.forEach(el => observer.observe(el));
}

// ====================================================
// CARROSSEL HERO
// ====================================================
function startCarousel() { carouselInterval = setInterval(nextSlide, 5500); }
function stopCarousel() { clearInterval(carouselInterval); carouselInterval = null; }
function nextSlide() { currentSlide = (currentSlide + 1) % indicators.length; goToSlide(currentSlide); }
function goToSlide(index) {
    currentSlide = index;
    carouselTrack.style.transform = `translateX(-${index * 33.333}%)`;
    indicators.forEach((ind, idx) => ind.classList.toggle('active', idx === index));
}

// ====================================================
// RENDERIZAÇÃO DE PRODUTOS
// ====================================================
function formatCurrency(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function createProductCardHTML(product) {
    let badges = '';
    if (product.promo) badges += `<span class="badge badge-promo">PROMO</span>`;
    if (product.variations) badges += `<span class="badge badge-variation">+ Opções</span>`;

    let isAvailable = true;
    let btnText = "Adicionar";
    let btnIcon = "plus-circle";
    let cardClass = "product-card";

    if (product.requiresSchedule && !isChurrascoAvailable()) {
        isAvailable = false;
        btnText = "Indisponível Agora";
        btnIcon = "clock";
        cardClass += " unavailable";
    }

    return `
        <div class="${cardClass}" data-id="${product.id}">
            ${badges ? `<div class="badges-container">${badges}</div>` : ''}
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info-container">
                <h3 class="product-name" title="${product.name}">${product.name}</h3>
                <div class="product-pricing">
                    <span class="price-original">${product.priceOriginal ? formatCurrency(product.priceOriginal) : ''}</span>
                    <span class="price-promo">${formatCurrency(product.pricePromo)}</span>
                </div>
                <button
                    class="add-to-cart-btn"
                    id="btn-add-${product.id}"
                    onclick="${isAvailable ? `handleAddToCartClick(${product.id})` : 'return false;'}"
                    ${!isAvailable ? 'disabled' : ''}
                >
                    <i data-lucide="${btnIcon}"></i>
                    <span>${btnText}</span>
                </button>
            </div>
        </div>
    `;
}

function renderPromotions() {
    const promoProducts = products.filter(p => p.promo);
    promotionsGrid.innerHTML = promoProducts.map(createProductCardHTML).join('');
    lucide.createIcons();
}

function renderProducts(category) {
    currentCategory = category;
    const filtered = category === 'todos' ? products : products.filter(p => p.category === category);
    const visible = filtered.slice(0, visibleProductsLimit);
    productsGrid.innerHTML = visible.map(createProductCardHTML).join('');

    const loadMoreContainer = document.getElementById('loadMoreContainer');
    if (loadMoreContainer) {
        loadMoreContainer.style.display = filtered.length > visibleProductsLimit ? 'flex' : 'none';
    }
    lucide.createIcons();
    setupRevealAnimations();
}

// ====================================================
// LÓGICA DO CARRINHO E VARIAÇÕES
// ====================================================
function handleAddToCartClick(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (product.variations) {
        openVariationModal(product);
    } else {
        processAddToCart(product, null);
    }
}

function openVariationModal(product) {
    pendingProductToAdd = product;
    document.getElementById('varModalTitle').textContent = `Escolha: ${product.variations.type}`;

    let selectHTML = `<label style="display:block;margin-bottom:8px;font-weight:bold;">${product.variations.type}</label>`;
    selectHTML += `<select id="selectedVariation" class="form-select">`;
    product.variations.options.forEach(opt => {
        selectHTML += `<option value="${opt}">${opt}</option>`;
    });
    selectHTML += `</select>`;

    document.getElementById('varModalOptionsContainer').innerHTML = selectHTML;

    variationModal.classList.add('open');
    variationModalOverlay.classList.add('open');
}

function closeVariationModal() {
    variationModal.classList.remove('open');
    variationModalOverlay.classList.remove('open');
    pendingProductToAdd = null;
}

document.getElementById('confirmVariationBtn').addEventListener('click', () => {
    if (pendingProductToAdd) {
        const selectedVal = document.getElementById('selectedVariation').value;
        processAddToCart(pendingProductToAdd, selectedVal);
        closeVariationModal();
    }
});

function processAddToCart(product, variationValue) {
    // Procura se já existe um item exato (mesmo produto e mesma variação)
    const existingItemIndex = cart.findIndex(item => item.product.id === product.id && item.variation === variationValue);

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += 1;
    } else {
        cart.push({ product, quantity: 1, variation: variationValue });
    }

    saveCart();
    updateCartUI();
    openCart();

    // Feedback visual
    const btn = document.getElementById(`btn-add-${product.id}`);
    if (btn && !product.variations) {
        btn.classList.add('added');
        btn.innerHTML = `<i data-lucide="check"></i><span>Adicionado!</span>`;
        lucide.createIcons();
        setTimeout(() => {
            btn.classList.remove('added');
            btn.innerHTML = `<i data-lucide="plus-circle"></i><span>Adicionar</span>`;
            lucide.createIcons();
        }, 2000);
    }
}

function updateCartQty(index, amount) {
    cart[index].quantity += amount;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartUI();
}

function removeCartItem(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
}

function saveCart() { localStorage.setItem('tchunai_cart', JSON.stringify(cart)); }

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountDesktop.textContent = totalItems;
    cartCountMobile.textContent = totalItems;

    if (totalItems === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align:center; padding: 40px 20px; color:#a0a0a0;">
                <i data-lucide="shopping-bag" style="width: 48px; height: 48px; margin-bottom:16px;"></i>
                <p>Seu carrinho está vazio.</p>
            </div>
        `;
        cartSubtotal.textContent = formatCurrency(0);
        lucide.createIcons();
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img class="cart-item-img" src="${item.product.image}" alt="">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.product.name}</div>
                ${item.variation ? `<div class="cart-item-var">Variante: ${item.variation}</div>` : ''}
                <div class="cart-item-price">${formatCurrency(item.product.pricePromo * item.quantity)}</div>
                <div style="display:flex; justify-content:space-between; margin-top:8px; align-items:center;">
                    <div class="quantity-controller">
                        <button class="qty-btn" onclick="updateCartQty(${index}, -1)">−</button>
                        <span style="padding:0 8px; font-weight:bold;">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQty(${index}, 1)">+</button>
                    </div>
                    <button class="remove-item-btn" onclick="removeCartItem(${index})"><i data-lucide="trash-2"></i></button>
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.product.pricePromo * item.quantity), 0);
    cartSubtotal.textContent = formatCurrency(subtotal);
    lucide.createIcons();
}

function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
}
function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
}

// ====================================================
// CHECKOUT MODAL & WHATSAPP MSG GENERATION
// ====================================================
function openCheckoutModal() {
    if (cart.length === 0) return;
    closeCart();
    checkoutModal.classList.add('open');
    checkoutModalOverlay.classList.add('open');
}

function closeCheckoutModal() {
    checkoutModal.classList.remove('open');
    checkoutModalOverlay.classList.remove('open');
}

function sendWhatsAppOrder() {
    if (cart.length === 0) return;

    // Pegar dados do formulário
    const recebimento = document.querySelector('input[name="recebimento"]:checked').value;
    const endereco = document.getElementById('endereco').value;
    const pagamento = document.getElementById('pagamento').value;
    const precisaTroco = document.querySelector('input[name="precisaTroco"]:checked').value;
    const valorTroco = document.getElementById('valorTroco').value;

    let message = `*🔥 TCHUNAI TABACARIA — NOVO PEDIDO*\n\n`;
    message += `Olá! Gostaria de fazer o seguinte pedido:\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━━\n`;

    let subtotal = 0;
    cart.forEach(item => {
        const itemTotal = item.product.pricePromo * item.quantity;
        subtotal += itemTotal;
        message += `*${item.quantity}x* ${item.product.name} `;
        if (item.variation) message += `_(${item.variation})_ `;
        message += `— ${formatCurrency(itemTotal)}\n`;
    });

    message += `━━━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `*Total do Pedido: ${formatCurrency(subtotal)}*\n\n`;

    message += `📦 *Recebimento:* ${recebimento}\n`;
    if (recebimento === 'Entrega') {
        message += `📍 *Endereço:* ${endereco ? endereco : 'Não informado'}\n`;
    }

    message += `💳 *Pagamento:* ${pagamento}\n`;
    if (pagamento === 'Dinheiro' && precisaTroco === 'Sim') {
        message += `💵 *Troco para:* ${valorTroco ? valorTroco : 'Não informado'}\n`;
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    closeCheckoutModal();
}

// ====================================================
// EVENT LISTENERS
// ====================================================
function setupEventListeners() {

    // Efeito Scrolled no Header
    const siteHeader = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) siteHeader.classList.add('scrolled');
        else siteHeader.classList.remove('scrolled');
    });

    // Filtros de Categoria
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            visibleProductsLimit = 8;
            renderProducts(e.target.getAttribute('data-category'));
        });
    });

    // Carrossel Controles
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    if(prevBtn) prevBtn.addEventListener('click', () => { stopCarousel(); currentSlide = (currentSlide - 1 + indicators.length) % indicators.length; goToSlide(currentSlide); startCarousel(); });
    if(nextBtn) nextBtn.addEventListener('click', () => { stopCarousel(); nextSlide(); startCarousel(); });
    indicators.forEach(ind => ind.addEventListener('click', (e) => { stopCarousel(); goToSlide(parseInt(e.target.getAttribute('data-slide'))); startCarousel(); }));

    // Swipe Mobile no Carrossel
    let touchStartX = 0;
    if(carouselTrack) {
        carouselTrack.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; stopCarousel(); }, { passive: true });
        carouselTrack.addEventListener('touchend', (e) => {
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : (currentSlide = (currentSlide - 1 + indicators.length) % indicators.length, goToSlide(currentSlide));
            startCarousel();
        }, { passive: true });
    }

    // Modal Triggers (Variação e Carrinho)
    document.getElementById('cartToggle').addEventListener('click', openCart);
    document.getElementById('bottomCartBtn').addEventListener('click', openCart);
    document.getElementById('cartClose').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);
    document.getElementById('closeVarModal').addEventListener('click', closeVariationModal);
    document.getElementById('variationModalOverlay').addEventListener('click', closeVariationModal);

    // Modal Checkout Triggers
    document.getElementById('startCheckoutBtn').addEventListener('click', openCheckoutModal);
    document.getElementById('closeCheckoutModal').addEventListener('click', closeCheckoutModal);
    document.getElementById('checkoutModalOverlay').addEventListener('click', closeCheckoutModal);
    document.getElementById('sendWhatsAppBtn').addEventListener('click', sendWhatsAppOrder);

    // Botoes diretos do zap (Dúvidas - Header, Tab bar, Footer, Float)
    document.querySelectorAll('.supportWhatsAppBtn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const msg = "Olá! Acessei o site da Tchunai e gostaria de tirar uma dúvida.";
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
        });
    });

    // Lógica do Formulário de Checkout (mostrar/ocultar campos)
    const radioRecebimento = document.querySelectorAll('input[name="recebimento"]');
    const enderecoGroup = document.getElementById('enderecoGroup');
    radioRecebimento.forEach(radio => {
        radio.addEventListener('change', (e) => {
            enderecoGroup.style.display = e.target.value === 'Entrega' ? 'block' : 'none';
        });
    });

    const selectPagamento = document.getElementById('pagamento');
    const trocoGroup = document.getElementById('trocoGroup');
    selectPagamento.addEventListener('change', (e) => {
        trocoGroup.style.display = e.target.value === 'Dinheiro' ? 'block' : 'none';
    });

    const radioTroco = document.querySelectorAll('input[name="precisaTroco"]');
    const valorTrocoGroup = document.getElementById('valorTrocoGroup');
    radioTroco.forEach(radio => {
        radio.addEventListener('change', (e) => {
            valorTrocoGroup.style.display = e.target.value === 'Sim' ? 'block' : 'none';
        });
    });

    // Active Highlight nas Tabs Mobile
    const sections = ['inicio', 'produtos'];
    const tabItems = document.querySelectorAll('.tab-item[data-section]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(id => {
            const sec = document.getElementById(id);
            if (sec && window.scrollY >= (sec.offsetTop - 150)) current = id;
        });
        tabItems.forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-section') === current) tab.classList.add('active');
        });
    });

    // Botão Load More
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            visibleProductsLimit += 4;
            renderProducts(currentCategory);
        });
    }
}
