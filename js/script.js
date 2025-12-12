document.addEventListener("DOMContentLoaded", () => {
  /* === 1. Reveal Hidden Sections on Link Click === */
  const revealSection = (selector) => {
    const section = document.querySelector(selector);
    if (section) {
      section.style.display = "block";
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  document.querySelectorAll('a[href="#contact-section"]').forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      revealSection("#contact-section");
    });
  });

  document.querySelectorAll('a[href="#blog-section"]').forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      revealSection("#blog-section");
    });
  });

  /* === 2. Mobile Menu Toggle === */
  const hamburger = document.querySelector(".hamburger");
  const nav = document.querySelector(".nav");

  if (hamburger && nav) {
    hamburger.addEventListener("click", () => nav.classList.toggle("active"));
  }

  /* === 3. Product Gallery === */
  const mainImage = document.getElementById("mainImage");
  const thumbs = document.querySelectorAll(".thumb");

  const images = [
    "assets/3d-rendering-perfume-with-flowers.jpg",
    "assets/Frame_10000042257.png",
    "assets/close-up-glass-container-pink-background.jpg",
    "assets/perfume-women-green-bottle-flowers-around-isolated-white-pleasant-aromat-odor-floral-fragrance.jpg",
    "assets/front-view-fragrance-white-red-designed-transparent-light-desk.jpg",
    "assets/high-angle-view-essential-oil-surrounded-with-fresh-flowers-pink-background.jpg",
  ];

  let currentIndex = 0;

  const updateGallery = () => {
    if (!mainImage) return;
    mainImage.src = images[currentIndex];
    thumbs.forEach((thumb, i) => thumb.classList.toggle("active", i === currentIndex));
  };

  window.setThumb = (index) => {
    currentIndex = index;
    updateGallery();
  };

  window.changeSlide = (direction) => {
    currentIndex = (currentIndex + direction + images.length) % images.length;
    updateGallery();
  };

  // Initialize gallery
  updateGallery();

  /* === 4. Dynamic Add to Cart Button & Plan Toggle === */
  const addToCartBtn = document.getElementById("addToCartBtn");
  const singlePlan = document.getElementById("plan-single");
  const doublePlan = document.getElementById("plan-double");
  const form = document.getElementById("addToCartForm");

  const updateCartButton = () => {
    if (!addToCartBtn || !form) return;

    const subType = form.querySelector('input[name="subscription"]:checked')?.value || "single";
    let price = "$99.99";
    let url = "#";

    if (subType === "single") {
      const scent = form.querySelector('input[name="fragrance_single"]:checked')?.value || "original";
      url = `/cart/add?plan=single&scent=${scent}`;
    } else {
      const scent1 = form.querySelector('input[name="fragrance_double_1"]:checked')?.value || "original";
      const scent2 = form.querySelector('input[name="fragrance_double_2"]:checked')?.value || "rose";
      url = `/cart/add?plan=double&scent1=${scent1}&scent2=${scent2}`;
      price = "$169.99";
    }

    addToCartBtn.innerHTML = `Add to Cart - ${price}`;
    addToCartBtn.href = url;
  };

  window.togglePlan = (plan) => {
    if (singlePlan && doublePlan) {
      singlePlan.classList.toggle("active", plan === "single");
      doublePlan.classList.toggle("active", plan === "double");
    }
    updateCartButton();
  };

  // Update on any radio change
  if (form) {
    form.addEventListener("change", updateCartButton);
    updateCartButton(); // Initial update
  }

  /* === 5. Stats Counter Animation (Intersection Observer) === */
  const statsSection = document.querySelector("#stats-section");
  const counters = document.querySelectorAll(".counter");

  if (statsSection && counters.length) {
    let animated = false;

    const animateCounters = () => {
      if (animated) return;
      animated = true;

      counters.forEach(counter => {
        const target = +counter.dataset.target;
        const duration = 2000;
        const step = target / (duration / 16); // ~60fps
        let value = 0;

        const timer = setInterval(() => {
          value += step;
          if (value >= target) {
            counter.textContent = target;
            clearInterval(timer);
          } else {
            counter.textContent = Math.ceil(value);
          }
        }, 16);
      });
    };

    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        animateCounters();
        observer.unobserve(statsSection);
      }
    }, { threshold: 0.5 });

    observer.observe(statsSection);
  }
});