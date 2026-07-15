const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const helperText = document.getElementById("helperText");
const resultText = document.getElementById("resultText");
const floatingHearts = document.getElementById("floatingHearts");
const celebrationLayer = document.getElementById("celebrationLayer");
const heartFrameLayer = document.getElementById("heartFrameLayer");
const questionCard = document.getElementById("questionCard");
const actionsWrap = document.getElementById("actionsWrap");

const finalLove = document.getElementById("finalLove");
const finalMessage = document.getElementById("finalMessage");
const finalDate = document.getElementById("finalDate");
const finalNote = document.getElementById("finalNote");

const helloKittyImages = [
  "Imagenes/spidermanxhellokitty1.jpg",
  "Imagenes/spidermanxhellokitty2.webp",
  "Imagenes/Spidermanxhellokitty3.jpg",
  "Imagenes/spidermanxhellokitty5.jpg"
];

const coupleImages = [
  "Imagenes/imagenes de pareja/WhatsApp Image 2026-07-13 at 10.03.42 PM.jpeg",
  "Imagenes/imagenes de pareja/WhatsApp Image 2026-07-13 at 10.03.43 PM (3).jpeg",
  "Imagenes/imagenes de pareja/WhatsApp Image 2026-07-13 at 10.03.43 PM.jpeg",
  "Imagenes/imagenes de pareja/Imagen combinacion 1.jpeg",
  "Imagenes/imagenes de pareja/Imagen combinacion 2.jpeg",
];

const slotDefaultMap = {
  slotSpiderA: helloKittyImages[0],
  slotKittyA: helloKittyImages[1],
  slotSpiderB: helloKittyImages[2],
  slotKittyB: helloKittyImages[3],
  slotFinalA: coupleImages[0],
  slotFinalB: coupleImages[1],
  slotFinalC: coupleImages[2],
  slotFinalD: coupleImages[3],
  slotFinalE: coupleImages[4]
};

const escapePhrases = [
  "Are you sureeeeee?????",
  "Segurisimaaa???",
  "Nahhhhhhhhhhhh escoge si :(",
  "Amor noooo",
  "Mmmmmmmmmm"
];

let escapeCount = 0;
let noUnlocked = false;
let yesAccepted = false;
let suppressNextNoClick = false;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createFloatingHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.35 ? "❤" : "♡";
  heart.style.left = `${random(2, 98)}vw`;
  heart.style.animationDuration = `${random(8, 16)}s`;
  heart.style.animationDelay = `${random(-16, 0)}s`;
  heart.style.opacity = `${random(0.2, 0.48)}`;
  floatingHearts.appendChild(heart);
}

function seedFloatingHearts() {
  const amount = window.innerWidth < 700 ? 22 : 36;
  floatingHearts.innerHTML = "";
  for (let i = 0; i < amount; i += 1) {
    createFloatingHeart();
  }
}

function showEscapePhrase(x, y) {
  const phrase = document.createElement("div");
  phrase.className = "escape-phrase";
  phrase.textContent = escapePhrases[Math.floor(Math.random() * escapePhrases.length)];

  document.body.appendChild(phrase);
  const phraseWidth = phrase.offsetWidth || 170;
  const safeX = clamp(x, 14, window.innerWidth - phraseWidth - 14);
  const safeY = clamp(y, 14, window.innerHeight - 52);

  phrase.style.left = `${safeX}px`;
  phrase.style.top = `${safeY}px`;

  setTimeout(() => phrase.remove(), 2200);
}

