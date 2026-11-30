/* O prédio: ilustração em SVG (inspirada no edifício da série) + posições das janelas e das casas. */

const CENA_W = 1000;
const CENA_H = 760;

// Pisos de cima para baixo; "top" é a linha do cornijão de cada piso
const PISOS = [
  { top: 205, esq: "3E", dto: "3D" },
  { top: 325, esq: "2E", dto: "2D" },
  { top: 445, esq: "1E", dto: "1D" },
];

// Rés-do-chão: portaria à esquerda, entrada do prédio ao centro, videoclube à direita
const PORTARIA_RECT = { x: 190, y: 598, w: 112, h: 92 };
const VIDEOCLUBE_RECT = { x: 725, y: 598, w: 118, h: 92 };
const ENTRADA_RECT = { x: 450, y: 592, w: 100, h: 98 };

/* Todas as janelas clicáveis e a casa a que pertencem */
function janelasDoPredio() {
  const lista = [];
  for (const cx of [255, 405, 595, 745]) {
    lista.push({ casa: "sotao", x: cx - 26, y: 118, w: 52, h: 70, tipo: "sotao" });
  }
  for (const piso of PISOS) {
    const { top } = piso;
    lista.push(
      { casa: piso.esq, x: 190, y: top + 14, w: 50, h: 90, tipo: "porta" },
      { casa: piso.esq, x: 250, y: top + 14, w: 50, h: 90, tipo: "porta" },
      { casa: piso.esq, x: 428, y: top + 34, w: 44, h: 62, tipo: "janela" },
      { casa: piso.dto, x: 528, y: top + 34, w: 44, h: 62, tipo: "janela" },
      { casa: piso.dto, x: 625, y: top + 14, w: 50, h: 90, tipo: "porta" },
      { casa: piso.dto, x: 685, y: top + 14, w: 50, h: 90, tipo: "porta" }
    );
  }
  lista.push(
    { casa: "portaria", ...PORTARIA_RECT, tipo: "loja" },
    { casa: "entrada", ...ENTRADA_RECT, tipo: "loja" },
    { casa: "videoclube", ...VIDEOCLUBE_RECT, tipo: "loja" }
  );
  return lista;
}

/* Zonas usadas para posicionar a etiqueta (nome) de cada casa */
function zonasDasCasas() {
  const zonas = [{ casa: "sotao", x: 220, y: 112, w: 560, h: 84 }];
  for (const piso of PISOS) {
    zonas.push({ casa: piso.esq, x: 168, y: piso.top + 6, w: 312, h: 108 });
    zonas.push({ casa: piso.dto, x: 520, y: piso.top + 6, w: 234, h: 108 });
  }
  zonas.push({ casa: "portaria", ...PORTARIA_RECT }, { casa: "entrada", ...ENTRADA_RECT }, { casa: "videoclube", ...VIDEOCLUBE_RECT });
  return zonas;
}

function posicao(r) {
  return `left:${(r.x / CENA_W) * 100}%;top:${(r.y / CENA_H) * 100}%;width:${(r.w / CENA_W) * 100}%;height:${(r.h / CENA_H) * 100}%`;
}

/* ---------- Desenho ---------- */
function estrelas() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let out = "";
  for (let i = 0; i < 70; i++) {
    out += `<circle cx="${(rnd() * 1000).toFixed(0)}" cy="${(rnd() * 330).toFixed(0)}" r="${(0.6 + rnd() * 1.2).toFixed(1)}" fill="#fff" opacity="${(0.3 + rnd() * 0.6).toFixed(2)}"/>`;
  }
  return out;
}

function janelaSvg(j) {
  const { x, y, w, h, tipo } = j;
  if (tipo === "loja") return "";
  let out = "";
  if (tipo === "sotao") out += `<polygon points="${x - 8},${y - 2} ${x + w / 2},${y - 28} ${x + w + 8},${y - 2}" fill="#2e2224"/>`;
  out += `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" fill="#f2efe6"/>`;
  out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#vidro)"/>`;
  if (tipo === "porta") {
    out += `<rect x="${x}" y="${y}" width="10" height="${h}" fill="#d0646a" opacity="0.55"/><rect x="${x + w - 10}" y="${y}" width="10" height="${h}" fill="#d0646a" opacity="0.55"/>`;
  }
  out += `<rect x="${x + w / 2 - 1.5}" y="${y}" width="3" height="${h}" fill="#f2efe6"/>`;
  out += `<rect x="${x}" y="${y + h * 0.4}" width="${w}" height="3" fill="#f2efe6"/>`;
  return out;
}

