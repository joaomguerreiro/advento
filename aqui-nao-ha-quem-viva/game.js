const STORAGE_KEY = "aqui-nao-ha-quem-viva-v1";
const TOTAL = 24;
const DIVISOES_ORDEM = ["cozinha", "sala", "quarto", "casaDeBanho", "portaria", "entrada", "videoclube", "sotao"];
const LOCAIS_ESPECIAIS = ["portaria", "entrada", "videoclube", "sotao"];
const GIFT_COLORS = ["#c0392b", "#1e6b3c", "#b8860b", "#8e44ad", "#2471a3"];
const QUIPS = [
  "Só encontraste pó.",
  "Nada. Nem uma migalha.",
  "Há aqui uma meia desemparelhada, mas prenda nada.",
  "Cheira a refogado, mas prenda nem vê-la.",
  "Ouviu-se um vizinho a bater na parede. Nada de prenda.",
  "Só há um bilhete de lotaria… sem prémio.",
  "Aqui não está. Continua!",
  "Um clip, uma moeda de 1 cêntimo e mais nada.",
  "Os vizinhos estão a olhar de lado. Nada por aqui.",
];

const $ = (id) => document.getElementById(id);
const presentes = $("presentes");
const statusEl = $("status");
const modal = $("modal");
const modalBody = $("modalBody");
const buildingScreen = $("buildingScreen");
const roomScreen = $("roomScreen");

function h(tag, props = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value);
  }
  node.append(...kids.filter(Boolean));
  return node;
}

/* ---------- Dados ---------- */
function casaPorId(id) {
  if (id === "portaria") return PORTARIA;
  if (id === "videoclube") return VIDEOCLUBE;
  if (id === "sotao") return SOTAO;
  if (id === "entrada") return ENTRADA;
  return APARTAMENTOS.find((a) => a.id === id) || APARTAMENTOS[0];
}

// Chave no imagens.js: "casa:divisao" (vista principal) ou "casa:divisao:vista" (outras fotos da mesma divisão)
function chaveImagem(casaId, divisao, vista = "") {
  return vista ? `${casaId}:${divisao}:${vista}` : `${casaId}:${divisao}`;
}

// As fotos são grandes (~2 MB): sem pré-carregamento a chave (pequena) aparecia antes da foto e denunciava o sítio
const fotosCarregadas = new Map();
function carregarFoto(src) {
  if (!fotosCarregadas.has(src)) {
    const img = new Image();
    img.src = src;
    fotosCarregadas.set(src, img.decode().catch(() => {}));
  }
  return fotosCarregadas.get(src);
}

function imagemDaDivisao(casaId, divisao, vista = "") {
  return (typeof IMAGENS_DIVISOES !== "undefined" && IMAGENS_DIVISOES[chaveImagem(casaId, divisao, vista)]) || null;
}

// Todas as vistas (fotos) de uma divisão: "" é a principal; as outras são o texto depois do 3.º ":"
function vistasDe(casaId, divisao) {
  if (typeof IMAGENS_DIVISOES === "undefined") return [];
  const base = chaveImagem(casaId, divisao);
  return Object.keys(IMAGENS_DIVISOES)
    .filter((chave) => chave === base || chave.startsWith(`${base}:`))
    .map((chave) => chave.slice(base.length + 1));
}

// Que vista mostrar: na casa certa, a vista pedida no dia; nas outras, uma qualquer (fixa para cada dia)
function escolherVista(onde, casaId, divisao, dia) {
  const vistas = vistasDe(casaId, divisao);
  if (!vistas.length) return "";
  if (casaId === onde.casa && divisao === onde.divisao) {
    const pedida = onde.vista ?? ""; // sem "vista" usa-se a foto principal
    return vistas.includes(pedida) ? pedida : vistas[0];
  }
  return vistas[dia % vistas.length];
}

// Esconderijos de uma divisão (da fotografia, se existir, ou do desenho): id -> nome
function sitiosDe(casaId, divisao, vista = "") {
  const foto = imagemDaDivisao(casaId, divisao, vista);
  if (foto) return Object.fromEntries(Object.entries(foto.sitios).map(([id, s]) => [id, s.nome]));
  return DIVISOES[divisao].sitios;
}

// Se a casa tem fotografias, mostra-se sempre uma delas (a da divisão pedida, se existir)
function divisaoDaCasa(casaId, divisaoPedida) {
  if (typeof IMAGENS_DIVISOES === "undefined" || vistasDe(casaId, divisaoPedida).length) return divisaoPedida;
  const fotos = Object.keys(IMAGENS_DIVISOES).filter((chave) => chave.startsWith(`${casaId}:`));
  return fotos.length ? fotos[0].split(":")[1] : divisaoPedida;
}

function configDoDia(n) {
  const custom = DIAS[n] || {};
  const divisaoPedida = custom.onde?.divisao && DIVISOES[custom.onde.divisao] ? custom.onde.divisao : DIVISOES_ORDEM[(n - 1) % DIVISOES_ORDEM.length];
  const casaPedida = custom.onde?.casa;
  const casa = LOCAIS_ESPECIAIS.includes(divisaoPedida)
    ? divisaoPedida
    : casaPedida && !LOCAIS_ESPECIAIS.includes(casaPedida) ? casaPedida : APARTAMENTOS[(n - 1) % APARTAMENTOS.length].id;
  const divisao = divisaoDaCasa(casa, divisaoPedida);
  const vista = escolherVista({ casa, divisao, vista: custom.onde?.vista }, casa, divisao, n);
  const sitios = Object.keys(sitiosDe(casa, divisao, vista));
  const sitio = sitios.includes(custom.onde?.sitio) ? custom.onde.sitio : sitios[(n * 3) % sitios.length];
  if (custom.onde?.sitio && sitio !== custom.onde.sitio) {
    console.warn(`Dia ${n}: o sítio "${custom.onde.sitio}" não existe em ${casa}/${divisao}${vista ? "/vista " + vista : ""}. Sítios válidos: ${sitios.join(", ")}`);
  }
  if (custom.dificuldade && !DIFICULDADES[custom.dificuldade]) {
    console.warn(`Dia ${n}: a dificuldade "${custom.dificuldade}" não existe. Opções: ${Object.keys(DIFICULDADES).join(", ")}`);
  }
  const dificuldade = DIFICULDADES[custom.dificuldade] ? custom.dificuldade : "normal";
  return {
    dica: custom.dica ?? `Dica do dia ${n}: ainda por escrever 😉`,
    dificuldade,
    grinch: custom.grinch ?? DIFICULDADES[dificuldade].grinch ?? DIFICULDADES[dificuldade].descricao,
    onde: { casa, divisao, vista, sitio, objeto: custom.onde?.objeto ?? null },
    prenda: { emoji: "🎁", titulo: `Prenda do dia ${n}`, ...custom.prenda },
  };
}

