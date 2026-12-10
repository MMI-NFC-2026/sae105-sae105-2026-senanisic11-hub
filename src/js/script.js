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
const carousel = document.querySelector('.cards-grid');
const carouselButtons = document.querySelectorAll('.carousel-controls .btn-circle');

if (carousel && carouselButtons.length >= 2) {
  const prevButton = carouselButtons[0];
  const nextButton = carouselButtons[1];
  const premierItem = document.querySelector('.cards-grid .card');

  // Défilement au clic sur le bouton précédent
  prevButton.addEventListener('click', () => {
    const scrollAmount = premierItem ? premierItem.clientWidth : 260;
    carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  // Défilement au clic sur le bouton suivant
  nextButton.addEventListener('click', () => {
    const scrollAmount = premierItem ? premierItem.clientWidth : 260;
    carousel.scrollBy({ left: +scrollAmount, behavior: 'smooth' });
  });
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