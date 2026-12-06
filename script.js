// script.js жишээ (Dark mode toggle)
const themeToggleBtn = document.getElementById('theme-toggle');
const rootElement = document.documentElement;

themeToggleBtn.addEventListener('click', () => {
  const currentTheme = rootElement.getAttribute('data-theme');
  if (currentTheme === 'dark') {
    rootElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  } else {
    rootElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  }
});

// Хуудас ачаалахад өмнөх тохиргоог хадгалах
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  rootElement.setAttribute('data-theme', savedTheme);
}
(() => {
    function initGalleryPortal() {
        const portal = document.getElementById("gallery-portal");
        if (!portal) return;

        const slides = Array.from(portal.querySelectorAll(".gallery-slide"));
        const counter = document.getElementById("gallery-counter");
        const leftZone = portal.querySelector(".left-zone");
        const rightZone = portal.querySelector(".right-zone");

        if (slides.length === 0) return;

        let currentIndex = 0;
        let lastStepTime = 0;
        const stepDelay = 300; // Хэт хурдан гүйлгэхээс сэргийлсэн хугацаа (мс)

        function renderSlide(newIndex) {
            currentIndex = (newIndex + slides.length) % slides.length;
            slides.forEach((img, idx) => {
                img.classList.toggle("active", idx === currentIndex);
            });
            if (counter) {
                counter.textContent = `${currentIndex + 1} / ${slides.length}`;
            }
        }

        function step(delta) {
            const now = Date.now();
            if (now - lastStepTime < stepDelay) return;
            lastStepTime = now;
            renderSlide(currentIndex + delta);
        }

        // Баруун талд хүрэхэд дараагийн зураг, зүүн талд хүрэхэд өмнөх зураг
        if (rightZone) {
            rightZone.addEventListener("mouseenter", () => step(1));
            rightZone.addEventListener("click", () => renderSlide(currentIndex + 1));
        }

        if (leftZone) {
            leftZone.addEventListener("mouseenter", () => step(-1));
            leftZone.addEventListener("click", () => renderSlide(currentIndex - 1));
        }

        // Хулгана бүсийн дотор хөдөлгөх үед өмнөх зураг дээр гацсан бол шилжүүлэх
        portal.addEventListener("mousemove", (e) => {
            const rect = portal.getBoundingClientRect();
            const x = e.clientX - rect.left;
            if (x > rect.width * 0.65) {
                step(1);
            } else if (x < rect.width * 0.35) {
                step(-1);
            }
        });

        renderSlide(0);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initGalleryPortal);
    } else {
        initGalleryPortal();
    }
})();