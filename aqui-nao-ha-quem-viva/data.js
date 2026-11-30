/*
  AS DICAS E AS PRENDAS — edita este ficheiro.

  1) APARTAMENTOS: os 6 andares/casas do prédio. Muda o nome e os moradores. Também podes mudar
     os textos da PORTARIA (rés-do-chão, à esquerda) e do VIDEOCLUBE (rés-do-chão, à direita).
     "id" é só um código interno (não mudes depois de usares nos dias).

  2) DIAS: para cada dia (1 a 24) podes definir:
       dica     Texto mostrado durante TEMPO_DICA segundos quando se abre o presente do dia; depois desaparece.
       onde     Onde está escondida a CHAVE dourada (é sempre uma chave que se procura):
                  casa     id de um apartamento (ver APARTAMENTOS), "portaria", "entrada", "videoclube" ou "sotao"
                  divisao  "cozinha" | "sala" | "quarto" | "casaDeBanho" | "portaria" | "entrada" | "videoclube" | "sotao"
                  vista    (opcional) quando a divisão tem várias fotos (ver imagens.js), qual delas
                           leva a chave, por exemplo vista: "2". Se faltar, usa a foto principal.
                  sitio    o sítio onde a chave aparece: fica no centro desse esconderijo (ver lista abaixo,
                           ou o ficheiro imagens.js quando essa divisão tem uma fotografia)
                  objeto   (opcional) para pôr a chave exatamente onde quiseres, em vez do centro do sítio:
                             x, y        → centro da chave, em pixéis da imagem (ver largura/altura em imagens.js;
                                           nos desenhos das divisões a área é 800 x 500)
                             tamanho     → tamanho da chave em pixéis da imagem (por omissão TAMANHO_CHAVE, 2,5% da largura)
                             rotacao     → inclinação em graus (por omissão -18)
                             nome        → onde estava, para a mensagem final ("no sofá…")
       dificuldade  (opcional) uma destas: normal | umaTentativa | atrasada | corteDeLuz | frioPolar |
                    tremorDeTerra | variasChaves | vizinhoBebado | semVoltarAtras | godMode | blackFriday |
                    feriado (ver DIFICULDADES abaixo)
       grinch       (opcional) o que o Grinch diz nos dias com dificuldade, antes da dica: serve para explicar o dia.
                    Se faltar, usa-se a mensagem por omissão da dificuldade. Nos dias "normal" o Grinch não aparece.
       prenda   O que o dia revela depois de encontrar a chave. Não aparece logo: primeiro o jogo diz "Podes abrir a
                tua prenda" e pergunta "Já abriste a prenda?". Se a resposta for sim, pede o código de 4 dígitos e
                só então mostra a descrição e a explicação.
                  titulo, emoji, descricao (opcional), explicacao (opcional),
                  codigo   código de 4 dígitos, escrito entre aspas (ex.: "1234"). Se faltar, a prenda abre sem código.

     Se um dia não estiver aqui, usa-se uma dica e um esconderijo de exemplo.

  Sítios possíveis em cada divisão:
    cozinha      frigorifico, armario, gaveta, fogao, panela, caixote, mesa, microondas
    sala         sofa, estante, tv, planta, tapete, quadro, mesaCentro, cortina
    quarto       cama, mesinha, roupeiro, comoda, espelho, sapatos, mala, candeeiro
    casaDeBanho  banheira, sanita, lavatorio, armarioEspelho, cesto, toalhas, maquina, tapete
    portaria     balcao, caixas, planta, avisos, elevador, capacho, extintor, bicicleta
    videoclube   balcao, novidades, terror, comedia, cartaz, devolucoes, pipocas, tv
    sotao        bau, caixas, cavalinho, manequim, relogio, tapete, espelho, candeeiro
    entrada      escadas, capacho, guardaChuvas, quadroEletrico, cabide, planta, candeeiro, relogio

  As divisões que têm fotografia (ver imagens.js) usam os sítios definidos lá, por exemplo
  2E / sala: tapecaria, quadroAlcova, estante, frigorifico, quadros, candeeiroVermelho, flores, comoda,
  candeeiro, mesaFundo, mesinha, sofa, poltrona, tapete, mesaCentro, revistas, uvas, tv.
  3D / sala: estanteAlta, estanteCds, armarioEstante, candeeiroLaranja, cesto, armarioCozinha, fogao,
  quadroVerde, malaVermelha, cortinaContas, mesaVidro, quadrosColoridos, quadroGrande, moldura,
  prateleirasDireita, candeeiroDePe, persiana, flores, comodaAzul, sofaVerde, sofaRosa, manta, tapete,
  almofadasListradas, mesaCentro, tabuleiroVerde, tabuleiroAzul, estatueta, tv.
  entrada / entrada: intercomunicador, portaVerde, corrimao, candeeiro, escadas, escadasAltas,
  portaoElevador, botaoElevador, grade, pizza, mala, vassoura, ralo, tapete, colunaDireita.
  entrada / entrada, vista "2": portaVerdeEsq, paredeEsq, escadas, sacoAzulChao, escadasAltas, gradeTopo,
  elevador, gradeDireita, sacoAzulMao, sacoPreto, sacoDourado, sacoLaranja, sacoRosa, chaves, aviso,
  portaDireita, planta, capacho, portaVerdeDir.
  3D / quarto: cabeceira, cabeceiraEsq, edredao, lencolListrado, lencolBaixo, colchaLaranja,
  almofadaListrada, echarpeEsq, echarpeDir, quadro, candeeiro, despertadores, mesaCabeceira, livros.
  3E / cozinha: divisoriaAmarela, mesaVidro, ilha, quadroFlores, quadroBorboletas, caixa, mesaLateral,
  prateleiraCima, prateleiraCanecas, armarioBranco, cafeteira, fruteira, individuais, utensilios, panos,
  cesto, tapeteXadrez, cadeiraFundo, cadeiraEsq, cadeiraFrente, roupa, chapeus, comando.
  3E / cozinha, vista "2": quadroAmarelo, prateleirasVerdes, armarioBranco, tigela, frutaTopo, facas,
  chaleira, bancada, chao, quadroListrado, quadrosCima, quadroDireita, candeeiro, estante, frascoVidro,
  globo, poltronaVime, saco, mesaBandejas, sofa, almofadasListradas, cadeira, brinquedoRosa.
  2E / sala, vista "2": tapecaria, quadroGrande, abajur, jarra, cortinaEsq, cortinaDir, voile, quadrinhos,
  coluna, quadroAzul, quadroGrandeDir, prateleira, velas, fruta, sofa, almofadaEscura, mesaBranca,
  cadeiraEsq, cadeiraMeio, cadeiraFrente, cadeiraMetal, sapatilhas, sandalias, tapete.
  portaria / portaria: cortinaEsq, quadroMontanha, quadroJanelaRedonda, candeeiroAmarelo, figura,
  prateleira, cama, mantaCinza, comoda, radio, velasComoda, mesaDobravel, mesaRedonda, velaRosa, caneca,
  frascoBolachas, cadeira, interruptor, portaCorrediça, cozinha, lavaLoica, armarioCozinha.
  portaria / portaria, vista "2": tapete, quadroPequeno, candeeiroAmarelo, figura, prateleira, canecas,
  lapiseira, perfume, tomada, radio, telefone, comoda, velasChao, mesaDobravel, portaCorrediça, cozinha,
  maquinaLavar, cestoRoxo, chave, impermeavel, cortina, cadeira, mesaRedonda, velaLaranja.
  1E / sala: quadroFlores, tapecaria, quadroPequeno, quadroDireita, porcelana, aparador,
  tacaVermelha, cadeiraEsq, cadeirasFundo, radiador, oculos, copoEsq, garrafa, copos, copoDir, cartas,
  pratos, mesa, sofa, almofadaPavao, almofadaFlores, almofadaEsq.
  (1E / sala é a foto das três senhoras à mesa; ver imagens.js para os nomes dos sítios.)
  3E / sala: estante, fundo, grupoFundo, mesaBaixa, colete, mulherDanca, bolsa, vestidoPreto, roupao,
  tenis, sapatosSalto, soalho.
  1D / sala, vista "2" (flores): cozinha, telemovel, homem, estanteEsq, floresEsq, ramosSofa, sofa, mulher,
  almofadaAzul, estanteDireita, candeeiro, floresFundo, lirios, mesaCentro, tapete.
  1E / sala, vista "2" (concerto): mulherRosa, malaRosa, cadeirasEsq, homem, mulherTrancas, malaDourada,
  cadeiraMadeira, cadeiraDireita, padre, estantePartitura, palco, guitarra, rapaz, poltrona, armarioFundo,
  mulherFundo, quadros, quadroDireita, tapete.
  2D / sala: armarioCozinha, quadros, mesaFundo, cortina, mesaVime, telefone, sofa, almofadaClara, mulher,
  homem, poltrona, mesaCentro, papeis, taca, tapete.
  videoclube, vista "2": planta, letreiro, expositor, cartaz, estanteLaranja, homemCinzento, telemovel,
  homemBranco, chaves, homemAtras, rapaz, portaAzul, paredeDireita, paredeEsq, soleira.
  sotao (principal): tecto, parede, cabeceira, almofada, colcha, homem, mantaXadrez, roupaCama, papel.
  sotao, vista "2": tecto, comoda, rapaz, comando, cadeiraVime, casaco, sapatos, candeeiro, cigarro, homem,
  almofadaLaranja, mesa, papeis, lapis, canecaPreta, copo.
  videoclube / videoclube: balcao, balcaoFrente, letreiro, prateleiraAlta, prateleiraEsq, cranio,
  cartazLupin, cartazCima, tridente, moldura, fantasma, cartazViolent, chapeuBruxo, expositorDir,
  mascaraFrank, gatoPreto, mascaraVerde, boneco, abobora, minhocas, doces.
  1D / sala: prateleiraEsq, frigorifico, cozinha, quadroColorido, mesaCadeiras, portaCartaz,
  estanteDireita, secretaria, candeeiroArco, quadroDireita, cortina, tapetePersa, tapeteBrincar, sofa,
  almofadas, urso, brinquedoSofa, sofaPequeno, candeeiro, taca, mesaEsquerda, mesaCentro, revistas,
  revistasDireita, brinquedosMesa, bandejaVidro, comando, tv.

  Regra do jogo: depois de ler a dica, quem joga escolhe uma janela do prédio (cada janela pertence a
  uma casa; o rés-do-chão tem a portaria, a entrada (porta verde) e o videoclube, e as 4 janelas do
  telhado são o sótão). Se a casa escolhida tem fotografia (imagens.js), é essa fotografia que se
  mostra; senão mostra-se a divisão de "divisao" desenhada. Se a casa escolhida for a de "onde.casa",
  a prenda está no "sitio" indicado. Caso contrário, não está lá e perde-se o dia.
  Quando uma casa tem fotografia, a prenda desse dia fica sempre numa divisão que tenha fotografia.
*/