function varanda(x, top, w, cor) {
  const y = top + 104;
  let barras = "";
  for (let bx = x + 6; bx < x + w - 4; bx += 9) barras += `<rect x="${bx}" y="${y - 24}" width="2" height="24" fill="${cor}"/>`;
  let vasos = "";
  for (let vx = x + 14; vx < x + w - 10; vx += 24) vasos += `<rect x="${vx - 5}" y="${y - 31}" width="10" height="7" fill="#b5482a"/><circle cx="${vx}" cy="${y - 34}" r="5" fill="#d9534f"/>`;
  return `${rc(x - 4, y, w + 8, 8, "#e6e1d2")}${rc(x, y - 26, w, 3, cor)}${barras}${vasos}`;
}

/* As varandas ficam numa camada à frente das janelas, como na fachada real */
function varandasMarkup() {
  return PISOS.map(({ top }) => `${varanda(178, top, 130, "#3a5ea8")}${varanda(613, top, 134, "#2c7a5a")}`).join("");
}

function portariaMarkup() {
  const { x, y, w, h } = PORTARIA_RECT;
  return `
    ${rc(x - 6, y - 6, w + 12, h + 12, "#e1dccb")}
    ${rc(x, y, w, h, "url(#vidroLoja)")}
    ${rc(x + w / 2 - 2, y, 4, h, "#e1dccb")}
    ${rc(x + 12, y + 44, w - 24, 46, "#5a3a22", `opacity="0.85"`)}${ci(x + 30, y + 30, 8, "#f2c9a0")}${rc(x + 22, y + 38, 16, 10, "#2c4a7a")}
    ${rc(x - 6, y - 26, w + 12, 18, "#2c2018")}<text x="${x + w / 2}" y="${y - 12}" font-size="12" font-weight="bold" text-anchor="middle" fill="#f4c542" font-family="Trebuchet MS, sans-serif">PORTARIA</text>`;
}

function videoclubeMarkup() {
  const { x, y, w, h } = VIDEOCLUBE_RECT;
  const cores = ["#c0392b", "#2a5fb0", "#f4c542", "#8e44ad", "#1e8a4c"];
  let cartazes = "";
  for (let i = 0; i < 4; i++) cartazes += rc(x + 8 + i * 26, y + 12, 22, 34, cores[i % cores.length], `stroke="#fff" stroke-width="1.5"`);
  return `
    ${rc(x - 6, y - 6, w + 12, h + 12, "#e1dccb")}
    ${rc(x, y, w, h, "#3a1d4a")}${rc(x + 4, y + 4, w - 8, h - 24, "url(#vidroLoja)")}
    ${cartazes}
    ${rc(x + 8, y + 54, w - 16, 14, "#5a3a22", `opacity="0.8"`)}
    ${rc(x - 6, y - 26, w + 12, 18, "#1a0f24")}<text x="${x + w / 2}" y="${y - 12}" font-size="12" font-weight="bold" text-anchor="middle" fill="#ff5fa2" font-family="Trebuchet MS, sans-serif" stroke="#ff5fa2" stroke-width="0.4">VIDEOCLUBE</text>`;
}

function entradaMarkup() {
  const { x, y, w, h } = ENTRADA_RECT;
  return `
    ${rc(x - 6, y - 6, w + 12, h + 12, "#e1dccb")}
    ${rc(x, y, w, h, "#14502a")}
    ${rc(x + 8, y + 8, 38, h - 16, "#2f8a4f", `opacity="0.95"`)}${rc(x + 54, y + 8, 38, h - 16, "#2f8a4f", `opacity="0.95"`)}
    ${rc(x + 12, y + 14, 30, 34, "#ffcf80", `opacity="0.55"`)}${rc(x + 58, y + 14, 30, 34, "#ffcf80", `opacity="0.55"`)}
    ${rc(x + 48, y, 4, h, "#0b2e17")}${ci(x + 42, y + 60, 3, "#f4c542")}${ci(x + 58, y + 60, 3, "#f4c542")}`;
}

