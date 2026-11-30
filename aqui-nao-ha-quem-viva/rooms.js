/* Divisões desenhadas em SVG (800x500). Cada objeto com class="spot" é um esconderijo clicável. */

const rc = (x, y, w, h, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const ci = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const el = (x, y, rx, ry, fill, extra = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const spot = (id, inner) => `<g class="spot" data-spot="${id}">${inner}</g>`;
const hit = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(0,0,0,0)"/>`;

const WOOD = "#c58b52";
const DARK_WOOD = "#8a5a2f";
const OUT = `stroke="#00000033" stroke-width="2"`;

function shell(wall, floorFill = "#b98a5a", floorLines = true) {
  let planks = "";
  if (floorLines) for (let x = 0; x < 800; x += 80) planks += `<line x1="${x}" y1="372" x2="${x - 40}" y2="500" stroke="#00000022" stroke-width="2"/>`;
  return `
    ${rc(0, 0, 800, 372, wall)}
    ${rc(0, 372, 800, 128, floorFill)}${planks}
    ${rc(0, 362, 800, 12, "#00000030")}`;
}

function cozinha(cor) {
  return `
    ${shell(cor)}
    ${rc(330, 60, 140, 120, "#fff", OUT)}${rc(338, 68, 124, 104, "#bfe3f5")}
    ${rc(398, 68, 4, 104, "#fff")}${rc(338, 118, 124, 4, "#fff")}${rc(322, 180, 156, 8, "#e6e6e6")}
    ${rc(520, 70, 230, 100, WOOD, OUT)}${rc(634, 70, 3, 100, DARK_WOOD)}${ci(626, 130, 4, "#333")}${ci(645, 130, 4, "#333")}

    ${spot("armario", `${rc(180, 70, 130, 100, WOOD, OUT)}${rc(244, 70, 3, 100, DARK_WOOD)}${ci(236, 130, 4, "#333")}${ci(255, 130, 4, "#333")}`)}

    ${rc(170, 292, 520, 80, "#d9a066", OUT)}${rc(165, 280, 530, 14, "#8e8e96")}
    ${rc(310, 292, 3, 80, DARK_WOOD)}${rc(450, 292, 3, 80, DARK_WOOD)}${rc(560, 292, 3, 80, DARK_WOOD)}

    ${spot("frigorifico", `${rc(40, 110, 110, 262, "#e8eef5", OUT)}${rc(40, 215, 110, 3, "#9aa6b2")}${rc(132, 140, 6, 50, "#9aa6b2")}${rc(132, 232, 6, 50, "#9aa6b2")}${rc(52, 124, 30, 10, "#ffd54a")}`)}

    ${spot("gaveta", `${rc(190, 302, 110, 36, WOOD, OUT)}${ci(245, 320, 4, "#333")}${rc(190, 342, 110, 22, WOOD, OUT)}`)}

    ${spot("fogao", `${rc(320, 262, 130, 110, "#3b3b42", OUT)}${rc(320, 262, 130, 18, "#58585f")}${el(350, 271, 14, 5, "#222")}${el(420, 271, 14, 5, "#222")}${rc(336, 300, 98, 54, "#1d1d22")}${ci(345, 288, 3, "#ddd")}${ci(385, 288, 3, "#ddd")}${ci(425, 288, 3, "#ddd")}`)}
    ${spot("panela", `${rc(345, 236, 70, 28, "#a7b0bd", OUT)}${rc(338, 240, 8, 5, "#6d7480")}${rc(414, 240, 8, 5, "#6d7480")}${rc(350, 230, 60, 8, "#c6cdd8")}`)}
    ${spot("microondas", `${rc(470, 232, 100, 50, "#2f3338", OUT)}${rc(480, 240, 60, 34, "#111")}${ci(556, 250, 4, "#6f6")}${ci(556, 264, 4, "#f66")}`)}

    ${rc(590, 270, 90, 12, "#b8c4d0")}${rc(630, 250, 5, 22, "#9aa6b2")}${rc(630, 246, 28, 5, "#9aa6b2")}

    ${spot("caixote", `${rc(715, 312, 56, 60, "#6f7c85", OUT)}${rc(709, 302, 68, 12, "#55606a")}${rc(738, 296, 10, 6, "#55606a")}`)}

    ${spot("mesa", `${hit(230, 398, 340, 94)}${rc(250, 408, 300, 14, "#b07840", OUT)}${rc(262, 422, 12, 62, DARK_WOOD)}${rc(526, 422, 12, 62, DARK_WOOD)}${rc(222, 420, 26, 8, DARK_WOOD)}${rc(222, 428, 8, 56, DARK_WOOD)}${rc(552, 420, 26, 8, DARK_WOOD)}${rc(570, 428, 8, 56, DARK_WOOD)}`)}
  `;
}

function sala(cor) {
  return `
    ${shell(cor)}
    ${rc(90, 70, 140, 150, "#fff", OUT)}${rc(98, 78, 124, 134, "#bfe3f5")}${rc(158, 78, 4, 134, "#fff")}

    ${spot("cortina", `${rc(60, 56, 22, 190, "#b5485a", OUT)}${rc(238, 56, 22, 190, "#b5485a", OUT)}${rc(54, 50, 212, 8, "#6d4a2f")}`)}
    ${spot("quadro", `${rc(330, 80, 140, 100, DARK_WOOD, OUT)}${rc(340, 90, 120, 80, "#cfe8f7")}<path d="M340 170 L385 115 L415 150 L435 130 L460 170Z" fill="#6aa56a"/>${ci(435, 108, 9, "#ffd54a")}`)}
    ${spot("estante", `${rc(590, 40, 180, 130, "#a2703c", OUT)}${rc(596, 46, 168, 56, "#7a4f27")}${rc(596, 106, 168, 58, "#7a4f27")}
      ${rc(604, 56, 14, 44, "#c0392b")}${rc(620, 52, 12, 48, "#2a5fb0")}${rc(634, 58, 16, 42, "#f4c542")}${rc(652, 54, 12, 46, "#1e6b3c")}${rc(670, 60, 14, 40, "#8e44ad")}${rc(690, 56, 14, 44, "#c0392b")}${rc(708, 52, 12, 48, "#2a5fb0")}
      ${rc(604, 120, 30, 42, "#f4c542")}${rc(640, 124, 14, 38, "#1e6b3c")}${rc(660, 118, 14, 44, "#c0392b")}${rc(690, 126, 40, 36, "#ddd")}`)}
    ${spot("tv", `${rc(560, 270, 210, 102, "#5b3a22", OUT)}${rc(570, 280, 90, 4, "#00000044")}${rc(600, 186, 130, 82, "#111", OUT)}${rc(608, 194, 114, 66, "#223a55")}<path d="M612 258 L640 214 L660 240 L690 205 L718 258Z" fill="#2f5d86"/>${rc(650, 268, 30, 6, "#333")}`)}

    ${spot("tapete", `${el(330, 442, 190, 42, "#c0504d", OUT)}${el(330, 442, 150, 30, "#d98080")}${el(330, 442, 105, 20, "#c0504d")}`)}
    ${spot("sofa", `${rc(180, 236, 280, 56, "#3f6f9c", OUT)}${rc(170, 270, 300, 100, "#4a7fb2", OUT)}${rc(170, 262, 34, 108, "#3f6f9c", OUT)}${rc(436, 262, 34, 108, "#3f6f9c", OUT)}${rc(212, 282, 88, 36, "#e8c15a", OUT)}${rc(330, 282, 88, 36, "#c0504d", OUT)}${rc(190, 366, 12, 10, "#333")}${rc(440, 366, 12, 10, "#333")}`)}
    ${spot("mesaCentro", `${rc(250, 396, 150, 14, "#b07840", OUT)}${rc(258, 410, 10, 28, DARK_WOOD)}${rc(382, 410, 10, 28, DARK_WOOD)}${rc(300, 388, 40, 8, "#ddd")}`)}
    ${spot("planta", `<path d="M515 322 L498 240 Q515 262 520 300Z M515 322 L540 232 Q535 280 522 320Z M515 322 L470 270 Q505 285 512 320Z M515 322 L560 272 Q530 288 518 322Z" fill="#3c8a4a"/>${rc(493, 322, 44, 50, "#c0662f", OUT)}${rc(488, 316, 54, 10, "#d9773a")}`)}
  `;
}

function quarto(cor) {
  return `
    ${shell(cor)}
    ${rc(250, 60, 210, 110, "#fff", OUT)}${rc(258, 68, 194, 94, "#bfe3f5")}${rc(352, 68, 4, 94, "#fff")}
    ${spot("espelho", `${el(100, 170, 50, 80, "#9fc7dc", OUT)}${el(100, 170, 42, 72, "#cfe9f5")}<path d="M70 200 Q100 130 115 120" stroke="#ffffff99" stroke-width="6" fill="none"/>`)}
    ${spot("comoda", `${rc(30, 280, 150, 92, WOOD, OUT)}${rc(38, 288, 134, 22, "#d9a066", OUT)}${rc(38, 314, 134, 22, "#d9a066", OUT)}${rc(38, 340, 134, 22, "#d9a066", OUT)}${ci(105, 299, 4, "#333")}${ci(105, 325, 4, "#333")}${ci(105, 351, 4, "#333")}`)}
    ${spot("cama", `${rc(205, 196, 330, 90, "#8a5a2f", OUT)}${rc(205, 270, 330, 102, "#a2703c", OUT)}${rc(215, 256, 320, 46, "#fff", OUT)}${rc(330, 280, 205, 92, "#4a7fb2", OUT)}${rc(225, 240, 100, 40, "#fff", OUT)}${rc(340, 290, 190, 6, "#ffffff66")}`)}
    ${spot("candeeiro", `<path d="M562 232 L598 232 L610 262 L550 262Z" fill="#f4c542" ${OUT}/>${rc(577, 262, 6, 20, "#555")}${rc(562, 280, 36, 6, "#555")}`)}
    ${spot("mesinha", `${rc(545, 288, 74, 84, WOOD, OUT)}${rc(553, 298, 58, 28, "#d9a066", OUT)}${rc(553, 332, 58, 30, "#d9a066", OUT)}${ci(582, 312, 4, "#333")}${ci(582, 347, 4, "#333")}`)}
    ${spot("roupeiro", `${rc(650, 56, 130, 316, "#a2703c", OUT)}${rc(713, 56, 4, 316, DARK_WOOD)}${rc(700, 200, 8, 36, "#333")}${rc(722, 200, 8, 36, "#333")}${rc(660, 66, 110, 16, "#c58b52")}`)}
    ${spot("sapatos", `<path d="M575 410 Q575 394 598 396 L625 404 Q640 408 640 420 L575 420Z" fill="#6d3b1f" ${OUT}/><path d="M580 432 Q580 418 600 420 L625 428 Q640 432 640 442 L580 442Z" fill="#6d3b1f" ${OUT}/>`)}
    ${spot("mala", `${rc(55, 404, 120, 70, "#2a5fb0", OUT)}${rc(100, 394, 30, 10, "#1b3f7a")}${rc(55, 432, 120, 6, "#1b3f7a")}${ci(70, 480, 6, "#222")}${ci(160, 480, 6, "#222")}`)}
  `;
}

function casaDeBanho(cor) {
  let tiles = "";
  for (let x = 0; x < 800; x += 50) tiles += `<line x1="${x}" y1="0" x2="${x}" y2="372" stroke="#00000014"/>`;
  for (let y = 0; y < 372; y += 50) tiles += `<line x1="0" y1="${y}" x2="800" y2="${y}" stroke="#00000014"/>`;
  return `
    ${shell(cor, "#c7d4dc", false)}${tiles}
    ${spot("banheira", `${rc(30, 286, 280, 76, "#fff", OUT)}<path d="M20 286 H320 Q320 340 290 362 H50 Q20 340 20 286Z" fill="#f4f8fb" ${OUT}/>${rc(60, 366, 20, 10, "#9aa6b2")}${rc(260, 366, 20, 10, "#9aa6b2")}${rc(280, 240, 8, 48, "#9aa6b2")}${rc(268, 236, 30, 8, "#9aa6b2")}`)}
    ${spot("toalhas", `${rc(335, 92, 90, 8, "#9aa6b2")}${rc(342, 100, 32, 80, "#e8657a", OUT)}${rc(380, 100, 36, 70, "#4a9fd0", OUT)}`)}
    ${spot("maquina", `${rc(335, 262, 84, 110, "#f4f4f4", OUT)}${ci(377, 322, 30, "#cfd8e0", OUT)}${ci(377, 322, 22, "#7aa9c9")}${rc(345, 270, 30, 8, "#aab")}${ci(402, 274, 4, "#6f6")}`)}
    ${spot("sanita", `${rc(448, 224, 56, 70, "#fff", OUT)}${rc(442, 218, 68, 12, "#eef3f7", OUT)}<path d="M440 292 H520 Q520 340 480 356 Q440 340 440 292Z" fill="#fff" ${OUT}/>${rc(462, 356, 36, 16, "#eef3f7")}`)}
    ${spot("armarioEspelho", `${rc(540, 70, 120, 150, "#eef3f7", OUT)}${rc(550, 80, 100, 130, "#bfe0ee")}<path d="M560 200 L610 90 L625 90 L575 200Z" fill="#ffffff66"/>`)}
    ${spot("lavatorio", `${rc(560, 268, 80, 14, "#fff", OUT)}<path d="M562 280 H638 L626 312 H574Z" fill="#fff" ${OUT}/>${rc(588, 312, 24, 60, "#eef3f7", OUT)}${rc(596, 244, 8, 26, "#9aa6b2")}${rc(588, 240, 24, 6, "#9aa6b2")}`)}
    ${spot("cesto", `${rc(690, 300, 80, 72, "#c9a46a", OUT)}<path d="M690 330 H770 M690 350 H770 M715 300 V372 M745 300 V372" stroke="#8a6a3a" stroke-width="3"/>${rc(700, 288, 60, 16, "#e8657a")}`)}
    ${spot("tapete", `${el(430, 440, 120, 30, "#4aa89c", OUT)}${el(430, 440, 90, 20, "#7fd1c6")}`)}
  `;
}

function portaria(cor) {
  let checker = "";
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 16; c++) {
      if ((r + c) % 2 === 0) checker += `<rect x="${c * 50}" y="${372 + r * 32}" width="50" height="32" fill="#00000026"/>`;
    }
  }
  let boxes = "";
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      boxes += `${rc(342 + c * 26, 90 + r * 44, 22, 38, "#9aa6b2", OUT)}${rc(347 + c * 26, 108 + r * 44, 12, 3, "#222")}`;
    }
  }
  return `
    ${shell(cor, "#efe6d2", false)}${checker}
    ${rc(0, 250, 800, 8, "#00000018")}
    <circle cx="90" cy="110" r="34" fill="#fff" ${OUT}/><circle cx="90" cy="110" r="28" fill="#fffbe6"/><path d="M90 110 V90 M90 110 L106 116" stroke="#333" stroke-width="3" fill="none"/>
    ${spot("balcao", `${rc(30, 250, 220, 122, "#6d4a2f", OUT)}${rc(20, 238, 240, 16, "#8a5a2f", OUT)}${rc(50, 270, 80, 70, "#563a24")}${rc(146, 224, 36, 14, "#d9d9d9", OUT)}${ci(164, 220, 6, "#f4c542")}${rc(206, 218, 36, 20, "#222")}${rc(214, 210, 20, 10, "#222")}`)}
    ${spot("planta", `<path d="M295 320 L270 240 Q292 262 298 300Z M295 320 L322 236 Q316 280 301 318Z M295 320 L255 276 Q290 286 292 318Z M295 320 L338 280 Q308 290 298 320Z" fill="#3c8a4a"/>${rc(272, 320, 46, 52, "#c0662f", OUT)}${rc(266, 314, 58, 10, "#d9773a")}`)}
    ${spot("caixas", `${rc(330, 78, 172, 142, "#6d6d78", OUT)}${boxes}`)}
    ${spot("avisos", `${rc(520, 90, 110, 96, "#8a5a2f", OUT)}${rc(528, 98, 94, 80, "#d9a066")}${rc(536, 106, 30, 36, "#fff")}${rc(574, 110, 36, 28, "#ffe08a")}${rc(540, 148, 40, 24, "#fff")}${rc(588, 150, 26, 22, "#f4a6a6")}${ci(551, 108, 3, "#c0392b")}`)}
    ${spot("extintor", `${rc(528, 270, 26, 82, "#c0392b", OUT)}${rc(534, 258, 14, 14, "#222")}${rc(548, 262, 22, 6, "#222")}${rc(528, 300, 26, 14, "#fff")}`)}
    ${spot("bicicleta", `${ci(590, 340, 30, "none", `stroke="#222" stroke-width="5"`)}${ci(650, 340, 30, "none", `stroke="#222" stroke-width="5"`)}<path d="M590 340 L615 296 L652 296 L650 340 M615 296 L632 340 L590 340 M648 296 L660 284" stroke="#c0392b" stroke-width="5" fill="none"/>${hit(560, 280, 130, 92)}`)}
    ${spot("elevador", `${rc(690, 100, 100, 272, "#9aa6b2", OUT)}${rc(700, 120, 38, 252, "#c3ccd6", OUT)}${rc(742, 120, 38, 252, "#c3ccd6", OUT)}${rc(716, 104, 48, 12, "#222")}${ci(738, 110, 3, "#f66")}`)}
    ${spot("capacho", `${rc(340, 410, 180, 40, "#6b4a2f", OUT)}${rc(350, 418, 160, 24, "#8a6a4a")}`)}
  `;
}

