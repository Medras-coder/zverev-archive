document.addEventListener("DOMContentLoaded", () => {
  // Мобильное меню
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });
  }

  // Поиск и фильтрация каталога произведений
  const search = document.querySelector("#work-search");
  const genre = document.querySelector("#genre-filter");
  const type = document.querySelector("#type-filter");
  const cards = [...document.querySelectorAll(".catalog-item")];
  const empty = document.querySelector("#no-results");
  function filterWorks() {
    if (!cards.length) return;
    const query = (search?.value || "").trim().toLocaleLowerCase("ru");
    const selectedGenre = genre?.value || "all";
    const selectedType = type?.value || "all";
    let visible = 0;
    cards.forEach(card => {
      const text = card.textContent.toLocaleLowerCase("ru");
      const matches = text.includes(query)
        && (selectedGenre === "all" || card.dataset.genre === selectedGenre)
        && (selectedType === "all" || card.dataset.type === selectedType);
      card.hidden = !matches;
      if (matches) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  }
  [search, genre, type].forEach(control => control?.addEventListener("input", filterWorks));
  [genre, type].forEach(control => control?.addEventListener("change", filterWorks));

  // Просмотр изображений в увеличенном окне.
  const lightbox = document.querySelector("#lightbox");
  const caption = document.querySelector("#lightbox-caption");
  const image = document.querySelector("#lightbox-image");
  const closeButton = document.querySelector(".lightbox-close");
  document.querySelectorAll("[data-lightbox]").forEach(item => {
    item.addEventListener("click", () => {
      if (!lightbox) return;
      if (caption) caption.textContent = item.dataset.lightbox;
      if (image) image.src = item.querySelector("img").src;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });
  function closeLightbox() {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
  }
  closeButton?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeLightbox();
  });
});
