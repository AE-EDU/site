document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".menu-button");
  const mainMenu = document.querySelector(".mobile-menu");

  if (menuButton && mainMenu) {
    menuButton.addEventListener("click", function () {
      menuButton.classList.toggle("is-open");
      mainMenu.classList.toggle("is-open");

      const isOpen = menuButton.classList.contains("is-open");
      menuButton.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
      menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    mainMenu.addEventListener("click", function (event) {
      if (event.target.classList.contains("main-menu__link")) {
        menuButton.classList.remove("is-open");
        mainMenu.classList.remove("is-open");
        menuButton.setAttribute("aria-label", "Открыть меню");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  const bookSlides = [
    {
      src: "./images/book.png",
      alt: "Открытая книга с иллюстрацией мальчика и медведя",
      caption: "История о дружбе и первых открытиях."
    },
    {
      src: "./images/book2.png",
      alt: "Открытая книга с картой и текстом",
      caption: "Маршрут героя, который помогает продолжить игру."
    },
    {
      src: "./images/book3.png",
      alt: "Открытая книга с советами по уходу за игрушкой",
      caption: "Советы по уходу за деревянной игрушкой."
    },
    {
      src: "./images/book4.png",
      alt: "Разворот книги с правилами ухода",
      caption: "Короткие подсказки, чтобы вещь служила дольше."
    }
  ];

  const sliderImage = document.querySelector(".book-slider__image");
  const peelImage = document.querySelector(".book-slider__image--peel");
  const sliderFrame = document.querySelector(".book-slider__frame");
  const sliderCaption = document.querySelector(".book-slider__caption");
  const dotsBox = document.querySelector(".book-slider__dots");
  const prevButton = document.querySelector("[data-book-prev]");
  const nextButton = document.querySelector("[data-book-next]");

  if (sliderImage && peelImage && sliderFrame && sliderCaption && dotsBox) {
    let currentSlide = 0;
    let sliderTimer;
    let isAnimating = false;
    let animationId = 0;

    bookSlides.forEach(function (_, index) {
      const dot = document.createElement("button");
      dot.className = "book-slider__dot";
      dot.type = "button";
      dot.setAttribute("aria-label", "Показать разворот " + (index + 1));

      dot.addEventListener("click", function () {
        showSlide(index, true);
        restartSlider();
      });

      dotsBox.appendChild(dot);
    });

    const dots = dotsBox.querySelectorAll(".book-slider__dot");

    function updateDots() {
      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle("is-active", dotIndex === currentSlide);
      });
    }

    function showSlide(index, animate) {
      const nextIndex = (index + bookSlides.length) % bookSlides.length;
      const nextSlideData = bookSlides[nextIndex];

      if (isAnimating || nextIndex === currentSlide && animate) {
        return;
      }

      if (!animate) {
        currentSlide = nextIndex;
        sliderImage.src = nextSlideData.src;
        sliderImage.alt = nextSlideData.alt;
        peelImage.src = nextSlideData.src;
        sliderCaption.textContent = nextSlideData.caption;
        updateDots();
        return;
      }

      isAnimating = true;
      animationId += 1;
      const currentAnimationId = animationId;
      peelImage.src = sliderImage.getAttribute("src") || bookSlides[currentSlide].src;
      sliderImage.src = nextSlideData.src;
      sliderImage.alt = nextSlideData.alt;
      sliderCaption.textContent = nextSlideData.caption;
      currentSlide = nextIndex;
      updateDots();

      sliderFrame.classList.remove("is-peeling");
      void sliderFrame.offsetWidth;
      sliderFrame.classList.add("is-peeling");

      function finishPeel() {
        if (currentAnimationId !== animationId) {
          return;
        }

        sliderFrame.classList.remove("is-peeling");
        peelImage.src = sliderImage.src;
        isAnimating = false;
      }

      peelImage.addEventListener("animationend", finishPeel, { once: true });
      window.setTimeout(function () {
        if (isAnimating) {
          finishPeel();
        }
      }, 1100);
    }

    function nextSlide() {
      showSlide(currentSlide + 1, true);
    }

    function restartSlider() {
      window.clearInterval(sliderTimer);
      sliderTimer = window.setInterval(nextSlide, 4200);
    }

    if (prevButton) {
      prevButton.addEventListener("click", function () {
        showSlide(currentSlide - 1, true);
        restartSlider();
      });
    }

    if (nextButton) {
      nextButton.addEventListener("click", function () {
        showSlide(currentSlide + 1, true);
        restartSlider();
      });
    }

    bookSlides.forEach(function (slide) {
      const image = new Image();
      image.src = slide.src;
    });

    showSlide(0, false);
    restartSlider();
  }

  const requestModal = document.querySelector(".request-modal");
  const requestButtons = document.querySelectorAll("[data-request-open]");
  const requestCloseButtons = document.querySelectorAll("[data-request-close]");

  if (requestModal && requestButtons.length) {
    const firstRequestInput = requestModal.querySelector("input");

    function openRequestModal() {
      requestModal.classList.add("is-open");
      requestModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("has-modal");

      if (firstRequestInput) {
        firstRequestInput.focus();
      }
    }

    function closeRequestModal() {
      requestModal.classList.remove("is-open");
      requestModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("has-modal");
    }

    requestButtons.forEach(function (button) {
      button.addEventListener("click", openRequestModal);
    });

    requestCloseButtons.forEach(function (button) {
      button.addEventListener("click", closeRequestModal);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && requestModal.classList.contains("is-open")) {
        closeRequestModal();
      }
    });
  }

  const postersButton = document.querySelector("[data-posters-toggle]");
  const extraPosters = document.querySelectorAll("[data-poster-extra]");

  if (postersButton && extraPosters.length) {
    postersButton.addEventListener("click", function () {
      const isExpanded = postersButton.getAttribute("aria-expanded") === "true";

      extraPosters.forEach(function (poster) {
        poster.hidden = isExpanded;
      });

      postersButton.setAttribute("aria-expanded", isExpanded ? "false" : "true");

      if (postersButton.childNodes[0]) {
        postersButton.childNodes[0].nodeValue = isExpanded ? "показать еще " : "показать меньше ";
      }
    });
  }

});
