const SPEEDS = [1, 1.5, 2, 2.5, 3];
const DEFAULT_SPEED = 2.5;

let currentSpeed = DEFAULT_SPEED;

// ---------- STORAGE ----------
chrome.storage.sync.get(["ivooxSpeed"], (res) => {
  if (res.ivooxSpeed) {
    currentSpeed = Number(res.ivooxSpeed);
    updateButton();
  }
  applySpeed();
});

// ---------- SPEED ----------
function applySpeed() {
  document.querySelectorAll("audio, video").forEach(media => {
    media.playbackRate = currentSpeed;
  });
}

// iVoox recrea el player → reaplicar
setInterval(applySpeed, 1000);

// ---------- UI ----------
const container = document.createElement("div");
container.id = "ivoox-speed-container";

const button = document.createElement("button");
button.id = "ivoox-speed-button";
button.textContent = `${currentSpeed}x`;

const menu = document.createElement("div");
menu.id = "ivoox-speed-menu";

SPEEDS.forEach(speed => {
  const item = document.createElement("div");
  item.textContent = `${speed}x`;
  item.onclick = () => {
    currentSpeed = speed;
    chrome.storage.sync.set({ ivooxSpeed: speed });
    updateButton();
    applySpeed();
    menu.style.display = "none";
  };
  menu.appendChild(item);
});

button.onclick = () => {
  menu.style.display =
    menu.style.display === "block" ? "none" : "block";
};

container.appendChild(button);
container.appendChild(menu);

// esperar a que el body exista
setTimeout(() => document.body.appendChild(container), 500);

function updateButton() {
  button.textContent = `${currentSpeed}x`;
}