const TEMPO_PROCURA = 20; // segundos para encontrar a chave (no total, para todas as casas visitadas)
const VIDAS = 3; // vidas por dia: perde-se uma por esconderijo errado e outra por cada saída de uma casa
const TAMANHO_CHAVE = 0.025; // tamanho por omissão da chave, em fração da largura da imagem (0.025 = 2,5%)
const TEMPO_DICA = 5; // segundos em que a dica fica visível
const TEMPO_MEMORIZAR = 5; // segundos depois de a dica desaparecer, até o jogo avançar sozinho ("Percebi" automático)

/*
  DIFICULDADES — cada dia usa uma (campo "dificuldade" em DIAS; se faltar, é "normal").
  Podes mudar os textos e os números, ou criar novas combinações. Cada uma pode ter:
    vidas         número de vidas (por omissão VIDAS)
    tempo         segundos a somar (ou subtrair, se negativo) ao TEMPO_PROCURA
    escuro        true → a divisão fica às escuras e só se vê à volta do rato/dedo
    frio          true → a divisão vai ficando embaciada com o tempo; o rato/dedo limpa
    tremor        true → a imagem treme sempre (é difícil acertar)
    bebado        true → a imagem desfoca e foca de vez em quando
    chavesFalsas  número de chaves prateadas falsas (em todas as divisões); clicar numa custa 1 vida
    semSaida      true → depois de entrares numa casa já não podes sair dela
    vidasIlimitadas  true → nunca perdes vidas (God Mode)
    tempoIlimitado   true → sem limite de tempo (Feriado)
    chaves        quantas chaves entram no saco ao encontrar a chave do dia (por omissão 1; Black Friday = 2)
    grinch        mensagem do Grinch por omissão para esta dificuldade (pode ser trocada em cada dia)
*/
const DIFICULDADES = {
  normal: { nome: "Normal", emoji: "🙂", descricao: "Sem surpresas." },
  umaTentativa: {
    nome: "Uma só tentativa", emoji: "☝️", vidas: 1,
    descricao: "Só tens 1 vida: um erro, ou sair da casa, e perdes o dia.",
    grinch: "Ah, ah, ah! Hoje não há segundas oportunidades: tens UMA só vida. Um erro e a chave é minha!",
  },
  atrasada: {
    nome: "Atrasada", emoji: "⏰", tempo: -10,
    descricao: "Vais atrasado: tens menos 10 segundos.",
    grinch: "Mexi nos relógios do prédio… Hoje tens menos 10 segundos! Corre, que o Natal não espera por ninguém.",
  },
  corteDeLuz: {
    nome: "Corte de luz", emoji: "🔦",
    escuro: true,
    descricao: "Houve um corte de luz! Está tudo às escuras: procura com o rato (ou com o dedo).",
    grinch: "Fui eu que cortei a luz! Agora está tudo às escuras. Vais ter de procurar às apalpadelas, só com o rato (ou o dedo).",
  },
  frioPolar: {
    nome: "Frio polar", emoji: "🧊", frio: true,
    descricao: "A divisão está embaciada (e volta a embaciar): passa o rato (ou o dedo) para limpar.",
    grinch: "Abri todas as janelas e deixei entrar o frio! Assim que entrares, os vidros estão embaciados, e voltam a embaciar sem parar: limpa-os com o rato (ou o dedo) se quiseres ver alguma coisa.",
  },
  tremorDeTerra: {
    nome: "Tremor de terra", emoji: "🌋", tremor: true,
    descricao: "A terra treme! Tenta acertar nos sítios com tudo aos saltos.",
    grinch: "Dei um pontapé nos alicerces e o prédio não pára de tremer! Boa sorte a acertar em alguma coisa.",
  },
  variasChaves: {
    nome: "Chaves falsas", emoji: "🎭", chavesFalsas: 3,
    descricao: "Só a chave dourada é verdadeira. As prateadas são falsas e custam 1 vida!",
    grinch: "Espalhei chaves falsas por todo o lado! Só a dourada é a verdadeira: cada prateada em que tocares custa-te uma vida.",
  },
  vizinhoBebado: {
    nome: "Vizinho bêbedo", emoji: "🍷", bebado: true,
    descricao: "A vista vai ficando turva…",
    grinch: "Encheste-te de margaritas não foi? Agora vês tudo turvo… vai e volta, vai e volta!",
  },
  semVoltarAtras: {
    nome: "Sem voltar atrás", emoji: "🚫", semSaida: true,
    descricao: "Depois de entrares numa casa já não podes sair.",
    grinch: "Tranquei as portas por dentro! Quando entrares numa casa, já não sais de lá. Escolhe bem!",
  },
  godMode: {
    nome: "God Mode", emoji: "😇", vidasIlimitadas: true,
    descricao: "Vidas ilimitadas: podes errar à vontade.",
    grinch: "Hoje estou de bom humor… Tens vidas ilimitadas, podes errar à vontade! Mas o tempo continua a contar, hã!",
  },
  blackFriday: {
    nome: "Black Friday", emoji: "🛍️", chaves: 2,
    descricao: "Leva 2 chaves pelo preço de 1!",
    grinch: "É Black Friday! Encontra UMA chave e levas DUAS para o saco do Pai Natal. Aproveita, que eu não costumo ser tão generoso…",
  },
  feriado: {
    nome: "Feriado", emoji: "🏖️", vidasIlimitadas: true, tempoIlimitado: true,
    descricao: "Hoje é feriado: vidas e tempo ilimitados.",
    grinch: "Hoje é feriado e até eu descanso! Sem pressas e sem limite de vidas: procura com calma.",
  },
};