function placeNoButton(newLeft, newTop) {
  const rect = noBtn.getBoundingClientRect();
  const bounds = getCardBounds(rect);
  const safeLeft = clamp(newLeft, bounds.minX, bounds.maxX);
  const safeTop = clamp(newTop, bounds.minY, bounds.maxY);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${safeLeft}px`;
  noBtn.style.top = `${safeTop}px`;
  noBtn.style.transform = "none";
  noBtn.style.zIndex = "60";
}

function getCardBounds(rect) {
  if (!questionCard) {
    return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
  }

  const cardRect = questionCard.getBoundingClientRect();
  const paddingX = 14;
  const paddingY = 14;
  const minYBase = Math.max(paddingY, cardRect.height * 0.32);

  const minX = paddingX;
  const maxX = Math.max(minX, cardRect.width - rect.width - paddingX);
  const minY = minYBase;
  const maxY = Math.max(minY, cardRect.height - rect.height - paddingY);

  return { minX, minY, maxX, maxY };
}

function runAwayButton() {
  if (noUnlocked || yesAccepted) return;

  const rect = noBtn.getBoundingClientRect();
  const cardRect = questionCard ? questionCard.getBoundingClientRect() : null;
  const bounds = getCardBounds(rect);
  const jumpX = 85;
  const jumpY = 70;

  const currentLeft = noBtn.style.position === "absolute"
    ? Number.parseFloat(noBtn.style.left) || bounds.minX
    : cardRect
      ? rect.left - cardRect.left
      : bounds.minX;

  const currentTop = noBtn.style.position === "absolute"
    ? Number.parseFloat(noBtn.style.top) || bounds.minY
    : cardRect
      ? rect.top - cardRect.top
      : bounds.minY;

  let targetX = currentLeft + random(-jumpX, jumpX);
  let targetY = currentTop + random(-jumpY, jumpY);

  targetX = clamp(targetX, bounds.minX, bounds.maxX);
  targetY = clamp(targetY, bounds.minY, bounds.maxY);

  // Avoid tiny moves that feel like a visual glitch.
  if (Math.abs(targetX - currentLeft) < 24 && Math.abs(targetY - currentTop) < 18) {
    targetX = clamp(currentLeft + (Math.random() > 0.5 ? jumpX : -jumpX), bounds.minX, bounds.maxX);
    targetY = clamp(currentTop + (Math.random() > 0.5 ? jumpY : -jumpY), bounds.minY, bounds.maxY);
  }

  placeNoButton(targetX, targetY);
  if (cardRect) {
    showEscapePhrase(cardRect.left + targetX + rect.width * 0.35, cardRect.top + targetY - 26);
  }

  escapeCount += 1;
  helperText.textContent = `Intentos para atrapar "No": ${escapeCount}`;

  if (escapeCount >= 15) {
    noUnlocked = true;
    helperText.textContent = "Esta bien mi amor, escoge libremente 🥺";
    noBtn.style.position = "relative";
    noBtn.style.left = "0";
    noBtn.style.top = "0";
    noBtn.style.transform = "none";
    noBtn.style.zIndex = "";
  }
}

function launchCelebration() {
  const palette = ["#ff4d9b", "#ffc53d", "#67e8f9", "#a78bfa", "#fb7185", "#ffffff"];

  for (let i = 0; i < 130; i += 1) {
    if (i % 2 === 0) {
      const heart = document.createElement("span");
      heart.className = "drop-heart";
      heart.textContent = "❤";
      heart.style.left = `${random(0, 100)}vw`;
      heart.style.fontSize = `${random(14, 30)}px`;
      heart.style.setProperty("--drift", `${random(-100, 100)}px`);
      heart.style.setProperty("--spin", `${random(90, 600)}deg`);
      heart.style.animationDuration = `${random(2.6, 4.8)}s`;
      celebrationLayer.appendChild(heart);
      setTimeout(() => heart.remove(), 5200);
    } else {
      const confetti = document.createElement("span");
      confetti.className = "confetti-piece";
      confetti.style.left = `${random(0, 100)}vw`;
      confetti.style.background = palette[Math.floor(Math.random() * palette.length)];
      confetti.style.transform = `rotate(${random(0, 360)}deg)`;
      confetti.style.setProperty("--drift", `${random(-140, 140)}px`);
      confetti.style.setProperty("--spin", `${random(250, 900)}deg`);
      confetti.style.animationDuration = `${random(2.4, 4.4)}s`;
      celebrationLayer.appendChild(confetti);
      setTimeout(() => confetti.remove(), 5000);
    }
  }
}

function launchFlowerGrowth() {
  const count = window.innerWidth < 700 ? 10 : 16;

  for (let i = 0; i < count; i += 1) {
    const flower = document.createElement("span");
    flower.className = "flower-bloom";
    const growsOnLeftSide = Math.random() < 0.5;
    const x = growsOnLeftSide ? random(4, 26) : random(74, 96);
    flower.style.left = `${x}vw`;
    flower.style.bottom = "-44px";
    flower.style.setProperty("--flower-delay", `${random(0, 0.42)}s`);
    flower.style.setProperty("--flower-out-delay", `${random(3.4, 4.2)}s`);
    flower.style.setProperty("--flower-size", `${random(34, 58)}px`);
    flower.style.setProperty("--flower-stem", `${random(120, 210)}px`);
    flower.innerHTML = '<span class="flower-stem"></span><span class="flower-head"></span>';

    celebrationLayer.appendChild(flower);
    setTimeout(() => flower.remove(), 6200);
  }
}

function launchHeartFrame() {
  if (!heartFrameLayer) return;

  heartFrameLayer.classList.remove("active");
  heartFrameLayer.innerHTML = "";

  const width = window.innerWidth;
  const height = window.innerHeight;
  const margin = 18;
  const topBottomCount = Math.max(12, Math.floor(width / 56));
  const sideCount = Math.max(7, Math.floor(height / 68));

  let delay = 0;
  const addHeart = (x, y) => {
    const heart = document.createElement("span");
    heart.className = "frame-heart";
    heart.textContent = Math.random() > 0.22 ? "❤" : "♡";
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.fontSize = `${random(14, 26)}px`;
    heart.style.setProperty("--d", `${delay}s`);
    heart.style.setProperty("--r", `${random(-18, 18)}deg`);
    heartFrameLayer.appendChild(heart);
    delay += 0.02;
  };

  for (let i = 0; i < topBottomCount; i += 1) {
    const x = margin + (i / (topBottomCount - 1)) * (width - margin * 2);
    addHeart(x, margin);
  }

  for (let i = 1; i < sideCount - 1; i += 1) {
    const y = margin + (i / (sideCount - 1)) * (height - margin * 2);
    addHeart(width - margin, y);
  }

  for (let i = topBottomCount - 1; i >= 0; i -= 1) {
    const x = margin + (i / (topBottomCount - 1)) * (width - margin * 2);
    addHeart(x, height - margin);
  }

  for (let i = sideCount - 2; i >= 1; i -= 1) {
    const y = margin + (i / (sideCount - 1)) * (height - margin * 2);
    addHeart(margin, y);
  }

  requestAnimationFrame(() => {
    heartFrameLayer.classList.add("active");
  });

  setTimeout(() => {
    heartFrameLayer.classList.remove("active");
    heartFrameLayer.innerHTML = "";
  }, 4300);
}

function playCelebrateSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.11 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.24);
    });
  } catch (err) {
    // Sonido opcional.
  }
}

function showResult(message) {
  resultText.hidden = false;
  resultText.textContent = message;
}

function onYes() {
  if (!yesAccepted) {
    yesAccepted = true;
    noUnlocked = true;
    helperText.textContent = "YESSSSS, ya tenemos plan 💖";
    showResult("SISISISIISISII");

    // Quita el boton de broma para dejar libre el formulario.
    noBtn.style.position = "relative";
    noBtn.style.left = "0";
    noBtn.style.top = "0";
    noBtn.style.transform = "none";
    noBtn.style.zIndex = "";
    noBtn.hidden = true;

    finalMessage.textContent = "AWWWWWWWW OKIIII, te amo mucho mi amor. Eres lo mejor que me ha pasadoooo.";
    finalDate.textContent = "Nos vemos el 23 de julio en Porthos 💞";
    finalNote.hidden = true;
    finalNote.textContent = "";
    finalLove.hidden = false;

    noBtn.disabled = true;
    noBtn.style.opacity = "0.55";
    noBtn.style.cursor = "default";
    finalLove.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  launchCelebration();
  launchFlowerGrowth();
  launchHeartFrame();
  playCelebrateSound();
}

function onNo() {
  if (suppressNextNoClick) {
    suppressNextNoClick = false;
    return;
  }

  if (!noUnlocked && !yesAccepted) {
    runAwayButton();
    return;
  }

  if (yesAccepted) return;

  showResult("Pues no esperaba esto pero esta bien mi amor, gracias por tu honestidad 😔😔");
  helperText.textContent = "Gracias por tu honestidad.";

  yesBtn.disabled = true;
  yesBtn.style.opacity = "0.6";
  yesBtn.style.cursor = "default";
}

function initImageSlots() {
  const slotInputs = document.querySelectorAll(".slot-input");

  slotInputs.forEach((input) => {
    const slot = input.closest(".image-slot");
    const preview = slot ? slot.querySelector(".slot-preview") : null;
    const defaultSrc = slotDefaultMap[input.id];

    if (defaultSrc && slot && preview) {
      preview.src = encodeURI(defaultSrc);
      preview.hidden = false;
      slot.classList.add("has-image");
    }

    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) return;

      if (!preview || !slot) return;

      const objectUrl = URL.createObjectURL(file);
      preview.src = objectUrl;
      preview.hidden = false;
      slot.classList.add("has-image");
    });
  });
}

function keepNoButtonVisible() {
  if (noUnlocked || yesAccepted) return;
  if (noBtn.style.position !== "absolute") return;

  const rect = noBtn.getBoundingClientRect();
  const bounds = getCardBounds(rect);
  const safeLeft = clamp(Number.parseFloat(noBtn.style.left) || bounds.minX, bounds.minX, bounds.maxX);
  const safeTop = clamp(Number.parseFloat(noBtn.style.top) || bounds.minY, bounds.minY, bounds.maxY);
  placeNoButton(safeLeft, safeTop);
}

yesBtn.addEventListener("click", onYes);
noBtn.addEventListener("click", onNo);

noBtn.addEventListener("pointerdown", (event) => {
  if (!noUnlocked && !yesAccepted) {
    event.preventDefault();
    suppressNextNoClick = true;
    runAwayButton();
  }
});

window.addEventListener("resize", () => {
  seedFloatingHearts();
  keepNoButtonVisible();
});
seedFloatingHearts();
initImageSlots();
