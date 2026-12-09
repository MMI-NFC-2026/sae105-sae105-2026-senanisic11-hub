/* ==========================================================================
   1. MENU RÉTRACTABLE ACCESSIBLE (MOBILE)
   Page où l'on voit cette interaction : visible sur toutes les pages du site,
   notamment https://ton-domaine.fr/index.html (en format mobile < 768px)
   ========================================================================== */
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  // Fonction utilitaire pour ouvrir ou fermer le menu proprement
  function setMenuState(isOpen) {
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mainNav.classList.toggle('is-open', isOpen);
    // Contrôle du défilement : bloque le scroll de la page quand le menu est ouvert
    document.body.classList.toggle('no-scroll', isOpen);
  }

  // Ouverture / fermeture au clic sur le bouton burger
  menuToggle.addEventListener('click', () => {
    const isCurrentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setMenuState(!isCurrentlyOpen);
  });

  // Fermeture avec la touche Échap (accessibilité clavier)
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
      setMenuState(false);
      menuToggle.focus();
    }
  });

  // Fermeture automatique si l'utilisateur clique sur un lien du menu
  const navLinks = mainNav.querySelectorAll('a');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setMenuState(false);
    });
  });
}


/* ==========================================================================
   2. CARROUSEL DES PRODUCTEURS (BOUTONS PRÉCÉDENT / SUIVANT)
   Page où l'on voit cette interaction : https://ton-domaine.fr/index.html
   (section « Nos producteurs »)
   ========================================================================== */
const carouselGrid = document.querySelector('.cards-grid');
const carouselButtons = document.querySelectorAll('.carousel-controls .btn-circle');

if (carouselGrid && carouselButtons.length >= 2) {
  const prevBtn = carouselButtons[0];
  const nextBtn = carouselButtons[1];
  const cards = Array.from(carouselGrid.querySelectorAll('.card'));
  let currentIndex = 0;

  // Détermine combien de cartes afficher selon la largeur d'écran (1 sur mobile, 3 sur desktop)
  function getVisibleCount() {
    return window.innerWidth >= 768 ? 3 : 1;
  }

  // Met à jour les cartes visibles et l'état des boutons Précédent / Suivant
  function updateCarousel() {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);

    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
    }

    cards.forEach((card, index) => {
      const isVisible = index >= currentIndex && index < currentIndex + visibleCount;
      card.style.display = isVisible ? 'flex' : 'none';
    });

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
  }

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      updateCarousel();
    }
  });

  nextBtn.addEventListener('click', () => {
    const maxIndex = Math.max(0, cards.length - getVisibleCount());
    if (currentIndex < maxIndex) {
      currentIndex += 1;
      updateCarousel();
    }
  });

  window.addEventListener('resize', updateCarousel);
  updateCarousel();
}


/* ==========================================================================
   3. FILTRAGE & RECHERCHE EN DIRECT DES PRODUCTEURS (INTERACTION CLIENT)
   Page où l'on voit cette interaction : https://ton-domaine.fr/producteurs.html
   ========================================================================== */
const filtersForm = document.querySelector('.filters-form');
const searchInput = document.querySelector('.search-bar input[type="search"], .filters-form input[type="search"]');
const categorySelect = document.querySelector('.filters-form select');
const producerCards = document.querySelectorAll('.producers-list .card, main .cards-grid .card');

if (filtersForm && producerCards.length > 0) {
  function filterProducers() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const selectedCategory = categorySelect ? categorySelect.value.trim().toLowerCase() : '';

    producerCards.forEach((card) => {
      const cardText = card.textContent.toLowerCase();
      const badge = card.querySelector('.badge');
      const badgeText = badge ? badge.textContent.trim().toLowerCase() : '';

      const matchesSearch = query === '' || cardText.includes(query);
      const matchesCategory =
        selectedCategory === '' || selectedCategory === 'tous' || badgeText.includes(selectedCategory);

      card.style.display = matchesSearch && matchesCategory ? 'flex' : 'none';
    });
  }

  filtersForm.addEventListener('submit', (event) => {
    event.preventDefault();
    filterProducers();
  });

  if (searchInput) {
    searchInput.addEventListener('input', filterProducers);
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', filterProducers);
  }
}