function predioMarkup() {
  const janelas = janelasDoPredio();

  let esquerda = "";
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 4; c++) {
      const acesa = (r * 3 + c * 5) % 4 === 0;
      esquerda += rc(12 + c * 32, 340 + r * 44, 14, 20, acesa ? "#ffb050" : "#1a2133");
    }
  }
  let direita = "";
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 4; c++) {
      const acesa = (r + c * 2) % 3 === 0;
      direita += rc(868 + c * 32, 300 + r * 46, 14, 22, acesa ? "#e08a3a" : "#2a2228");
    }
  }

  let calcada = "";
  for (let y = 692; y < 760; y += 12) for (let x = ((y / 12) % 2) * 10; x < 1000; x += 20) calcada += `<rect x="${x}" y="${y}" width="18" height="10" rx="2" fill="#ffffff0d"/>`;

  const candeeiro = (x) => `
    <circle cx="${x}" cy="598" r="70" fill="url(#luz)"/>
    ${rc(x - 3, 604, 6, 88, "#0b0b10")}${rc(x - 8, 692, 16, 6, "#0b0b10")}
    <path d="M${x - 9} 600 L${x - 6} 586 H${x + 6} L${x + 9} 600Z" fill="#0b0b10"/>${ci(x, 592, 6, "#ffe9a0")}`;

  return `
    <defs>
      <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02040a"/><stop offset="1" stop-color="#101b36"/></linearGradient>
      <linearGradient id="parede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6c7870"/><stop offset="0.7" stop-color="#8b9588"/><stop offset="1" stop-color="#b3b7a4"/></linearGradient>
      <linearGradient id="vidro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#ffbf5e"/></linearGradient>
      <linearGradient id="vidroLoja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2b0"/><stop offset="1" stop-color="#e8883e"/></linearGradient>
      <radialGradient id="luz"><stop offset="0" stop-color="#ffe9a0" stop-opacity="0.75"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>
      <mask id="lua"><rect width="1000" height="760" fill="#fff"/><circle cx="897" cy="62" r="30" fill="#000"/></mask>
    </defs>

    ${rc(0, 0, 1000, 760, "url(#ceu)")}
    ${estrelas()}
    <g mask="url(#lua)"><circle cx="880" cy="70" r="34" fill="#cfe39a"/></g>

    ${rc(0, 330, 150, 300, "#2c3550")}${rc(90, 240, 70, 100, "#232b43")}${esquerda}
    ${rc(850, 280, 150, 360, "#463c44")}${direita}

    <polygon points="150,205 195,100 805,100 850,205" fill="#2e2224"/>
    ${[...Array(10)].map((_, i) => `<line x1="${200 + i * 62}" y1="100" x2="${178 + i * 66}" y2="205" stroke="#00000055" stroke-width="2"/>`).join("")}
    ${rc(150, 205, 700, 485, "url(#parede)")}
    ${rc(498, 205, 4, 360, "#00000040")}
    ${rc(144, 198, 712, 10, "#e1dccb")}${rc(144, 318, 712, 8, "#d4cfbe")}${rc(144, 438, 712, 8, "#d4cfbe")}${rc(144, 558, 712, 10, "#e1dccb")}

    ${janelas.map(janelaSvg).join("")}

    ${rc(150, 568, 700, 122, "#a49c88")}
    ${[...Array(5)].map((_, i) => `<line x1="150" y1="${596 + i * 24}" x2="850" y2="${596 + i * 24}" stroke="#00000022" stroke-width="2"/>`).join("")}
    ${portariaMarkup()}
    ${rc(346, 596, 58, 94, "#2a4fb0", `stroke="#f2efe6" stroke-width="4"`)}${rc(356, 606, 38, 50, "#ffd9a0", `opacity="0.7"`)}
    ${entradaMarkup()}
    ${rc(610, 596, 58, 94, "#2a4fb0", `stroke="#f2efe6" stroke-width="4"`)}${rc(620, 606, 38, 50, "#ffd9a0", `opacity="0.7"`)}
    ${videoclubeMarkup()}

    ${rc(0, 690, 1000, 70, "#171a26")}${calcada}
    <ellipse cx="500" cy="704" rx="380" ry="22" fill="url(#luz)" opacity="0.5"/>
    ${[318, 580, 700].map(candeeiro).join("")}
  `;
}