/* Regras do dia (vidas e tempo total) segundo a sua dificuldade */
function regrasDoDia(n) {
  const id = configDoDia(n).dificuldade;
  const d = DIFICULDADES[id];
  return {
    id,
    ...d,
    vidas: d.vidasIlimitadas ? Infinity : d.vidas ?? VIDAS,
    tempoTotal: d.tempoIlimitado ? Infinity : Math.max(5, TEMPO_PROCURA + (d.tempo ?? 0)),
    chaves: d.chaves ?? 1,
    escuro: Boolean(d.escuro),
  };
}

/* O objeto da prenda desenhado por cima da divisão (coordenadas da imagem/desenho; x,y é o centro) */
function objetoSvg(o) {
  const t = o.tamanho || 44;
  const r = t / 2;
  const inclinacao = o.rotacao ?? -18;
  let desenho;
  if (o.emoji) {
    desenho = `<text x="${o.x}" y="${o.y}" font-size="${t}" text-anchor="middle" dominant-baseline="central">${o.emoji}</text>`;
  } else {
    // Por omissão o objeto escondido é a chave dourada; as falsas são prateadas
    const prateada = o.falsa !== undefined ? ' style="filter: grayscale(1) brightness(1.2)"' : "";
    desenho = `<image href="${o.image || "imagens/chave.png"}" x="${o.x - r}" y="${o.y - r}" width="${t}" height="${t}" transform="rotate(${inclinacao} ${o.x} ${o.y})"${prateada}/>`;
  }
  const falsa = o.falsa !== undefined;
  return `<g class="spot objeto${falsa ? " falsa" : ""}" data-spot="${falsa ? `__falsa${o.falsa}` : "__objeto"}">${desenho}<circle cx="${o.x}" cy="${o.y}" r="${r * 1.1}" fill="rgba(0,0,0,0)"/></g>`;
}

/* ---------- Estado ---------- */
let state = load();

function load() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { /* ignora dados inválidos */ }
  const result = { results: {}, dicas: {}, abertas: {}, test: false, ...saved };
  // Uma tentativa interrompida (ex.: página recarregada a meio) conta como perdida
  for (const [day, status] of Object.entries(result.results)) if (status === "playing") result.results[day] = "lost";
  localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
  return result;
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* ---------- Hora de Lisboa ---------- */
const lisbonFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Lisbon",
  year: "numeric", month: "numeric", day: "numeric",
  hour: "numeric", minute: "numeric", second: "numeric",
  hourCycle: "h23",
});

function lisbonNow() {
  const parts = {};
  for (const { type, value } of lisbonFormat.formatToParts(new Date())) parts[type] = Number(value);
  return { year: parts.year, month: parts.month - 1, day: parts.day, hour: parts.hour, minute: parts.minute, second: parts.second };
}

function today() {
  const now = lisbonNow();
  return now.month < 11 ? 0 : Math.min(now.day, TOTAL);
}

const isUnlocked = (day) => state.test || day <= today();

/* ---------- Calendário (janelas) ---------- */
function giftVisual(prenda) {
  if (prenda.image) return h("img", { src: prenda.image, alt: prenda.titulo });
  return h("span", { class: "emoji", text: prenda.emoji || "🎁" });
}

function giftButton(day, current) {
  const status = state.results[day];
  const unlocked = isUnlocked(day);
  const btn = h("button", { type: "button", class: "gift-btn", style: `--c:${GIFT_COLORS[(day - 1) % GIFT_COLORS.length]}` });

  if (!unlocked) btn.classList.add("locked");
  if (status === "won") btn.classList.add("won");
  if (status === "lost") btn.classList.add("lost");
  if (!state.test && day === current && !status) btn.classList.add("today");

  if (status === "won") {
    btn.append(h("span", { class: "g-prize" }, h("img", { src: "imagens/chave.png", alt: "Chave" })));
    if (regrasDoDia(day).chaves > 1) btn.append(h("span", { class: "g-bonus", text: `×${regrasDoDia(day).chaves}` }));
    if (!state.abertas?.[day]) btn.append(h("span", { class: "g-pendente", text: "🎁", title: "Prenda por abrir" }));
  }
  btn.append(
    h("span", { class: "g-lid" }, h("span", { class: "g-bow", text: "🎀" })),
    h("span", { class: "g-box" }),
    h("span", { class: "g-num", text: day })
  );
  if (status === "lost") btn.append(h("span", { class: "g-cross", text: "✖" }));
  if (!unlocked) {
    btn.append(h("span", { class: "g-quando", text: `🔒 ${day} dez` }));
    btn.title = `Abre a ${day} de dezembro`;
  }

  const label = !unlocked ? `bloqueado, abre a ${day} de dezembro` : status === "won" ? "chave encontrada" : status === "lost" ? "sem chave" : "por abrir";
  btn.setAttribute("aria-label", `Presente do dia ${day} (${label})`);
  btn.addEventListener("click", () => onGiftClick(day, btn));
  return btn;
}

let colunas = 0;

function render() {
  presentes.replaceChildren();
  const current = today();
  colunas = window.innerWidth < 640 ? 4 : 6;

  for (let start = 1; start <= TOTAL; start += colunas) {
    const shelf = h("div", { class: "shelf", style: `--cols:${colunas}` });
    for (let day = start; day < start + colunas && day <= TOTAL; day++) shelf.append(giftButton(day, current));
    presentes.append(shelf);
  }

  const chaves = chavesNoSaco();
  const total = totalDeChaves();
  if (state.test) statusEl.textContent = `Modo de teste ativo · ${chaves}/${total} chaves encontradas`;
  else if (current === 0) statusEl.textContent = "O calendário abre a 1 de dezembro. Já falta pouco! ⏳";
  else statusEl.textContent = `Hoje é dia ${current} · ${chaves}/${total} chaves encontradas`;
  atualizarSaco(chaves);
  renderPorAbrir();
}

/* ---------- O saco do Pai Natal ---------- */
let sacoSalta = false;

// Cada dia ganho vale 1 chave (ou mais, como na Black Friday)
function chavesNoSaco() {
  return Object.entries(state.results)
    .filter(([, s]) => s === "won")
    .reduce((soma, [dia]) => soma + regrasDoDia(Number(dia)).chaves, 0);
}

function totalDeChaves() {
  return Array.from({ length: TOTAL }, (_, i) => regrasDoDia(i + 1).chaves).reduce((a, b) => a + b, 0);
}

