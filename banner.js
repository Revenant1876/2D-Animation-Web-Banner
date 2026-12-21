const fallingLayer = document.querySelector(".falling-cosmetics");
const itemTypes = ["lipstick", "gloss", "compact", "brush", "sparkle"];
const sparkleShapes = ["✦", "✧", "·"];
const itemCount = window.matchMedia("(max-width: 600px)").matches ? 24 : 36;

for (let index = 0; index < itemCount; index += 1) {
  const item = document.createElement("span");
  const type = itemTypes[index % itemTypes.length];
  const size = 17 + Math.random() * 22;
  const height = 37 + Math.random() * 42;

  item.className = `falling-item ${type}`;
  item.style.setProperty("--x", `${Math.random() * 100}%`);
  item.style.setProperty("--size", `${size}px`);
  item.style.setProperty("--height", `${height}px`);
  item.style.setProperty("--duration", `${9 + Math.random() * 11}s`);
  item.style.setProperty("--delay", `${-Math.random() * 20}s`);
  item.style.setProperty("--drift", `${Math.round(Math.random() * 150 - 75)}px`);
  item.style.setProperty("--rotation", `${Math.round(Math.random() * 120 - 60)}deg`);

  if (type === "sparkle") {
    item.textContent = sparkleShapes[Math.floor(Math.random() * sparkleShapes.length)];
  }

  fallingLayer.append(item);
}
