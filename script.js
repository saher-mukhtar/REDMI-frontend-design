// ================= Slider Script =================

// Run only after the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // 🎨 Slider image data
  const sliderImages = [
    {
      src: "https://cdn.shopify.com/s/files/1/0783/7637/0470/files/swiper1.webp?v=1758536150",
      title: "Moonlight Blue",
      desc: "Silver and blue magnetic powders flow together, capturing the quiet beauty of a moonlit ocean night. Elegant, tranquil, and timeless.",
    },
    {
      src: "https://cdn.shopify.com/s/files/1/0783/7637/0470/files/swiper2.webp?v=1758536150",
      title: "Twilight Orange",
      desc: "Silver and gold magnetic powders ripple like golden bubbles on a sea touched by sunset. Warm, vibrant, and full of passion.",
    },
    {
      src: "https://cdn.shopify.com/s/files/1/0783/7637/0470/files/swiper3.webp?v=1758536150",
      title: "Mint Green",
      desc: "A crisp green hue that brings a breath of nature to your fingertips—revitalizing with every touch.",
    },
    {
      src: "https://cdn.shopify.com/s/files/1/0783/7637/0470/files/swiper3.webp?v=1758536150",
      title: "Midnight Black",
      desc: "A bold, timeless black with subtle shimmer—like stars flickering in a moonless sky.",
    },
  ];

  // 📸 Initial index
  let currentIndex = 0;

  // 🎯 Element references
  const imgEl = document.querySelector(".slider-image");
  const titleEl = document.querySelector(".caption-title");
  const descEl = document.querySelector(".caption-desc");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  // 🧩 Ensure all required elements exist before running
  if (!imgEl || !titleEl || !descEl || !prevBtn || !nextBtn) {
    console.warn("⚠️ Slider elements missing from HTML. Check class names.");
    return;
  }

  // 🎬 Update function
  function updateSlider() {
    const current = sliderImages[currentIndex];
    imgEl.src = current.src;
    titleEl.textContent = current.title;
    descEl.textContent = current.desc;
  }

  // ⏪ Previous button
  prevBtn.addEventListener("click", () => {
    currentIndex =
      (currentIndex - 1 + sliderImages.length) % sliderImages.length;
    updateSlider();
  });

  // ⏩ Next button
  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % sliderImages.length;
    updateSlider();
  });

  // 🧭 Initialize first slide
  updateSlider();

  // ✅ Optional: log when user leaves page (no “unload” to avoid violation)
  window.addEventListener("pagehide", () => {
    console.log("User leaving page");
  });
});