function atualizarSaco(chaves) {
  $("sacoNum").textContent = chaves;
  $("sacoTexto").textContent = chaves === 1 ? "1 chave no saco do Pai Natal" : `${chaves} chaves no saco do Pai Natal`;
  $("sacoChaves").replaceChildren(
    ...Array.from({ length: Math.min(chaves, 4) }, (_, i) =>
      h("img", { src: "imagens/chave.png", alt: "", style: `--i:${i}` })
    )
  );
  if (sacoSalta) {
    sacoSalta = false;
    const saco = $("saco");
    saco.classList.remove("salta");
    void saco.offsetWidth;
    saco.classList.add("salta");
  }
}

window.addEventListener("resize", () => {
  const novas = window.innerWidth < 640 ? 4 : 6;
  if (novas !== colunas && !room) render();
});

function onGiftClick(day, btn) {
  if (!isUnlocked(day)) {
    btn.classList.remove("shake");
    void btn.offsetWidth;
    btn.classList.add("shake");
    return;
  }
  const status = state.results[day];
  if (status === "won") showWon(day, false);
  else if (status === "lost") showLostInfo(day);
  else if (state.dicas?.[day]) {
    // A dica só se mostra uma vez: quem volta a abrir segue direto para o prédio
    currentDay = day;
    openBuilding(day);
  } else abrirPresente(day);
}

/* ---------- Janela de diálogo ---------- */
let onModalClose = null;

function showModal(...nodes) {
  modalBody.replaceChildren(...nodes.filter(Boolean));
  modal.hidden = false;
}

function hideModal() {
  if (modal.hidden) return;
  limparDica();
  modal.hidden = true;
  const callback = onModalClose;
  onModalClose = null;
  if (callback) callback();
}

