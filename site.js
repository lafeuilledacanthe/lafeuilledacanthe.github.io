document.addEventListener("DOMContentLoaded", () => {
  // Menu mobile
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });

    document.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }

  // Mise en surbrillance de la page active
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.remove("text-[#F5F2EB]/90");
      link.classList.add("text-or", "font-semibold");
    }
  });
});

// Diaporama de vidéos (utilisé sur stages.html)
let currentVideoIndex = 0;

function updateVideoSlide() {
  const slides = document.querySelectorAll(".video-slide");
  const dots = document.querySelectorAll(".video-dot");
  if (!slides.length) return;

  slides.forEach((slide, idx) => {
    const video = slide.querySelector("video");
    if (video && idx !== currentVideoIndex) {
      video.pause();
    }
    const isActive = idx === currentVideoIndex;
    slide.classList.toggle("opacity-100", isActive);
    slide.classList.toggle("opacity-0", !isActive);
    slide.classList.toggle("pointer-events-none", !isActive);
  });

  dots.forEach((dot, idx) => {
    const isActive = idx === currentVideoIndex;
    dot.classList.toggle("bg-bordeaux", isActive);
    dot.classList.toggle("bg-[#2C2522]/20", !isActive);
  });
}

function nextVideo() {
  const total = document.querySelectorAll(".video-slide").length;
  if (!total) return;
  currentVideoIndex = (currentVideoIndex + 1) % total;
  updateVideoSlide();
}

function prevVideo() {
  const total = document.querySelectorAll(".video-slide").length;
  if (!total) return;
  currentVideoIndex = (currentVideoIndex - 1 + total) % total;
  updateVideoSlide();
}

function goToVideo(index) {
  currentVideoIndex = index;
  updateVideoSlide();
}
