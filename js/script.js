document.addEventListener("DOMContentLoaded", () => {
  const contactLinks = document.querySelectorAll('a[href="#contact-section"]');
  const contactSection = document.getElementById("contact-section");

  contactLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault(); // Stop the default jump behavior

      // 1. Show the section
      contactSection.style.display = "block";

      // 2. Smooth scroll to the section
      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });

  const blogLinks = document.querySelectorAll('a[href="#blog-section"]');
    const blogSection = document.getElementById("blog-section");

    blogLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault(); 
            
            // Show the section
            blogSection.style.display = "block";
            
            // Smooth scroll to it
            blogSection.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });
  /* --- 1. Mobile Menu --- */
  const hamburger = document.querySelector(".hamburger");
  const nav = document.querySelector(".nav");

  hamburger.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  /* --- 2. Product Gallery --- */
  const mainImage = document.getElementById("mainImage");
  const thumbs = document.querySelectorAll(".thumb");
  // Placeholder Images Array - Replace with real paths
  const images = [
    "assets/3d-rendering-perfume-with-flowers.jpg",
    "assets/Frame_10000042257.png",
    "assets/close-up-glass-container-pink-background.jpg",
    "assets/perfume-women-green-bottle-flowers-around-isolated-white-pleasant-aromat-odor-floral-fragrance.jpg",
    "assets/front-view-fragrance-white-red-designed-transparent-light-desk.jpg",
    "assets/high-angle-view-essential-oil-surrounded-with-fresh-flowers-pink-background.jpg",
  ];
  let currentIndex = 0;

  window.setThumb = (index) => {
    currentIndex = index;
    updateGallery();
  };

  window.changeSlide = (direction) => {
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = images.length - 1;
    if (currentIndex >= images.length) currentIndex = 0;
    updateGallery();
  };

  function updateGallery() {
    mainImage.src = images[currentIndex];
    thumbs.forEach((thumb, index) => {
      if (index === currentIndex) thumb.classList.add("active");
      else thumb.classList.remove("active");
    });
  }

  /* --- 3. Product Selection Logic (Add to Cart) --- */
  const addToCartBtn = document.getElementById("addToCartBtn");
  const singlePlan = document.getElementById("plan-single");
  const doublePlan = document.getElementById("plan-double");
  const form = document.getElementById("addToCartForm");

  window.togglePlan = (plan) => {
    // Toggle visual active classes
    if (plan === "single") {
      singlePlan.classList.add("active");
      doublePlan.classList.remove("active");
    } else {
      singlePlan.classList.remove("active");
      doublePlan.classList.add("active");
    }
    updateCartLink();
  };

  function updateCartLink() {
    // Logic:
    // 1. Check which Subscription is selected
    // 2. Check which Fragrance(s) inside that subscription are selected
    // 3. Generate dummy link

    const subType = document.querySelector(
      'input[name="subscription"]:checked'
    ).value;
    let url = "#";
    let text = "";
    let price = "";

    if (subType === "single") {
      const scent = document.querySelector(
        'input[name="fragrance_single"]:checked'
      ).value;
      url = `/cart/add?plan=single&scent=${scent}`;
      price = "$99.99";
    } else {
      const scent1 = document.querySelector(
        'input[name="fragrance_double_1"]:checked'
      ).value;
      const scent2 = document.querySelector(
        'input[name="fragrance_double_2"]:checked'
      ).value;
      url = `/cart/add?plan=double&scent1=${scent1}&scent2=${scent2}`;
      price = "$169.99";
    }

    addToCartBtn.href = url;
    addToCartBtn.innerHTML = `Add to Cart - ${price}`;
    console.log(`Updated Link: ${url}`); // For debugging
  }

  // Listen to all radio changes in the form to update link dynamically
  form.addEventListener("change", updateCartLink);

  /* --- 4. Count Up Animation --- */
  const statsSection = document.querySelector("#stats-section");
  const counters = document.querySelectorAll(".counter");
  let started = false; // To ensure it only runs once

  const startCounting = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !started) {
        started = true;
        counters.forEach((counter) => {
          const target = +counter.getAttribute("data-target");
          const duration = 2000; // 2 seconds
          const increment = target / (duration / 20); // 20ms refresh rate

          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              counter.innerText = target;
              clearInterval(timer);
            } else {
              counter.innerText = Math.ceil(current);
            }
          }, 20);
        });
      }
    });
  };

  const observer = new IntersectionObserver(startCounting, { threshold: 0.5 });
  observer.observe(statsSection);
});