function prateleira(x, y, w, linhas, paleta) {
  let out = rc(x - 6, y, w + 12, linhas * 58 + 12, "#2a1d12", OUT);
  for (let r = 0; r < linhas; r++) {
    const base = y + 56 + r * 58;
    const n = Math.floor(w / 11);
    for (let i = 0; i < n; i++) {
      const altura = 34 + ((i * 7 + r * 5) % 14);
      out += rc(x + i * (w / n), base - altura, w / n - 2, altura, paleta[(i + r) % paleta.length]);
    }
    out += rc(x - 4, base, w + 8, 6, "#6d4524");
  }
  return out;
}

function videoclube(cor) {
  return `
    ${shell(cor, "#3f3150")}
    <text x="400" y="52" font-size="34" font-weight="bold" text-anchor="middle" fill="#ff5fa2" stroke="#ff9cc8" stroke-width="1" font-family="Trebuchet MS, sans-serif">VIDEOCLUBE</text>
    ${spot("novidades", prateleira(30, 90, 220, 3, ["#c0392b", "#2a5fb0", "#f4c542", "#1e8a4c", "#8e44ad", "#e67e22"]))}
    ${spot("terror", prateleira(290, 90, 170, 3, ["#1c1c24", "#7a1c1c", "#3a2a4a", "#c0392b", "#222"]))}
    ${spot("comedia", prateleira(500, 90, 150, 3, ["#f4c542", "#e67e22", "#fff3a0", "#f08a5d", "#ffd166"]))}
    ${spot("cartaz", `${rc(684, 80, 100, 170, "#fff", OUT)}${rc(692, 88, 84, 154, "#2a1a5a")}${ci(734, 150, 24, "#ff5fa2")}<path d="M700 240 L734 180 L768 240Z" fill="#111"/><text x="734" y="112" font-size="14" font-weight="bold" text-anchor="middle" fill="#f4c542" font-family="Georgia, serif">CINEMA</text>`)}
    ${spot("balcao", `${rc(24, 282, 272, 14, "#8a5a2f", OUT)}${rc(30, 296, 260, 76, "#6d4a2f", OUT)}${rc(200, 248, 50, 34, "#222")}${rc(206, 254, 38, 16, "#7fd1c6")}${rc(60, 262, 40, 20, "#d9d9d9", OUT)}${ci(80, 258, 6, "#f4c542")}${rc(50, 310, 60, 50, "#563a24")}`)}
    ${spot("pipocas", `${rc(330, 330, 72, 42, "#c0392b", OUT)}${rc(336, 250, 60, 82, "#fff6c8", `opacity="0.85" stroke="#00000033" stroke-width="2"`)}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ci(346 + (i % 4) * 12, 316 - Math.floor(i / 4) * 12, 7, "#fff1b8")).join("")}${rc(326, 238, 80, 14, "#f4c542", OUT)}`)}
    ${spot("tv", `${rc(440, 292, 130, 62, "#111", OUT)}${rc(448, 298, 114, 48, "#2f5d86")}<path d="M452 344 L486 316 L508 332 L534 306 L560 344Z" fill="#3d7ab0"/>${rc(450, 354, 110, 18, "#5b3a22", OUT)}`)}
    ${spot("devolucoes", `${rc(610, 296, 80, 76, "#2a5fb0", OUT)}${rc(622, 312, 56, 8, "#0b1b3a")}<text x="650" y="346" font-size="9" font-weight="bold" text-anchor="middle" fill="#fff" font-family="Trebuchet MS, sans-serif">DEVOLUÇÕES</text>`)}
  `;
}

