document.addEventListener("DOMContentLoaded", () => {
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

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.remove("text-[#F5F2EB]/90");
      link.classList.add("text-or", "font-semibold");
    }
  });
});

function showToast(msg) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-msg");
  if (!toast || !toastMsg) return;

  toastMsg.textContent = msg;
  toast.classList.remove("translate-y-20", "opacity-0");
  setTimeout(() => {
    toast.classList.add("translate-y-20", "opacity-0");
  }, 4000);
}

let currentVideoIndex = 0;

function updateVideoSlide() {
  const slides = document.querySelectorAll(".video-slide");
  const dots = document.querySelectorAll(".video-dot");
  if (!slides.length) return;

  slides.forEach((slide, index) => {
    const video = slide.querySelector("video");
    if (index === currentVideoIndex) {
      slide.classList.remove("opacity-0", "pointer-events-none");
      slide.classList.add("opacity-100");
    } else {
      slide.classList.remove("opacity-100");
      slide.classList.add("opacity-0", "pointer-events-none");
      if (video) video.pause();
    }
  });

  dots.forEach((dot, index) => {
    if (index === currentVideoIndex) {
      dot.classList.remove("bg-[#2C2522]/20");
      dot.classList.add("bg-bordeaux");
    } else {
      dot.classList.remove("bg-bordeaux");
      dot.classList.add("bg-[#2C2522]/20");
    }
  });
}

function nextVideo() {
  const slides = document.querySelectorAll(".video-slide");
  if (!slides.length) return;
  currentVideoIndex = (currentVideoIndex + 1) % slides.length;
  updateVideoSlide();
}

function prevVideo() {
  const slides = document.querySelectorAll(".video-slide");
  if (!slides.length) return;
  currentVideoIndex = (currentVideoIndex - 1 + slides.length) % slides.length;
  updateVideoSlide();
}

function goToVideo(index) {
  currentVideoIndex = index;
  updateVideoSlide();
}