$("modalClose").addEventListener("click", hideModal);
modal.addEventListener("click", (e) => { if (e.target === modal) hideModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") hideModal(); });

let abrirToken = 0;

/* Abre o presente com uma pequena animação e revela a dica */
function abrirPresente(day) {
  const token = ++abrirToken;
  const prenda = h("div", { class: "gift-open", style: `--c:${GIFT_COLORS[(day - 1) % GIFT_COLORS.length]}` },
    h("div", { class: "go-glow" }),
    h("div", { class: "go-box" }),
    h("div", { class: "go-lid" }, h("span", { class: "go-bow", text: "🎀" }))
  );
  showModal(
    h("h2", { text: `Dia ${day}` }),
    prenda,
    h("p", { class: "rules", text: "A abrir o presente…" })
  );
  prenda.classList.add("shaking");

  setTimeout(() => {
    if (token !== abrirToken || modal.hidden) return;
    prenda.classList.remove("shaking");
    prenda.classList.add("opening");
    burst();
  }, 1200);

  setTimeout(() => {
    if (token !== abrirToken || modal.hidden) return;
    // Nos dias com dificuldade o Grinch aparece primeiro a explicar o dia
    if (regrasDoDia(day).id !== "normal") mostrarGrinch(day);
    else mostrarDica(day);
  }, 2200);
}

/* O Grinch explica o dia (a mensagem vem de "grinch" em DIAS ou, se faltar, da dificuldade) */
function mostrarGrinch(day, seguinte = () => mostrarDica(day)) {
  const cfg = configDoDia(day);
  const regras = regrasDoDia(day);
  showModal(
    h("h2", { text: `Dia ${day} · O Grinch apareceu! 😈` }),
    h("div", { class: "grinch-cena" },
      h("div", { class: "grinch-fig" }, h("img", { class: "grinch-img", src: "imagens/grinch.png", alt: "O Grinch" })),
      h("div", { class: "grinch-balao" },
        h("p", { class: "grinch-fala", text: cfg.grinch }),
        h("p", { class: "grinch-dif", text: `${regras.emoji} ${regras.nome}` })
      )
    ),
    h("div", { class: "actions" },
      h("button", { class: "btn", type: "button", text: "Vamos ver a dica 👉", onclick: seguinte })
    )
  );
}

let dicaTimers = [];

function limparDica() {
  dicaTimers.forEach(clearTimeout);
  dicaTimers = [];
}

/* A dica fica visível TEMPO_DICA s, desaparece, e passados TEMPO_MEMORIZAR s o jogo avança sozinho */
function mostrarDica(day) {
  limparDica();
  state.dicas = { ...state.dicas, [day]: true };
  save();

  const cfg = configDoDia(day);
  const regras = regrasDoDia(day);
  const clue = h("p", { class: "clue", text: cfg.dica });
  const info = h("p", { class: "rules", text: `A dica desaparece daqui a ${TEMPO_DICA} segundos. Memoriza-a!` });
  const barra = h("div", { class: "dica-barra" }, h("span", { style: `animation-duration:${TEMPO_DICA}s` }));
  showModal(
    h("h2", { text: `Dia ${day} · A dica 📝` }),
    clue,
    barra,
    info,
    h("div", { class: "actions" },
      h("button", { class: "btn", type: "button", text: "Percebi 👍", onclick: () => { hideModal(); openBuilding(day); } })
    )
  );

  dicaTimers.push(setTimeout(() => {
    clue.textContent = "🙈 A dica desapareceu! Lembra-te dela…";
    clue.classList.add("escondida");
    info.textContent = `Vais ser levado ao prédio daqui a ${TEMPO_MEMORIZAR} segundos. Procura a chave 🔑${Number.isFinite(regras.tempoTotal) ? ` em ${regras.tempoTotal} segundos` : " sem limite de tempo"}. Só tens uma tentativa!`;
    barra.replaceChildren(h("span", { class: "fase2", style: `animation-duration:${TEMPO_MEMORIZAR}s` }));
  }, TEMPO_DICA * 1000));

  dicaTimers.push(setTimeout(() => {
    hideModal();
    openBuilding(day);
  }, (TEMPO_DICA + TEMPO_MEMORIZAR) * 1000));
}

/* Onde a chave estava, para as mensagens finais */
function ondeEstava(day) {
  const { onde } = configDoDia(day);
  const sitio = onde.objeto?.nome ?? sitiosDe(onde.casa, onde.divisao, onde.vista)[onde.sitio];
  return `Estava ${sitio} · ${casaPorId(onde.casa).nome}`;
}

function showWon(day, celebrate) {
  const chaves = chavesNoSaco();
  const ganhas = regrasDoDia(day).chaves;
  const imagens = Array.from({ length: ganhas }, () => h("img", { src: "imagens/chave.png", alt: "Chave dourada" }));
  const nodes = [
    h("h2", { text: `Dia ${day} · Encontraste a chave! 🎉` }),
    h("div", { class: "reveal-visual" }, ...imagens),
    ganhas > 1 && h("p", { class: "saco-msg", text: `🛍️ Black Friday: levas ${ganhas} chaves pelo preço de 1!` }),
    h("p", { class: "saco-msg", text: `🎅 ${ganhas > 1 ? `As ${ganhas} chaves entraram` : "A chave entrou"} no saco do Pai Natal: já tens ${chaves} ${chaves === 1 ? "chave" : "chaves"}!` }),
    h("p", { class: "where", text: ondeEstava(day) }),
    ...(state.abertas?.[day] ? blocoPrenda(day) : blocoPerguntaPrenda(day)),
  ];
  showModal(...nodes);
  if (celebrate) burst();
}

/* ---------- A prenda: pergunta, código de 4 dígitos e descrição ---------- */
function blocoPrenda(day) {
  const { prenda } = configDoDia(day);
  return [
    h("h3", { text: `${prenda.emoji || "🎁"} ${prenda.titulo}` }),
    prenda.descricao && h("p", { text: prenda.descricao }),
    prenda.explicacao && h("p", { class: "explanation", text: prenda.explicacao }),
    h("div", { class: "actions" }, h("button", { class: "btn", type: "button", text: "Fechar", onclick: hideModal })),
  ];
}

function blocoPerguntaPrenda(day) {
  return [
    h("h3", { text: "🎁 Podes abrir a tua prenda!" }),
    h("p", { class: "rules", text: "Já abriste a prenda?" }),
    h("div", { class: "actions" },
      h("button", { class: "btn", type: "button", text: "Sim 🎉", onclick: () => pedirCodigo(day, () => showWon(day, false)) }),
      h("button", { class: "btn ghost", type: "button", text: "Não", onclick: () => prendaAdiada(day) })
    ),
  ];
}

function prendaAdiada(day) {
  showModal(
    h("h2", { text: `Dia ${day}` }),
    h("div", { class: "reveal-visual", text: "😊" }),
    h("p", { text: "Ok, quando quiseres abrir estarei por cá!" }),
    h("p", { class: "rules", text: "Encontras as prendas por abrir no menu principal." }),
    h("div", { class: "actions" }, h("button", { class: "btn", type: "button", text: "Fechar", onclick: hideModal }))
  );
}

// "voltar" é o que o botão Voltar faz (a janela de onde se veio)
function pedirCodigo(day, voltar = hideModal) {
  const { prenda } = configDoDia(day);
  if (!prenda.codigo) { // sem código definido em data.js: abre logo
    abrirPrenda(day);
    return;
  }
  const erro = h("p", { class: "codigo-erro", "aria-live": "polite" });
  const campo = h("input", {
    class: "codigo-input", type: "text", inputmode: "numeric", pattern: "[0-9]*", maxlength: "4",
    autocomplete: "off", placeholder: "••••", "aria-label": "Código de 4 dígitos",
  });
  const confirmar = () => {
    if (campo.value === String(prenda.codigo)) {
      abrirPrenda(day);
      return;
    }
    erro.textContent = campo.value.length < 4 ? "Faltam dígitos: o código tem 4." : "❌ Código errado. Tenta outra vez.";
    campo.classList.remove("tremer");
    void campo.offsetWidth;
    campo.classList.add("tremer");
    campo.select();
  };
  campo.addEventListener("input", () => {
    campo.value = campo.value.replace(/\D/g, "").slice(0, 4);
    erro.textContent = "";
  });
  campo.addEventListener("keydown", (e) => { if (e.key === "Enter") confirmar(); });
  showModal(
    h("h2", { text: `Dia ${day} · O código da prenda 🔐` }),
    h("p", { text: "Escreve o código de 4 dígitos que encontraste na prenda." }),
    campo,
    erro,
    h("div", { class: "actions" },
      h("button", { class: "btn", type: "button", text: "Abrir 🎁", onclick: confirmar }),
      h("button", { class: "btn ghost", type: "button", text: "Voltar", onclick: voltar })
    )
  );
  setTimeout(() => campo.focus(), 50);
}

function abrirPrenda(day) {
  state.abertas = { ...state.abertas, [day]: true };
  save();
  render();
  const { prenda } = configDoDia(day);
  showModal(
    h("h2", { text: `Dia ${day} · A tua prenda 🎁` }),
    h("div", { class: "reveal-visual", text: prenda.emoji || "🎁" }),
    ...blocoPrenda(day)
  );
  burst();
}

/* Prendas ganhas e ainda por abrir, no menu principal */
function renderPorAbrir() {
  const caixa = $("porAbrir");
  const dias = Object.entries(state.results)
    .filter(([dia, s]) => s === "won" && !state.abertas?.[dia])
    .map(([dia]) => Number(dia))
    .sort((a, b) => a - b);
  caixa.hidden = dias.length === 0;
  caixa.replaceChildren(
    h("h2", { text: "🎁 Prendas por abrir" }),
    h("p", { class: "rules", text: "Escolhe a prenda que já abriste e escreve o código." }),
    h("div", { class: "por-abrir-lista" },
      ...dias.map((dia) => h("button", { class: "btn", type: "button", text: `Dia ${dia}`, onclick: () => pedirCodigo(dia) }))
    )
  );
}

/* ---------- Descobre onde estava (treino: não conta para as chaves) ---------- */
// Só para dias perdidos e depois de o dia ter passado (no modo de teste, logo)
const podeDescobrir = (day) => state.results[day] === "lost" && (state.test || today() > day);

function iniciarTreino(day) {
  currentDay = day;
  const base = regrasDoDia(day);
  // Vidas e tempo ilimitados; as outras regras da dificuldade (escuro, gelo, tremor…) mantêm-se
  const regras = { ...base, vidas: Infinity, tempoTotal: Infinity };
  run = { day, regras, vidas: Infinity, deadline: null, started: false, over: false, treino: true };
  if (base.id !== "normal") mostrarGrinch(day, () => mostrarDicaTreino(day));
  else mostrarDicaTreino(day);
}

// No treino a dica não desaparece: lê-se à vontade e continua visível durante a procura
function mostrarDicaTreino(day) {
  showModal(
    h("h2", { text: `Dia ${day} · A dica 📝` }),
    h("p", { class: "clue", text: configDoDia(day).dica }),
    h("p", { class: "rules", text: "É um treino: a dica fica sempre visível e não há limite de vidas nem de tempo." }),
    h("div", { class: "actions" },
      h("button", { class: "btn", type: "button", text: "Procurar a chave 🔎", onclick: () => { hideModal(); openBuilding(day); } })
    )
  );
}

function showDescoberto(day) {
  showModal(
    h("h2", { text: `Dia ${day} · Descobriste onde estava! 🔎` }),
    h("div", { class: "reveal-visual" }, h("img", { src: "imagens/chave.png", alt: "Chave dourada" })),
    h("p", { class: "where", text: ondeEstava(day) }),
    h("p", { class: "rules", text: "Infelizmente não posso colocar esta chave no saco. Podes tentar novamente amanhã." }),
    h("div", { class: "actions" }, h("button", { class: "btn", type: "button", text: "Fechar", onclick: hideModal }))
  );
  burst();
}

function showLostInfo(day, reason) {
  showModal(
    h("h2", { text: `Dia ${day}` }),
    h("div", { class: "reveal-visual", text: "😢" }),
    reason && h("p", { class: "where", text: reason }),
    h("p", { class: "lost-text", text: "Hoje não encontraste a chave." }),
    h("p", { text: "O saco do Pai Natal fica sem chave hoje. Volta amanhã e tenta a tua sorte!" }),
    h("div", { class: "actions" },
      podeDescobrir(day)
        ? h("button", { class: "btn", type: "button", text: "🔎 Descobre onde estava", onclick: () => { hideModal(); iniciarTreino(day); } })
        : h("p", { class: "rules", text: "🔎 «Descobre onde estava» fica disponível a partir do dia seguinte." }),
      h("button", { class: "btn ghost", type: "button", text: "Fechar", onclick: hideModal })
    )
  );
}

/* ---------- O prédio ---------- */
let currentDay = null;

function desenharCena(container) {
  container.insertAdjacentHTML(
    "afterbegin",
    `<svg class="scene-svg" viewBox="0 0 ${CENA_W} ${CENA_H}" role="img" aria-label="O prédio à noite">${predioMarkup()}</svg>`
  );
  container.insertAdjacentHTML(
    "beforeend",
    `<svg class="scene-svg frente" viewBox="0 0 ${CENA_W} ${CENA_H}" aria-hidden="true">${varandasMarkup()}</svg>`
  );
}

function realcarCasa(id, ligado) {
  for (const el of $("hotspots").querySelectorAll(`[data-casa="${id}"]`)) el.classList.toggle("hl", ligado);
}

function buildChoice() {
  const hotspots = $("hotspots");
  hotspots.replaceChildren();

  // Etiquetas com o nome de cada casa
  for (const zona of zonasDasCasas()) {
    const casa = casaPorId(zona.casa);
    hotspots.append(
      h("div", { class: `zona ${["portaria", "entrada", "videoclube"].includes(casa.id) ? "especial" : ""}`, "data-casa": casa.id, style: posicao(zona) },
        h("span", { class: "zona-nome", text: casa.nome }),
        h("span", { class: "zona-moradores", text: casa.moradores })
      )
    );
  }

  // Cada janela do prédio é clicável e leva à casa a que pertence
  for (const janela of janelasDoPredio()) {
    const casa = casaPorId(janela.casa);
    hotspots.append(
      h("button", {
        type: "button",
        class: `janela ${janela.tipo}`,
        "data-casa": casa.id,
        style: posicao(janela),
        "aria-label": `Janela de ${casa.nome}`,
        onclick: () => confirmEnter(casa),
        onmouseenter: () => realcarCasa(casa.id, true),
        onmouseleave: () => realcarCasa(casa.id, false),
        onfocus: () => realcarCasa(casa.id, true),
        onblur: () => realcarCasa(casa.id, false),
      })
    );
  }
}

let run = null; // a tentativa do dia em curso: vidas, tempo (um só para o dia todo) e se já começou

function openBuilding(day) {
  currentDay = day;
  if (!run || run.day !== day) {
    const regras = regrasDoDia(day);
    run = { day, regras, vidas: regras.vidas, deadline: null, started: false, over: false };
  }
  $("buildingClue").textContent = run.treino ? configDoDia(day).dica : "🙈 A dica já desapareceu… lembra-te dela!";
  roomScreen.hidden = true;
  buildingScreen.hidden = false;
  document.body.classList.add("screen-on");
  buildingScreen.scrollTop = 0;
  updateHud();
}

function leaveToCalendar() {
  stopTimer();
  limparEfeitos();
  room = null;
  run = null;
  buildingScreen.hidden = true;
  roomScreen.hidden = true;
  document.body.classList.remove("screen-on");
  currentDay = null;
  render();
}

$("buildingBack").addEventListener("click", () => {
  if (run?.started && !run.over && !run.treino) {
    if (confirm("Se saíres agora perdes a chave de hoje. Queres mesmo sair?")) finish(false, "Desististe.");
  } else leaveToCalendar();
});

/* ---------- Vidas e tempo (comuns ao prédio e às casas) ---------- */
function updateHud() {
  const regras = run?.regras ?? regrasDoDia(currentDay ?? 1);
  const total = regras.tempoTotal;
  const semLimite = !Number.isFinite(total);
  const comecou = Boolean(run?.started);
  const left = comecou && !semLimite ? Math.max(0, (run.deadline - Date.now()) / 1000) : total;
  const vidas = run ? run.vidas : regras.vidas;
  for (const hud of document.querySelectorAll("[data-hud]")) {
    const fill = hud.querySelector(".timer-fill");
    fill.style.width = semLimite ? "100%" : `${(left / total) * 100}%`;
    fill.classList.toggle("urgent", comecou && !semLimite && left <= 5);
    hud.querySelector(".timer-text").textContent = semLimite
      ? "∞ · sem limite de tempo"
      : comecou ? `${Math.ceil(left)} s` : `${total} s · o tempo só começa quando entrares numa casa`;
    const tag = hud.querySelector(".dif-tag");
    tag.hidden = regras.id === "normal" && !run?.treino;
    tag.textContent = run?.treino ? `🔎 Treino${regras.id === "normal" ? "" : ` · ${regras.nome}`}` : `${regras.emoji} ${regras.nome}`;
    tag.title = regras.descricao;
    hud.querySelector(".vidas").replaceChildren(
      ...(Number.isFinite(regras.vidas)
        ? Array.from({ length: regras.vidas }, (_, i) => h("span", { class: i < vidas ? "vida" : "vida perdida", text: i < vidas ? "❤️" : "🖤" }))
        : [h("span", { class: "vida", text: "❤️ ∞" })])
    );
  }
}

function perderVida(motivo) {
  if (!run || run.over) return false;
  if (run.vidas === Infinity) return true; // vidas ilimitadas: nada se perde
  run.vidas--;
  updateHud();
  for (const hud of document.querySelectorAll("[data-hud]")) {
    hud.classList.remove("tremer");
    void hud.offsetWidth;
    hud.classList.add("tremer");
  }
  if (run.vidas <= 0) {
    finish(false, `${motivo} Ficaste sem vidas 💔`);
    return false;
  }
  return true;
}

// Sair da casa para escolher outra custa uma vida; o tempo continua a contar
$("leaveRoom").addEventListener("click", () => {
  if (!run || run.over || !room) return;
  if (!perderVida("Saíste da casa.")) return;
  limparEfeitos();
  room = null;
  openBuilding(run.day);
});

function confirmEnter(casa) {
  // Depois de já termos entrado numa casa o aviso é conhecido: entra-se logo
  if (run?.started) {
    startRoom(casa);
    return;
  }
  const r = run.regras;
  const tempo = Number.isFinite(r.tempoTotal) ? `${r.tempoTotal} segundos no total` : "tempo ilimitado";
  const vidas = Number.isFinite(r.vidas) ? `${r.vidas} ${r.vidas === 1 ? "vida" : "vidas"}` : "vidas ilimitadas";
  const regra = !Number.isFinite(r.vidas)
    ? "Podes errar à vontade!"
    : `Cada esconderijo errado custa 1 vida${r.semSaida ? ", e depois de entrares não podes sair da casa!" : ", e sair da casa para ir a outra também!"}`;
  showModal(
    h("h2", { text: `Entrar em ${casa.nome}?` }),
    h("p", { text: `Tens ${tempo} e ${vidas} ❤️. ${regra}` }),
    h("div", { class: "actions" },
      h("button", { class: "btn", type: "button", text: "Entrar!", onclick: () => { hideModal(); startRoom(casa); } }),
      h("button", { class: "btn ghost", type: "button", text: "Voltar", onclick: hideModal })
    )
  );
}

/* ---------- A procura ---------- */
let room = null;
let timerId = null;

function divisaoMostrada(cfg, casa) {
  if (LOCAIS_ESPECIAIS.includes(casa.id)) return casa.id;
  const base = LOCAIS_ESPECIAIS.includes(cfg.onde.divisao) ? ["sala", "cozinha", "quarto", "casaDeBanho"][currentDay % 4] : cfg.onde.divisao;
  return divisaoDaCasa(casa.id, base);
}

function startRoom(casa) {
  limparEfeitos();
  const cfg = configDoDia(currentDay);
  const divisao = divisaoMostrada(cfg, casa);
  const vista = escolherVista(cfg.onde, casa.id, divisao, currentDay);
  room = { day: currentDay, casa, divisao, vista, cfg, over: false };

  // O tempo começa na primeira casa em que se entra e não volta a zero
  if (!run.started) {
    run.started = true;
    run.deadline = Date.now() + run.regras.tempoTotal * 1000;
    if (!run.treino) {
      state.results[currentDay] = "playing";
      save();
    }
    startTimer();
  }
  updateHud();

  $("roomTitle").textContent = LOCAIS_ESPECIAIS.includes(casa.id) ? casa.nome : `${casa.nome} · ${DIVISOES[divisao].nome}`;
  $("roomClue").textContent = run.treino ? configDoDia(currentDay).dica : "🙈 Lembras-te da dica? Procura a chave 🔑!";
  $("quip").textContent = "Procura bem… a chave dourada está escondida!";
  const svg = $("roomSvg");
  const foto = imagemDaDivisao(casa.id, divisao, vista);
  if (foto) {
    svg.setAttribute("viewBox", `0 0 ${foto.largura} ${foto.altura}`);
    const zonas = Object.entries(foto.sitios)
      .map(([id, s]) => `<g class="spot foto" data-spot="${id}"><rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="10" fill="rgba(0,0,0,0)"/></g>`)
      .join("");
    svg.innerHTML = `<image href="${foto.src}" x="0" y="0" width="${foto.largura}" height="${foto.altura}"/>${zonas}`;
  } else {
    svg.setAttribute("viewBox", "0 0 800 500");
    svg.innerHTML = DIVISOES[divisao].svg(casa.cor);
  }
  svg.onclick = run.regras.tremor ? null : onRoomClick;

  buildingScreen.hidden = true;
  roomScreen.hidden = false;
  roomScreen.scrollTop = 0;
  $("leaveRoom").hidden = Boolean(run.regras.semSaida);
  $("leaveRoom").textContent = Number.isFinite(run.regras.vidas) ? "🚪 Sair da casa (−1 ❤️)" : "🚪 Sair da casa";

  if (!foto) {
    svg.style.visibility = "";
    return colocarChaves(svg, foto, casa, divisao, vista, cfg);
  }

  // A chave só é colocada depois de a foto da divisão estar carregada e pintada; até lá a divisão fica escondida
  svg.style.visibility = "hidden";
  const esta = room;
  const imagem = svg.querySelector("image");
  let feito = false;
  const mostrar = () => {
    if (feito || room !== esta || esta.over) return;
    feito = true;
    colocarChaves(svg, foto, casa, divisao, vista, cfg);
    // Espera dois frames para a foto já estar pintada antes de mostrar tudo
    requestAnimationFrame(() => requestAnimationFrame(() => { if (room === esta) svg.style.visibility = ""; }));
  };
  imagem.addEventListener("load", mostrar, { once: true });
  imagem.addEventListener("error", mostrar, { once: true });
}

function colocarChaves(svg, foto, casa, divisao, vista, cfg) {
  // A chave só aparece na casa/divisão/vista certa, no sítio indicado (ou nas coordenadas de "objeto")
  const alvo = cfg.onde;
  let chaveReal = null;
  if (casa.id === alvo.casa && divisao === alvo.divisao && vista === alvo.vista) {
    const largura = svg.viewBox.baseVal.width;
    const base = alvo.objeto ? { ...alvo.objeto } : {};
    if (base.x === undefined || base.y === undefined) {
      const ponto = centroDoSitio(svg, foto, alvo.sitio);
      if (ponto) Object.assign(base, { x: ponto.x, y: ponto.y });
    }
    if (base.x !== undefined) {
      base.tamanho ??= Math.round(largura * TAMANHO_CHAVE);
      svg.insertAdjacentHTML("beforeend", objetoSvg(base));
      chaveReal = base;
    }
  }
  if (run.regras.chavesFalsas) {
    adicionarChavesFalsas(svg, foto, chaveReal, run.regras.chavesFalsas, `${currentDay}|${casa.id}|${divisao}|${vista}`);
  }
  ativarEfeitos(svg);
}

/* Chaves prateadas falsas em sítios de qualquer divisão (sempre as mesmas para cada dia/divisão) */
function adicionarChavesFalsas(svg, foto, real, quantidade, semente) {
  const largura = svg.viewBox.baseVal.width;
  const altura = svg.viewBox.baseVal.height;
  const tamanho = real?.tamanho ?? Math.round(largura * TAMANHO_CHAVE);
  let s = 0;
  for (const c of semente) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  const aleatorio = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const caixas = foto
    ? Object.values(foto.sitios)
    : [...svg.querySelectorAll(".spot:not(.objeto)")].map((el) => {
        const b = el.getBBox();
        return { x: b.x, y: b.y, w: b.width, h: b.height };
      });
  if (!caixas.length) return;
  const ocupadas = real ? [real] : [];
  const margem = tamanho / 2;
  for (let i = 0; i < quantidade; i++) {
    for (let tentativa = 0; tentativa < 40; tentativa++) {
      const c = caixas[Math.floor(aleatorio() * caixas.length)];
      const x = Math.min(largura - margem, Math.max(margem, c.x + c.w * (0.25 + aleatorio() * 0.5)));
      const y = Math.min(altura - margem, Math.max(margem, c.y + c.h * (0.25 + aleatorio() * 0.5)));
      const rotacao = Math.round(-40 + aleatorio() * 60);
      if (ocupadas.some((o) => Math.hypot(o.x - x, o.y - y) < tamanho * 1.6)) continue;
      ocupadas.push({ x, y });
      svg.insertAdjacentHTML("beforeend", objetoSvg({ x, y, tamanho, rotacao, falsa: i }));
      break;
    }
  }
}

/* ---------- Efeitos das dificuldades (só durante a procura numa divisão) ---------- */
let efeitos = null;

function limparEfeitos() {
  if (efeitos) {
    efeitos.abort.abort();
    efeitos.timers.forEach(clearInterval);
    efeitos = null;
  }
  $("roomSvg").classList.remove("mira");
  $("roomSvg").parentElement.classList.remove("tremor", "bebado");
  $("roomFog").hidden = true;
}

function ativarEfeitos(svg) {
  const r = run.regras;
  const wrap = svg.parentElement;
  efeitos = { abort: new AbortController(), timers: [] };
  const { signal } = efeitos.abort;
  const avisos = [];

  if (r.escuro) {
    svg.classList.add("mira");
    ativarEscuro(svg, signal);
    avisos.push("🔦 Corte de luz! Passa o rato (ou o dedo) pela divisão para veres alguma coisa…");
  }
  if (r.frio) {
    ativarFrio(svg, signal);
    avisos.push("🧊 Está um frio de rachar! Passa o rato (ou o dedo) para limpar o embaciado.");
  }
  if (r.tremor) {
    wrap.classList.add("tremor");
    // Com a imagem a mexer, o "clique" pode falhar o alvo: conta o toque inicial
    svg.addEventListener("pointerdown", onRoomClick, { signal });
    avisos.push("🌋 A terra treme!");
  }
  if (r.bebado) {
    wrap.classList.add("bebado");
    avisos.push("🍷 A vista está turva…");
  }
  if (r.chavesFalsas) avisos.push("🎭 Só a chave dourada é verdadeira: as prateadas custam uma vida!");
  if (r.semSaida) avisos.push("🚫 Não há volta atrás: não podes sair desta casa.");
  if (avisos.length) $("quip").textContent = avisos.join(" ");
}

function pontoNoSvg(svg, e) {
  const p = svg.createSVGPoint();
  p.x = e.clientX;
  p.y = e.clientY;
  return p.matrixTransform(svg.getScreenCTM().inverse());
}

/* Corte de luz: uma máscara escura por cima de tudo, com um buraco que segue o rato/dedo */
function ativarEscuro(svg, signal) {
  const { width: largura, height: altura } = svg.viewBox.baseVal;
  const raio = Math.round(largura * 0.13);
  svg.insertAdjacentHTML(
    "beforeend",
    `<defs>
       <radialGradient id="luzGrad"><stop offset="0" stop-color="#000"/><stop offset="0.55" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>
       <mask id="luzMask"><rect width="${largura}" height="${altura}" fill="#fff"/><circle id="luzCirculo" cx="-999" cy="-999" r="${raio}" fill="url(#luzGrad)"/></mask>
     </defs>
     <rect class="escuridao" width="${largura}" height="${altura}" fill="#000" fill-opacity="0.97" mask="url(#luzMask)" pointer-events="none"/>`
  );
  const circulo = svg.querySelector("#luzCirculo");
  const mover = (e) => {
    const q = pontoNoSvg(svg, e);
    circulo.setAttribute("cx", q.x);
    circulo.setAttribute("cy", q.y);
  };
  svg.addEventListener("pointermove", mover, { signal });
  svg.addEventListener("pointerdown", mover, { signal });
  svg.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") circulo.setAttribute("cx", -999); }, { signal });
}

/* Frio polar: uma camada de gelo que engrossa com o tempo e que o rato/dedo vai limpando */
function ativarFrio(svg, signal) {
  const gelo = $("roomFog");
  gelo.width = svg.clientWidth;
  gelo.height = svg.clientHeight;
  gelo.hidden = false;
  svg.classList.add("mira"); // desativa o scroll com o dedo e mostra a mira
  const ctx = gelo.getContext("2d");
  // O frio já está lá quando se abre a porta: começa embaciado e o rato/dedo limpa
  ctx.fillStyle = "rgba(220, 235, 248, 0.75)";
  ctx.fillRect(0, 0, gelo.width, gelo.height);
  const raio = gelo.width * 0.09;
  let anterior = null;
  const limpar = (e) => {
    const caixa = gelo.getBoundingClientRect();
    const x = ((e.clientX - caixa.left) * gelo.width) / caixa.width;
    const y = ((e.clientY - caixa.top) * gelo.height) / caixa.height;
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineWidth = raio * 2;
    ctx.strokeStyle = "#000";
    ctx.shadowColor = "#000";
    ctx.shadowBlur = raio * 0.6;
    ctx.beginPath();
    ctx.moveTo(anterior?.x ?? x, anterior?.y ?? y);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.restore();
    anterior = { x, y };
  };
  svg.addEventListener("pointermove", limpar, { signal });
  svg.addEventListener("pointerdown", (e) => { anterior = null; limpar(e); }, { signal });
  svg.addEventListener("pointerleave", () => { anterior = null; }, { signal });
  efeitos.timers.push(setInterval(() => {
    ctx.fillStyle = "rgba(220, 235, 248, 0.03)";
    ctx.fillRect(0, 0, gelo.width, gelo.height);
  }, 150));
}

// Centro de um esconderijo: o retângulo da fotografia ou a caixa do desenho
function centroDoSitio(svg, foto, sitio) {
  if (foto) {
    const s = foto.sitios[sitio];
    return s ? { x: s.x + s.w / 2, y: s.y + s.h / 2 } : null;
  }
  const el = svg.querySelector(`.spot[data-spot="${sitio}"]`);
  if (!el) return null;
  const b = el.getBBox();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
}

function startTimer() {
  stopTimer();
  const update = () => {
    if (!run || run.over || !run.started) return;
    updateHud();
    if (run.deadline - Date.now() <= 0) finish(false, "O tempo acabou! ⏰");
  };
  update();
  timerId = setInterval(update, 100);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function onRoomClick(event) {
  const target = event.target.closest(".spot");
  if (!target || !room || !run || run.over) return;
  const id = target.dataset.spot;
  const { onde } = room.cfg;
  const found = room.casa.id === onde.casa && room.divisao === onde.divisao && room.vista === onde.vista && id === "__objeto";

  if (found) {
    finish(true);
    return;
  }
  if (target.classList.contains("searched")) return; // já foi revistado: não custa outra vida
  target.classList.add("searched");
  if (id.startsWith("__falsa")) {
    if (perderVida("Era uma chave falsa.")) $("quip").textContent = `🎭 Essa chave era falsa! ${textoDaVida()}`;
    return;
  }
  const lugar = sitiosDe(room.casa.id, room.divisao, room.vista)[id];
  const quip = QUIPS[Math.floor(Math.random() * QUIPS.length)];
  if (perderVida("Aí não estava.")) {
    $("quip").textContent = `Procuraste ${lugar}… ${quip} ${textoDaVida()}`;
  }
}

function textoDaVida() {
  return run.vidas === Infinity ? "😎 Sem problema, tens vidas ilimitadas." : `💔 −1 vida (restam ${run.vidas})`;
}

$("giveUp").addEventListener("click", () => {
  if (run?.treino && !run.over) {
    leaveToCalendar();
    return;
  }
  if (run && !run.over && confirm("Queres mesmo desistir? Perdes a chave de hoje.")) finish(false, "Desististe.");
});

function finish(won, reason) {
  if (!run || run.over) return;
  run.over = true;
  if (room) room.over = true;
  stopTimer();
  limparEfeitos();
  const day = run.day;
  if (run.treino) { // o treino não altera resultados nem chaves
    onModalClose = leaveToCalendar;
    if (won) showDescoberto(day);
    else leaveToCalendar();
    return;
  }
  state.results[day] = won ? "won" : "lost";
  if (won) sacoSalta = true;
  save();
  onModalClose = leaveToCalendar;
  if (won) showWon(day, true);
  else showLostInfo(day, reason);
}

/* ---------- Instruções ---------- */
$("instrBtn").addEventListener("click", () => {
  showModal(
    h("div", { class: "instrucoes" },
      h("h2", { text: INSTRUCOES.titulo }),
      ...INSTRUCOES.paragrafos.map((texto) => h("p", { text: texto })),
      h("div", { class: "actions" }, h("button", { class: "btn", type: "button", text: "Percebi 👍", onclick: hideModal }))
    )
  );
});

/* ---------- Rodapé ---------- */
// Proteção simples (o código está no cliente, por isso não é segurança a sério)
const TEST_PASSWORD = "joaomiguel";

function syncTestFooter() {
  $("testMode").checked = state.test;
  $("resetBtn").hidden = !state.test;
}

syncTestFooter();
$("testMode").addEventListener("change", () => {
  if ($("testMode").checked) {
    const tentativa = prompt("Password do modo de teste:");
    if (tentativa !== TEST_PASSWORD) {
      if (tentativa !== null) alert("Password errada.");
      $("testMode").checked = false;
      return;
    }
  }
  state.test = $("testMode").checked;
  save();
  syncTestFooter();
  render();
});

$("resetBtn").addEventListener("click", () => {
  if (!confirm("Queres mesmo repor o calendário? Perdes todas as chaves e os dias voltam a ficar por jogar.")) return;
  state = { results: {}, dicas: {}, test: state.test };
  save();
  render();
});

/* ---------- Contagem decrescente ---------- */
let renderedDay = today();

function nextUnlock() {
  const current = today();
  if (current >= TOTAL) return null;
  const now = lisbonNow();
  const nowWall = Date.UTC(now.year, now.month, now.day, now.hour, now.minute, now.second);
  const targetWall = Date.UTC(now.year, 11, current + 1);
  return { day: current + 1, seconds: Math.max(0, Math.floor((targetWall - nowWall) / 1000)) };
}

function updateCountdown() {
  if (today() !== renderedDay) {
    renderedDay = today();
    if (!room) render();
  }
  const next = nextUnlock();
  const el = $("countdown");
  if (!next) {
    el.textContent = "";
    return;
  }
  const total = next.seconds;
  const d = Math.floor(total / 86400);
  const pad = (n) => String(n).padStart(2, "0");
  const time = `${pad(Math.floor((total % 86400) / 3600))}h ${pad(Math.floor((total % 3600) / 60))}min ${pad(total % 60)}s`;
  el.replaceChildren(
    document.createTextNode(`⏳ Próximo presente (dia ${next.day}) em `),
    h("strong", { text: `${d > 0 ? `${d}d ` : ""}${time}` })
  );
}

/* ---------- Neve e confettis ---------- */
const canvas = $("fx");
const ctx = canvas.getContext("2d");
let flakes = [];
let bursts = [];

function newFlake(randomY) {
  return {
    x: Math.random() * canvas.width,
    y: randomY ? Math.random() * canvas.height : -10,
    r: Math.random() * 3 + 1,
    speed: Math.random() + 0.5,
    drift: Math.random() * 2 * Math.PI,
  };
}

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  flakes = Array.from({ length: Math.min(100, Math.floor(canvas.width / 12)) }, () => newFlake(true));
}

function burst() {
  const colors = ["#f4c542", "#c0392b", "#2ecc71", "#fff8e7", "#4a9fd0"];
  for (let i = 0; i < 120; i++) {
    const angle = Math.random() * 2 * Math.PI;
    const speed = Math.random() * 7 + 2;
    bursts.push({
      x: canvas.width / 2, y: canvas.height / 2,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 2,
      life: 60 + Math.random() * 40, color: colors[i % colors.length],
    });
  }
}

function frame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  for (const f of flakes) {
    f.y += f.speed;
    f.drift += 0.02;
    f.x += Math.sin(f.drift) * 0.5;
    if (f.y > canvas.height + 10) Object.assign(f, newFlake(false));
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, 2 * Math.PI);
    ctx.fill();
  }
  bursts = bursts.filter((p) => p.life > 0);
  for (const p of bursts) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.15;
    p.life--;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 6, 6);
  }
  requestAnimationFrame(frame);
}

window.addEventListener("resize", resize);
// Imagem própria (e não SVG inline) para os ids dos gradientes não colidirem com os da cena do jogo
$("predioHero").src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CENA_W} ${CENA_H}">${predioMarkup()}${varandasMarkup()}</svg>`
);
desenharCena($("choiceScene"));
buildChoice();
resize();
render();
updateCountdown();
setInterval(updateCountdown, 1000);
frame();
if (typeof IMAGENS_DIVISOES !== "undefined") Object.values(IMAGENS_DIVISOES).forEach((f) => carregarFoto(f.src));