function sotao(cor) {
  return `
    ${rc(0, 0, 800, 500, "#1d140c")}
    <polygon points="0,372 0,170 400,20 800,170 800,372" fill="${cor}"/>
    ${[...Array(7)].map((_, i) => { const x = (i + 1) * 100; const topo = x <= 400 ? 170 - 0.375 * x : 20 + 0.375 * (x - 400); return `<line x1="${x}" y1="372" x2="${x}" y2="${topo}" stroke="#00000030" stroke-width="3"/>`; }).join("")}
    <line x1="0" y1="170" x2="400" y2="20" stroke="#3a2614" stroke-width="12"/><line x1="800" y1="170" x2="400" y2="20" stroke="#3a2614" stroke-width="12"/>
    ${rc(0, 372, 800, 128, "#5a4128")}
    ${[...Array(8)].map((_, i) => `<line x1="${i * 100}" y1="372" x2="${i * 100 - 50}" y2="500" stroke="#00000033" stroke-width="2"/>`).join("")}
    ${rc(0, 362, 800, 12, "#00000040")}
    ${ci(400, 110, 44, "#f2efe6", OUT)}${ci(400, 110, 36, "#8fb7d8")}${rc(398, 74, 4, 72, "#f2efe6")}${rc(364, 108, 72, 4, "#f2efe6")}

    ${spot("espelho", `${el(100, 230, 34, 62, "#c9a24a", OUT)}${el(100, 230, 26, 54, "#a9cfe0")}<path d="M82 260 Q100 190 112 180" stroke="#ffffff99" stroke-width="5" fill="none"/>`)}
    ${spot("bau", `${rc(150, 310, 130, 62, "#7a4f27", OUT)}<path d="M146 312 Q215 270 284 312Z" fill="#8a5a2f" ${OUT}/>${rc(150, 332, 130, 6, "#b8a060")}${rc(205, 322, 20, 22, "#d9c070", OUT)}${ci(215, 332, 3, "#222")}`)}
    ${spot("caixas", `${rc(300, 300, 90, 72, "#c9a46a", OUT)}${rc(312, 244, 66, 58, "#d9b87a", OUT)}${rc(300, 330, 90, 6, "#00000022")}<text x="345" y="338" font-size="14" font-weight="bold" text-anchor="middle" fill="#c0392b" font-family="Trebuchet MS, sans-serif">NATAL</text>${rc(335, 244, 20, 58, "#b8946a")}`)}
    ${spot("cavalinho", `<path d="M410 372 Q430 350 470 352 Q500 354 520 372" stroke="#8a5a2f" stroke-width="7" fill="none"/>${rc(432, 300, 70, 34, "#b0733a", OUT)}${rc(490, 266, 24, 42, "#b0733a", OUT)}${rc(494, 252, 30, 20, "#b0733a", OUT)}${ci(512, 258, 3, "#222")}${rc(436, 332, 8, 26, "#8a5a2f")}${rc(486, 332, 8, 26, "#8a5a2f")}<path d="M490 266 L482 296 L498 280Z" fill="#3a2614"/>`)}
    ${spot("manequim", `${ci(560, 166, 14, "#e8d5b0", OUT)}<path d="M536 190 Q560 180 584 190 L580 260 Q560 276 540 260Z" fill="#e8d5b0" ${OUT}/>${rc(556, 262, 8, 100, "#4a3420")}${rc(536, 362, 48, 8, "#4a3420")}${rc(544, 200, 32, 6, "#c0392b")}`)}
    ${spot("candeeiro", `<path d="M602 222 L638 222 L650 262 L590 262Z" fill="#d9b86a" ${OUT}/>${rc(617, 262, 6, 100, "#4a3420")}${rc(600, 362, 40, 8, "#4a3420")}`)}
    ${spot("relogio", `${rc(672, 150, 70, 222, "#6a4423", OUT)}${rc(682, 160, 50, 56, "#4a2d14")}${ci(707, 188, 20, "#f2efe6")}<path d="M707 188 V174 M707 188 L718 194" stroke="#222" stroke-width="3" fill="none"/>${rc(684, 232, 46, 110, "#4a2d14")}${ci(707, 290, 12, "#d9b86a")}`)}
    ${spot("tapete", `${rc(748, 250, 38, 122, "#b5483a", OUT)}${[0, 1, 2, 3, 4, 5].map((i) => rc(748, 256 + i * 20, 38, 8, "#f2d9a0")).join("")}${el(767, 250, 19, 6, "#e8c488", OUT)}`)}
  `;
}

