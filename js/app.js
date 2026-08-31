/* ============================================================
   ECCLESIA SACRA — JavaScript (Vanilla)
   Interatividade: Menu, Carrinho, Busca, Header Sticky
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Referências DOM ----
  const header        = document.getElementById('main-header');
  const menuToggle    = document.getElementById('menu-toggle');
  const menuClose     = document.getElementById('menu-close');
  const mobileDrawer  = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const searchToggle  = document.getElementById('search-toggle');
  const searchClose   = document.getElementById('search-close');
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput   = document.getElementById('search-input');
  const cartBadge     = document.getElementById('cart-badge');
  const cartToast     = document.getElementById('cart-toast');
  const toastMessage  = document.getElementById('toast-message');

  let cartCount = 0;
  let toastTimeout = null;

  // ============================================================
  // HEADER STICKY
  // ============================================================
  const announcementBar = document.getElementById('announcement-bar');

  function handleScroll() {
    const offset = announcementBar ? announcementBar.offsetHeight : 0;
    if (window.scrollY > offset) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ============================================================
  // MENU MOBILE
  // ============================================================
  function openMobileMenu() {
    if (!mobileDrawer || !mobileOverlay) return;
    mobileDrawer.classList.add('active');
    mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mobileDrawer || !mobileOverlay) return;
    mobileDrawer.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', openMobileMenu);
  }

  if (menuClose) {
    menuClose.addEventListener('click', closeMobileMenu);
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMobileMenu);
  }

  // Fechar menu com tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileMenu();
      closeSearch();
    }
  });

  // Fechar menu ao clicar em links
  const mobileLinks = mobileDrawer ? mobileDrawer.querySelectorAll('a') : [];
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Se não for link externo, fecha menu
      if (!link.getAttribute('target')) {
        closeMobileMenu();
      }
    });
  });

  // ============================================================
  // BUSCA OVERLAY
  // ============================================================
  function openSearch() {
    if (!searchOverlay || !searchInput) return;
    searchOverlay.classList.add('active');
    setTimeout(() => searchInput.focus(), 300);
  }

  function closeSearch() {
    if (!searchOverlay || !searchInput) return;
    searchOverlay.classList.remove('active');
    searchInput.value = '';
  }

  if (searchToggle) {
    searchToggle.addEventListener('click', openSearch);
  }

  if (searchClose) {
    searchClose.addEventListener('click', closeSearch);
  }

  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query) {
          showToast(`Buscando por: <strong class="text-gold">"${query}"</strong>`);
          closeSearch();
        }
      }
    });
  }

  // ============================================================
  // CARRINHO DE COMPRAS
  // ============================================================
  function addToCart(productName, price) {
    cartCount++;
    updateCartBadge();
    showToast(`<span class="toast-gold">✦</span> <strong>${productName}</strong> adicionado ao carrinho (<span class="toast-gold">${price}</span>)`);
  }

  function updateCartBadge() {
    if (cartBadge) {
      cartBadge.textContent = cartCount;
      cartBadge.style.display = cartCount > 0 ? 'flex' : 'none';
    }
  }

  function showToast(message) {
    if (!cartToast || !toastMessage) return;
    if (toastTimeout) clearTimeout(toastTimeout);

    toastMessage.innerHTML = message;
    cartToast.classList.add('show');

    toastTimeout = setTimeout(() => {
      cartToast.classList.remove('show');
    }, 3500);
  }

  // Expor globalmente para os botões inline onclick
  window.addToCart = addToCart;

  // ============================================================
  // SMOOTH SCROLL PARA ÂNCORAS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Inicialização
  updateCartBadge();
  handleScroll();

  console.log('✦ Ecclesia Sacra — Interface Carregada');
});
