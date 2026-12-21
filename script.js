const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const bagCount = document.querySelector(".bag-count");
const bagButton = document.querySelector(".bag-button");
const toast = document.querySelector(".toast");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

let itemCount = 0;
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  }
});

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    itemCount += 1;
    bagCount.textContent = String(itemCount);
    bagButton.setAttribute("aria-label", `Beauty bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
    showToast(`${button.dataset.product} added to your beauty bag.`);
  });
});

bagButton.addEventListener("click", () => {
  showToast(itemCount ? `Your beauty bag has ${itemCount} ${itemCount === 1 ? "favorite" : "favorites"}.` : "Your beauty bag is waiting for a favorite.");
});

const fallingDecor = document.querySelector(".falling-decor");
const fallingTypes = ["sparkle", "petal", "powder"];
const sparkleMarks = ["✦", "✧", "·"];
const decorCount = window.matchMedia("(max-width: 640px)").matches ? 9 : 16;

for (let index = 0; index < decorCount; index += 1) {
  const piece = document.createElement("span");
  const type = fallingTypes[index % fallingTypes.length];
  const size = 8 + Math.random() * 12;

  piece.className = `falling-piece ${type}`;
  piece.style.left = `${4 + Math.random() * 92}%`;
  piece.style.setProperty("--piece-size", `${size}px`);
  piece.style.setProperty("--piece-font", `${size + 5}px`);
  piece.style.setProperty("--fall-delay", `${-Math.random() * 13}s`);
  piece.style.setProperty("--fall-duration", `${10 + Math.random() * 9}s`);
  piece.style.setProperty("--drift", `${Math.round(Math.random() * 70 - 35)}px`);

  if (type === "sparkle") {
    piece.textContent = sparkleMarks[Math.floor(Math.random() * sparkleMarks.length)];
  }

  fallingDecor.append(piece);
}
