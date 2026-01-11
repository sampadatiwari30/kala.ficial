// ===== Slider Logic =====
const track = document.getElementById("sliderTrack");
const cards = document.querySelectorAll(".card");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let index = 0;
let visibleCards = window.innerWidth <= 768 ? 1 : 3;

window.addEventListener("resize", () => {
  visibleCards = window.innerWidth <= 768 ? 1 : 3;
  index = 0;
  updateSlider();
});

function updateSlider() {
  if (!cards.length) return;
  const cardWidth = cards[0].offsetWidth + 16;
  track.style.transform = `translateX(-${index * cardWidth}px)`;
}

nextBtn?.addEventListener("click", () => {
  if (index < cards.length - visibleCards) {
    index++;
    updateSlider();
  }
});

prevBtn?.addEventListener("click", () => {
  if (index > 0) {
    index--;
    updateSlider();
  }
});

// ===== Hover Info Panel =====
document.querySelectorAll('.card').forEach(card => {
  card.classList.add(
    'relative',
    'overflow-hidden',
    'cursor-pointer',
    'transition-all',
    'duration-300'
  );

  const infoPanel = document.createElement('div');
  infoPanel.className = `
    absolute top-0 left-0 w-full bg-black bg-opacity-70 text-white p-3
    transform -translate-y-full transition-transform duration-300
    pointer-events-none
  `;

  infoPanel.innerHTML = `
    <p class="text-xs uppercase font-semibold">${card.dataset.type || "Exhibition"}</p>
    <h3 class="text-sm font-bold">${card.dataset.title || ""}</h3>
    <p class="text-xs">${card.dataset.start || ""}</p>
  `;

  card.appendChild(infoPanel);

  card.addEventListener("mouseenter", () => {
    infoPanel.classList.remove("-translate-y-full");
    infoPanel.classList.add("translate-y-0");
  });

  card.addEventListener("mouseleave", () => {
    infoPanel.classList.remove("translate-y-0");
    infoPanel.classList.add("-translate-y-full");
  });
});
