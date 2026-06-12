let currentRotation = 0;

function initProductSlider() {
  const featuredProduct = document.querySelector(".featured-product");
  const prizeLabel = document.querySelector(".prize-label");
  const gallery = document.querySelector(".gallery-strip");
  const items = [...document.querySelectorAll(".gallery-item")];
  const prevButton = document.querySelector(".gallery-prev");
  const nextButton = document.querySelector(".gallery-next");

  if (!featuredProduct || !prizeLabel || !gallery || items.length === 0) return;

  function centerGalleryItem(item) {
    const itemCenter = item.offsetLeft + item.offsetWidth / 2;
    const targetLeft = itemCenter - gallery.clientWidth / 2;

    gallery.scrollTo({
      left: targetLeft,
      behavior: "smooth"
    });
  }

  function setActiveItem(index) {
    const activeIndex = (index + items.length) % items.length;
    const activeItem = items[activeIndex];
    const imagePath = activeItem.dataset.image;

    items.forEach((item) => item.classList.remove("is-active"));
    activeItem.classList.add("is-active");
    featuredProduct.src = imagePath;
    centerGalleryItem(activeItem);
  }

  gallery.addEventListener("click", (event) => {
    const button = event.target.closest(".gallery-item");

    if (!button) return;

    setActiveItem(items.indexOf(button));
  });

  prevButton?.addEventListener("click", () => {
    const currentIndex = items.findIndex((item) => item.classList.contains("is-active"));
    setActiveItem(currentIndex - 1);
  });

  nextButton?.addEventListener("click", () => {
    const currentIndex = items.findIndex((item) => item.classList.contains("is-active"));
    setActiveItem(currentIndex + 1);
  });
}

function initWheel() {
  const wheel = document.querySelector(".wheel-image");
  const button = document.querySelector(".spin-button");

  if (!wheel || !button) return;

  button.addEventListener("click", () => {
    const targetAngle = Math.floor(Math.random() * 360);

    button.disabled = true;
    currentRotation += 1440 + targetAngle;
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    window.setTimeout(() => {
      button.disabled = false;
    }, 4200);
  });
}

function initRewardModal() {
  const overlay = document.querySelector(".reward-modal-overlay");
  const closeButton = document.querySelector(".reward-close");

  if (!overlay) return;

  function closeModal() {
    overlay.remove();
  }

  closeButton?.addEventListener("click", closeModal);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });
}

initProductSlider();
initWheel();
initRewardModal();
