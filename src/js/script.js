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

/* ==========================================================================
   4. VISIONNEUSE D'IMAGES EN GRAND (LIGHTBOX)
   Pages où l'on voit cette interaction :
   - https://ton-domaine.fr/ferme-du-grand-jardin.html
   - https://ton-domaine.fr/verger-des-cotes.html
   ========================================================================== */
const ficheImages = document.querySelectorAll('.arch-media img, .gallery-grid img');

if (ficheImages.length > 0) {
  let currentPhotoIndex = 0;

  // Création de la modale de visionneuse dans le DOM
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image agrandie');
  lightbox.hidden = true;

  lightbox.innerHTML = `
    <div class="lightbox-content">
      <button type="button" class="btn-circle lightbox-close" aria-label="Fermer l’image">✕</button>
      <div class="lightbox-stage">
        <button type="button" class="btn-circle lightbox-prev" aria-label="Photo précédente">←</button>
        <figure class="lightbox-figure">
          <img src="" alt="">
          <figcaption class="lightbox-caption"></figcaption>
        </figure>
        <button type="button" class="btn-circle lightbox-next" aria-label="Photo suivante">→</button>
      </div>
    </div>
  `;

  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector('.lightbox-figure img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  // Fonction pour afficher la photo à l'index demandé
  const showPhoto = (index) => {
    currentPhotoIndex = (index + ficheImages.length) % ficheImages.length;
    const targetImg = ficheImages[currentPhotoIndex];

    lightboxImg.src = targetImg.src;
    lightboxImg.alt = targetImg.alt;

    // Récupère la légende <figcaption> si l'image est dans un <figure>
    const figure = targetImg.closest('figure');
    const figcaption = figure ? figure.querySelector('figcaption') : null;

    if (figcaption && figcaption.textContent.trim() !== '') {
      lightboxCaption.textContent = figcaption.textContent;
      lightboxCaption.hidden = false;
    } else {
      lightboxCaption.textContent = '';
      lightboxCaption.hidden = true;
    }
  };

  // Ouverture au clic sur une photo de la fiche
  ficheImages.forEach((img, index) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      showPhoto(index);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden'; // Bloque le scroll de la page derrière
      closeBtn.focus();
    });
  });

  // Fermeture et retour au même endroit de la fiche
  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    ficheImages[currentPhotoIndex].focus?.();
  };

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => showPhoto(currentPhotoIndex - 1));
  nextBtn.addEventListener('click', () => showPhoto(currentPhotoIndex + 1));

  // Fermeture au clic sur le fond sombre ou avec la touche Échap + flèches clavier
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target.classList.contains('lightbox-content')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showPhoto(currentPhotoIndex - 1);
    if (event.key === 'ArrowRight') showPhoto(currentPhotoIndex + 1);
  });
}