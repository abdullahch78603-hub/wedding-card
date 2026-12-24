// ===== Pages banana aur animation chalana =====
const pages = document.getElementById("pages");
const envelope = document.getElementById("envelope");
const mapLink = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CARD.venue);

const page = (art, text) => `<section>${art}<div class="panel">${text}</div></section>`;

function eventArt(event) {
  if (event.image) return `<img class="layer" src="${event.image}" alt="">`;
  return archLayer() + coupleLayer(event.dress, event.prop);
}

// 1. Couple page
const cover = page(
  archLayer() + coupleLayer("#a4203c", "lamps"),
  `<p>Bismillah</p><h2>${CARD.bride}<br>&amp; ${CARD.groom}</h2><p>Swipe up</p>`
);

// 2. Har function ka page
const events = CARD.events.map((event) => page(
  eventArt(event),
  `<h2>${event.name}</h2>
   <p>${event.date}<br>${event.time}<br>${CARD.venue}</p>
   <a class="button" href="${mapLink}" target="_blank">Location</a>`
)).join("");

// 3. Aakhri page
const contacts = CARD.contacts.map((c) => `<p>${c.family}<br>${c.phone}</p>`).join("");
const thanks = page(archLayer(), `<h2>Thank you</h2>${contacts}`);

pages.innerHTML = cover + events + thanks;
document.getElementById("seal").textContent = CARD.seal;
document.title = `${CARD.bride} & ${CARD.groom} Wedding Invitation`;

// Jo page screen par ho us par pop-up animation chale
const watcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) =>
    entry.target.classList.toggle("visible", entry.intersectionRatio > 0.5));
}, { root: pages, threshold: [0, 0.55] });

function addPetals(count) {
  for (let i = 0; i < count; i++) {
    const petal = document.createElement("i");
    petal.className = "petal";
    petal.style.left = Math.random() * 95 + "%";
    petal.style.animationDelay = Math.random() * 8 + "s";
    document.getElementById("card").append(petal);
  }
}

envelope.onclick = () => {
  envelope.classList.add("open");
  addPetals(14);
  setTimeout(() => {
    document.querySelectorAll("section").forEach((s) => watcher.observe(s));
  }, 900);
};