const PORTARIA = { id: "portaria", nome: "Portaria", moradores: "A porteira e as caixas do correio", cor: "#e4d3b4" };
const VIDEOCLUBE = { id: "videoclube", nome: "Videoclube", moradores: "Filmes, pipocas e devoluções", cor: "#3d3560" };
const SOTAO = { id: "sotao", nome: "Sótão", moradores: "Caixotes, teias de aranha e recordações", cor: "#7a5a3c" };
const ENTRADA = { id: "entrada", nome: "Entrada", moradores: "A porta verde, as escadas e o capacho", cor: "#d9d4c0" };

const APARTAMENTOS = [
  { id: "3E", nome: "3.º Esq.", moradores: "(a preencher)", cor: "#f2d4c2" },
  { id: "3D", nome: "3.º Dto.", moradores: "(a preencher)", cor: "#d6e4c4" },
  { id: "2E", nome: "2.º Esq.", moradores: "(a preencher)", cor: "#f4e2a8" },
  { id: "2D", nome: "2.º Dto.", moradores: "(a preencher)", cor: "#c9dcef" },
  { id: "1E", nome: "1.º Esq.", moradores: "(a preencher)", cor: "#e8cce0" },
  { id: "1D", nome: "1.º Dto.", moradores: "(a preencher)", cor: "#f0d9b5" },
];