function entrada(cor) {
  let azulejos = "";
  for (let x = 0; x < 800; x += 40) for (let y = 250; y < 360; y += 40) azulejos += `${rc(x + 1, y + 1, 38, 38, "#f4f8ff")}${ci(x + 20, y + 20, 6, "none", `stroke="#2a5fb0" stroke-width="2"`)}`;
  let degraus = "";
  for (let i = 0; i < 7; i++) degraus += `${rc(440 + i * 50, 372 - (i + 1) * 30, 360 - i * 50, 30, i % 2 ? "#b88a58" : "#a57a4a", OUT)}`;
  return `
    ${shell(cor, "#cfc9b6", false)}
    ${azulejos}
    ${rc(0, 244, 800, 8, "#2a5fb0")}
    ${[...Array(16)].map((_, i) => [...Array(3)].map((__, r) => ((i + r) % 2 === 0 ? rc(i * 50, 374 + r * 42, 50, 42, "#00000022") : "")).join("")).join("")}
    ${rc(30, 70, 150, 302, "#e1dccb")}${rc(40, 80, 130, 292, "#1f6b3a", OUT)}${rc(52, 92, 106, 90, "#9fd0c0", OUT)}${rc(52, 196, 106, 160, "#2f8a4f", OUT)}${ci(150, 280, 5, "#f4c542")}

    ${spot("candeeiro", `${rc(328, 0, 4, 40, "#555")}<path d="M300 40 L360 40 L346 80 L314 80Z" fill="#f4c542" ${OUT}/>${ci(330, 84, 6, "#fff3b0")}`)}
    ${spot("quadroEletrico", `${rc(215, 112, 60, 74, "#9aa6b2", OUT)}${rc(222, 120, 46, 58, "#c3ccd6")}${rc(230, 130, 8, 24, "#c0392b")}${rc(244, 130, 8, 24, "#2a5fb0")}`)}
    ${spot("cabide", `${rc(320, 130, 90, 8, "#6d4524", OUT)}${[0, 1, 2].map((i) => ci(334 + i * 30, 146, 4, "#c9a24a")).join("")}<path d="M345 148 L365 148 L372 260 L338 260Z" fill="#3a5a8a" ${OUT}/>${rc(350, 142, 10, 8, "#555")}<path d="M378 148 L398 148 L402 230 L374 230Z" fill="#8a3a3a" ${OUT}/>`)}
    ${spot("relogio", `${ci(590, 92, 34, "#f2efe6", OUT)}${ci(590, 92, 28, "#fffbe6")}<path d="M590 92 V70 M590 92 L606 100" stroke="#222" stroke-width="3" fill="none"/>`)}
    ${spot("planta", `<path d="M220 300 L202 230 Q220 250 224 280Z M220 300 L246 224 Q240 262 226 298Z M220 300 L184 258 Q214 268 218 298Z M220 300 L258 262 Q232 270 224 300Z" fill="#3c8a4a"/>${rc(198, 300, 44, 72, "#c0662f", OUT)}${rc(193, 294, 54, 10, "#d9773a")}`)}
    ${spot("guardaChuvas", `${rc(262, 300, 40, 72, "#555d66", OUT)}${rc(272, 250, 6, 54, "#c0392b")}${rc(284, 240, 6, 64, "#2a5fb0")}<path d="M268 252 Q276 232 284 252Z M281 244 Q290 224 298 244Z" fill="#c0392b"/>`)}
    ${degraus}
    <path d="M440 342 L800 162 L800 140 L440 320Z" fill="#6d4524" ${OUT}/>
    ${spot("escadas", `<polygon points="470,372 800,372 800,196" fill="#2a2018" ${OUT}/>${rc(640, 300, 80, 72, "#4a3420", OUT)}${ci(700, 340, 4, "#c9a24a")}${hit(470, 200, 330, 172)}`)}
    ${spot("capacho", `${rc(60, 410, 130, 44, "#6b4a2f", OUT)}${rc(70, 418, 110, 28, "#8a6a4a")}`)}
  `;
}

