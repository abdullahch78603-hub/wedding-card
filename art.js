// ===== Code se bani artwork (apni images lagao to yeh use nahi hoti) =====
const GOLD = "#cfa640";
const IVORY = "#f8f1dc";
const FLOWERS = [IVORY, "#eab7a6", "#c9556b"];

// 0 se n tak cheez repeat karta hai
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");

// har dafa same "random" number
const random = (n) => Math.abs(Math.sin(n * 91.7) * 4375.5) % 1;

const layer = (type, shapes) =>
  `<svg class="layer ${type}" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice">${shapes}</svg>`;

function flower(x, y, size, color) {
  const petals = repeat(5, (i) =>
    `<circle cy="${-size}" r="${size}" transform="rotate(${i * 72})"/>`);
  return `<g transform="translate(${x} ${y})" fill="${color}">${petals}<circle r="${size / 2}" fill="${GOLD}"/></g>`;
}

function tower(x) {
  const windows = [320, 450, 580].map((y) =>
    `<path d="M${x - 15} ${y + 60}V${y + 15}Q${x} ${y - 15} ${x + 15} ${y + 15}V${y + 60}Z" fill="#0f5a47"/>`).join("");
  return `<g stroke="${GOLD}" stroke-width="4" fill="${IVORY}">
    <rect x="${x - 30}" y="230" width="60" height="520"/>
    <path d="M${x - 34} 230Q${x - 45} 180 ${x} 140Q${x + 45} 180 ${x + 34} 230Z"/>
    ${windows}
  </g>`;
}

function archLayer() {
  const arch = `<path fill="${IVORY}" stroke="${GOLD}" stroke-width="7"
    d="M60 700V260Q65 180 135 160Q185 145 200 95Q215 145 265 160Q335 180 340 260V700Z"/>`;
  const strings = repeat(4, (s) => {
    const x = [20, 60, 340, 380][s];
    return repeat(18, (i) => flower(x, 150 + i * 16, 4, FLOWERS[i % 3]));
  });
  const garland = repeat(60, (i) =>
    flower(i * 6.8, 80 + Math.sin(i / 5) ** 2 * 50 + random(i) * 20, 8, FLOWERS[i % 3]));
  return layer("back", tower(36) + tower(364) + arch + strings + garland);
}

const PROPS = {
  drum: `<ellipse cx="200" cy="735" rx="42" ry="22" fill="#eab308" stroke="#8c2f45" stroke-width="6"/>`,
  car: `<g fill="${IVORY}" stroke="${GOLD}" stroke-width="3">
    <path d="M20 740V700L55 690L75 655H140L165 690L190 700V740Z"/>
    <circle cx="60" cy="742" r="17" fill="#07332a"/><circle cx="150" cy="742" r="17" fill="#07332a"/>
  </g>`,
  lamps: repeat(6, (i) => {
    const x = [25, 70, 105, 295, 330, 375][i];
    return `<rect x="${x - 8}" y="700" width="16" height="30" fill="#ffd978" stroke="${GOLD}" stroke-width="3"/>`;
  }),
};

function coupleLayer(dress, prop) {
  const groom = `<circle cx="165" cy="568" r="19" fill="#d99b77"/>
    <path fill="${IVORY}" stroke="${GOLD}" stroke-width="3" d="M140 590H190L200 750H130ZM143 556Q143 525 165 532Q187 525 187 556Z"/>`;
  const bride = `<path fill="${dress}" stroke="${GOLD}" stroke-width="3" d="M207 590Q205 535 235 540Q265 535 263 590L295 750H175Z"/>
    <circle cx="235" cy="568" r="17" fill="#d99b77"/>`;
  const carpet = `<path fill="#8c2f45" d="M140 690H260L330 800H70Z"/>`;
  const garden = repeat(90, (i) => {
    const x = random(i) * 135;
    return flower(i % 2 ? 400 - x : x, 700 + random(i + 5) * 100, 10, FLOWERS[i % 3]);
  });
  return layer("front", carpet + PROPS[prop] + groom + bride + garden);
}