const DIAS = {
  // TUDO AQUI SÃO EXEMPLOS (dummy): substitui as dicas, os sítios e as prendas pelos teus.
  // Para pores a chave num sítio exato de uma foto usa "objeto: { x, y, tamanho }" dentro de "onde".
  1: {
    dica: "Está aberta a época natalícia 🎄em campo de Ourique", // Entrada
    dificuldade: "feriado",
    onde: { casa: "entrada", divisao: "entrada", sitio: "intercomunicador" },
    prenda: { titulo: "Bola de Natal", codigo: "1001", emoji: "🎄", descricao: "Aqui diz-se o que é a prenda.", explicacao: "Aqui explica-se o porquê desta prenda (opcional)." },
  },
  2: {
    dica: "Vá-se embora sr. Costa, demita-se", // Reunião de condóminos
    dificuldade: "normal",
    onde: { casa: "2E", divisao: "sala", vista: "2", sitio: "sofa" },
    prenda: { titulo: "Prenda do dia 2", codigo: "1002", emoji: "📖", descricao: "(a preencher)" },
  },
  3: {
    dica: "O porteiro tem sempre as chaves guardadas", // Portaria
    dificuldade: "corteDeLuz",
    onde: { casa: "portaria", divisao: "portaria", sitio: "radio" },
    prenda: { titulo: "Prenda do dia 3", codigo: "1003", emoji: "💌", descricao: "(a preencher)" },
  },
  4: {
    dica: "O porteiro tem sempre as chaves guardadas... mas desta vez não o vi na portaria", // Quarto da Luisa
    dificuldade: "umaTentativa",
    onde: { casa: "3D", divisao: "quarto", sitio: "mesaCabeceira" },
    prenda: { titulo: "Prenda do dia 4", codigo: "1004", emoji: "🎬", descricao: "(a preencher)" },
  },
  5: {
    dica: "Há coisas que só se encontram lá em cima, entre as recordações… 🕸️", // Sotão
    onde: { casa: "sotao", divisao: "sotao", sitio: "colcha" },
    prenda: { titulo: "Prenda do dia 5", codigo: "1005", emoji: "🛏️", descricao: "(a preencher)" },
  },
  6: {
    dica: "Está a haver um sorteio no prédio para saber se o bebé se chama Ezequiel ou António", // Gustavo
    dificuldade: "frioPolar",
    onde: { casa: "1D", divisao: "sala", vista: "2", sitio: "floresEsq" },
    prenda: { titulo: "Prenda do dia 6", codigo: "1006", emoji: "☕", descricao: "(a preencher)" },
  },
  7: {
    dica: "O que é que estas 3 estão a fazer desta vez?.", // Sala da Conceição
    onde: { casa: "1E", divisao: "sala", vista: "1", sitio: "quadroFlores" },
    prenda: { titulo: "Prenda do dia 7", codigo: "1007", emoji: "⏰", descricao: "(a preencher)" },
  },
  8: {
    dica: "A chave deveria ir lá para cima, mas o elevador estava avariado.", // Entrada
    dificuldade: "feriado",
    onde: { casa: "entrada", divisao: "entrada", vista: "1", sitio: "candeeiro" },
    prenda: { titulo: "Prenda do dia 8", codigo: "1008", emoji: "🎶", descricao: "(a preencher)" },
  },
  9: {
    dica: "Quarta-feira à noite, chuva a bater na janela e nós com um pacote de pipocas 🍿.", // Videoclube
    dificuldade: "tremorDeTerra",
    onde: { casa: "videoclube", divisao: "videoclube", sitio: "cranio" },
    prenda: { titulo: "Prenda do dia 9", codigo: "1009", emoji: "📞", descricao: "(a preencher)" },
  },
  10: {
    dica: "O que faz o administrador e a vice administradora quando o André não está?", // 2D
    dificuldade: "blackFriday",
    onde: { casa: "2D", divisao: "sala", vista: "1", sitio: "sacoDourado" },
    prenda: { titulo: "Prenda do dia 10", codigo: "1010", emoji: "🛍️", descricao: "(a preencher)" },
  },
  11: {
    dica: "Neste estado é difícil de subir as chaves.", // Entrada
    dificuldade: "vizinhoBebado",
    onde: { casa: "entrada", divisao: "entrada", vista: "2", sitio: "aviso" },
    prenda: { titulo: "Prenda do dia 11", codigo: "1011", emoji: "🍾", descricao: "(a preencher)" },
  },
  12: {
    dica: "João Costa, administrador do condomínio.", // 2E
    dificuldade: "semVoltarAtras",
    onde: { casa: "2E", divisao: "sala", sitio: "uvas" },
    prenda: { titulo: "Prenda do dia 12", codigo: "1012", emoji: "📺", descricao: "(a preencher)" },
  },
  13: {
    dica: "Há um casamento no prédio... Casamento por conveniência.", // 1E
    dificuldade: "godMode",
    onde: { casa: "1E", divisao: "sala", vista: "2", sitio: "cadeiraMadeira" },
    prenda: { titulo: "Prenda do dia 13", codigo: "1013", emoji: "👜", descricao: "(a preencher)" },
  },
  14: {
    dica: "A chave está no sítio das chaves", // Portaria
    onde: { casa: "portaria", divisao: "portaria", vista: "2", sitio: "tomada" },
    prenda: { titulo: "Prenda do dia 14", codigo: "1014", emoji: "🕯️", descricao: "(a preencher)" },
  },
  15: {
    dica: "Há quem diga que está assombrado... a chave foi lá ver", // Sotao
    dificuldade: "atrasada",
    onde: { casa: "sotao", divisao: "sotao", vista: "2", sitio: "almofadaLaranja" },
    prenda: { titulo: "Prenda do dia 15", codigo: "1015", emoji: "🧸", descricao: "(a preencher)" },
  },
  16: {
    dica: ".", // 3E
    onde: { casa: "portaria", divisao: "portaria", vista: "2", sitio: "telefone" },
    prenda: { titulo: "Prenda do dia 16", codigo: "1016", emoji: "☎️", descricao: "(a preencher)" },
  },
  17: {
    dica: "Os cartazes do videoclube escondem mais do que filmes 🎞️.", // 1D
    dificuldade: "frioPolar",
    onde: { casa: "videoclube", divisao: "videoclube", vista: "2", sitio: "cartaz" },
    prenda: { titulo: "Prenda do dia 17", codigo: "1017", emoji: "🎞️", descricao: "(a preencher)" },
  },
  18: {
    dica: "Está a ferver! Quem se esqueceu da chaleira? 🫖", // 3E
    dificuldade: "umaTentativa",
    onde: { casa: "3E", divisao: "cozinha", vista: "2", sitio: "chaleira" },
    prenda: { titulo: "Prenda do dia 18", codigo: "1018", emoji: "🫖", descricao: "(a preencher)" },
  },
  19: {
    dica: "Uma caneca esquecida lá em cima, entre as teias ☕.", // Videoclube
    dificuldade: "feriado",
    onde: { casa: "sotao", divisao: "sotao", vista: "2", sitio: "canecaPreta" },
    prenda: { titulo: "Prenda do dia 19", codigo: "1019", emoji: "🏺", descricao: "(a preencher)" },
  },
  20: {
    dica: "Há livros que se leem mesmo antes de dormir 📚.", // 3D
    dificuldade: "tremorDeTerra",
    onde: { casa: "3D", divisao: "quarto", sitio: "livros" },
    prenda: { titulo: "Prenda do dia 20", codigo: "1020", emoji: "📚", descricao: "(a preencher)" },
  },
  21: {
    dica: "Muita conversa em volta da mesa de centro 🍷.", // entrada
    dificuldade: "variasChaves",
    onde: { casa: "2D", divisao: "sala", sitio: "mesaCentro" },
    prenda: { titulo: "Prenda do dia 21", codigo: "1021", emoji: "🥂", descricao: "(a preencher)" },
  },
  22: {
    dica: "Quem encomendou pizza e a deixou à porta? 🍕", // 2E
    dificuldade: "vizinhoBebado",
    onde: { casa: "entrada", divisao: "entrada", sitio: "pizza" },
    prenda: { titulo: "Prenda do dia 22", codigo: "1022", emoji: "🍕", descricao: "(a preencher)" },
  },
  23: {
    dica: "Uma taça esquecida depois da festa 🥂.", // 3E
    dificuldade: "semVoltarAtras",
    onde: { casa: "1D", divisao: "sala", sitio: "taca" },
    prenda: { titulo: "Prenda do dia 23", codigo: "1023", emoji: "🥂", descricao: "(a preencher)" },
  },
  24: {
    dica: "Véspera de Natal: as uvas já estão na mesa 🍇.", // 3E
    dificuldade: "corteDeLuz",
    grinch: "Última noite! Cortei a luz de todo o prédio para te estragar o Natal. Mas tu já chegaste tão longe… vê se consegues encontrar a última chave às escuras!",
    onde: { casa: "2E", divisao: "sala", sitio: "uvas" },
    prenda: { titulo: "Prenda do dia 24", codigo: "1024", emoji: "🎅", descricao: "(a preencher)", explicacao: "A prenda final! (a preencher)" },
  },
};