const DIVISOES = {
  entrada: {
    nome: "Entrada do prédio",
    svg: entrada,
    sitios: {
      escadas: "debaixo das escadas", capacho: "debaixo do capacho", guardaChuvas: "no porta-guarda-chuvas", quadroEletrico: "no quadro elétrico",
      cabide: "no casaco do cabide", planta: "no vaso da planta", candeeiro: "no candeeiro do teto", relogio: "atrás do relógio",
    },
  },
  sotao: {
    nome: "Sótão",
    svg: sotao,
    sitios: {
      bau: "dentro do baú velho", caixas: "na caixa dos enfeites de Natal", cavalinho: "no cavalinho de baloiço", manequim: "no manequim",
      relogio: "atrás do relógio de pé", tapete: "no tapete enrolado", espelho: "atrás do espelho antigo", candeeiro: "no candeeiro velho",
    },
  },
  videoclube: {
    nome: "Videoclube",
    svg: videoclube,
    sitios: {
      balcao: "no balcão", novidades: "nas novidades da prateleira", terror: "na prateleira de terror", comedia: "na prateleira de comédia",
      cartaz: "atrás do cartaz", devolucoes: "na caixa de devoluções", pipocas: "na máquina de pipocas", tv: "atrás da televisão",
    },
  },
  cozinha: {
    nome: "Cozinha",
    svg: cozinha,
    sitios: {
      frigorifico: "no frigorífico", armario: "no armário de cima", gaveta: "na gaveta dos talheres", fogao: "no fogão",
      panela: "dentro da panela", caixote: "no caixote do lixo", mesa: "debaixo da mesa", microondas: "no micro-ondas",
    },
  },
  sala: {
    nome: "Sala",
    svg: sala,
    sitios: {
      sofa: "debaixo das almofadas do sofá", estante: "na estante", tv: "no móvel da televisão", planta: "no vaso da planta",
      tapete: "debaixo do tapete", quadro: "atrás do quadro", mesaCentro: "na mesa de centro", cortina: "atrás da cortina",
    },
  },
  quarto: {
    nome: "Quarto",
    svg: quarto,
    sitios: {
      cama: "debaixo da almofada da cama", mesinha: "na mesa de cabeceira", roupeiro: "no roupeiro", comoda: "na cómoda",
      espelho: "atrás do espelho", sapatos: "dentro dos sapatos", mala: "dentro da mala", candeeiro: "no candeeiro",
    },
  },
  casaDeBanho: {
    nome: "Casa de banho",
    svg: casaDeBanho,
    sitios: {
      banheira: "na banheira", sanita: "atrás da sanita", lavatorio: "no lavatório", armarioEspelho: "no armário do espelho",
      cesto: "no cesto da roupa", toalhas: "entre as toalhas", maquina: "na máquina de lavar", tapete: "debaixo do tapete",
    },
  },
  portaria: {
    nome: "Portaria",
    svg: portaria,
    sitios: {
      balcao: "no balcão da porteira", caixas: "nas caixas do correio", planta: "no vaso da planta", avisos: "atrás do quadro de avisos",
      elevador: "junto ao elevador", capacho: "debaixo do capacho", extintor: "atrás do extintor", bicicleta: "na bicicleta",
    },
  },
};
