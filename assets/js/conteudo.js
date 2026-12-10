/*
  CONTEÚDO DO PORTFÓLIO
  ---------------------
  Para acrescentar itens, copie um bloco e preencha.

  confirmado: true  -> aparece na versão enviada (link normal).
  confirmado: false -> só aparece no modo rascunho (abra a página com ?rascunho no fim do link),
                       com um carimbo "a confirmar".

  Campos vazios ("") simplesmente não aparecem na página.
*/

/* slides("pasta", n) -> ["assets/img/carrosseis/pasta/01.jpg", ...] */
const slides = (pasta, n) => Array.from({ length: n }, (_, i) => `assets/img/carrosseis/${pasta}/${String(i + 1).padStart(2, "0")}.jpg`);

window.PORTFOLIO = {
  pessoa: {
    nome: "Beatriz Chianello",
    linha: "Redação, fotografia e direção criativa",
    email: "beatrizchianello.media@gmail.com",
    linkedin: "https://www.linkedin.com/in/beatrizchianello",
    substack: "https://fakeblondelovesyou.substack.com/",
    curriculo: "assets/docs/Curriculo-Beatriz-Chianello.pdf",
    curriculoNome: "Curriculo-Beatriz-Chianello.pdf",
  },

  /* ---------- TEXTOS AUTORAIS (página Textos) ---------- */
  autorais: {
    publicacao: "Fake Blonde Loves You",
    plataforma: "Substack",
    logo: "assets/img/marca/fake-blonde-logo.png",
    credito: "Texto, fotografia e edição: Beatriz Chianello",
    descricao: [
      "Fake Blonde Loves You é uma revista viva em primeira pessoa. Nasceu no caderno e virou coluna, seção e recorte: um jeito de organizar o que eu noto quando o mundo não está reparando.",
      "No Monologue ficam os textos longos, como ensaios, crônicas e cartas. No Archive, um inventário de fragmentos: obsessões, lugares, livros, filmes e playlists.",
    ],
    assinatura: "and remember, Fake Blonde loves you.",
    textos: [
      {
        titulo: "Eu que sempre fui rosa",
        subtitulo: "sobre flores e as crianças que esperam",
        data: "2026-05-21",
        capa: "assets/img/textos/eu-que-sempre-fui-rosa.jpg",
        trecho:
          "Cresci achando que aniversário era sempre assim: barulhento, festivo, compartilhado. Só mais tarde percebi que o que eu sentia era outra coisa.",
        link: "https://fakeblondelovesyou.substack.com/p/eu-que-sempre-fui-rosa",
        confirmado: true,
      },
      {
        titulo: "archive #1 — um começo nada vazio",
        subtitulo: "da sala de cinema à mesa de cabeceira.",
        data: "2026-05-07",
        capa: "assets/img/textos/archive-1.jpg",
        trecho:
          "Só cheguei agora porque estava esperando a digitalização do filme analógico — sorry, demora. Vinte e cinco dias para virar isso aqui.",
        link: "https://fakeblondelovesyou.substack.com/p/archive-1",
        confirmado: true,
      },
      {
        titulo: "a revista que eu queria ler, então escrevi",
        subtitulo: "uma primeira palavra sobre a mulher loira (falsa).",
        data: "2026-04-25",
        capa: "assets/img/textos/loira-falsa.jpg",
        trecho: "Isto aqui não é um perfil de internet. É uma revista viva em primeira pessoa.",
        link: "https://fakeblondelovesyou.substack.com/p/loira-falsa",
        confirmado: true,
      },
    ],
  },

  /* ---------- OUTROS TEXTOS (redação para empresas) ---------- */
  outros: [
    {
      id: "diario",
      nome: "Diário do Transporte",
      contexto: "Tryvia",
      nota: "Artigos escritos durante o meu trabalho no marketing da Tryvia, empresa de tecnologia para o transporte rodoviário, e publicados no Diário do Transporte.",
      credito: "Redação: Beatriz Chianello · Conteúdo: Tryvia · Publicação: Diário do Transporte",
      textos: [
        {
          titulo: "Fadiga, sono e decisão: por que saúde mental também é uma questão de gestão de frota",
          data: "2026-09-17",
          trecho: "Planejamento de escalas e videotelemetria ajudam a reduzir jornadas exaustivas, identificar sinais de fadiga e transformar o cuidado com o motorista em prática de gestão.",
          link: "https://diariodotransporte.com.br/2026/09/17/fadiga-sono-e-decisao-por-que-saude-mental-tambem-e-uma-questao-de-gestao-de-frota/",
          confirmado: true,
        },
        {
          titulo: "O que as férias escolares revelam sobre a operação do transporte",
          data: "2026-07-17",
          trecho: "Com expectativa de aproximadamente 3,3 milhões de passageiros no transporte interestadual, julho amplia a demanda e exige ajustes de frota, escala e planejamento.",
          link: "https://diariodotransporte.com.br/2026/07/17/o-que-as-ferias-escolares-revelam-sobre-a-operacao-do-transporte/",
          confirmado: true,
        },
        {
          titulo: "Maio Amarelo 2026 começa sob alerta: alta projetada de mortes expõe fragilidade estrutural da segurança viária",
          data: "2026-05-22",
          trecho: "O Maio Amarelo de 2026 começa com projeção de alta nos acidentes. Entender por que exige olhar além dos cartazes — e dentro da operação.",
          link: "https://diariodotransporte.com.br/2026/05/22/maio-amarelo-2026-comeca-sob-alerta-alta-projetada-de-mortes-expoe-fragilidade-estrutural-da-seguranca-viaria/",
          confirmado: true,
        },
        {
          titulo: "Alta do diesel pressiona transporte de passageiros e expõe fragilidade do setor",
          data: "2026-04-27",
          trecho: "Escalada dos preços do combustível, impulsionada por tensões geopolíticas, reduz margens, limita investimentos e acelera a adoção de tecnologias de eficiência operacional no setor.",
          link: "https://diariodotransporte.com.br/2026/04/27/alta-do-diesel-pressiona-transporte-de-passageiros-e-expoe-fragilidade-do-setor/",
          confirmado: true,
        },
      ],
    },
  ],

  /* ---------- FOTOGRAFIA ANALÓGICA ---------- */
  fotografia: {
    ficha: "35mm · Canon Prima Super 105u · Fujifilm ISO 400",
    /* Ordem = ordem da galeria. lugar, data e filme aparecem quando preenchidos. */
    fotos: [
      "foto-11", "foto-04", "foto-02", "foto-18", "foto-05", "foto-10", "foto-07", "foto-03", "foto-06", "foto-01",
      "foto-12", "foto-14", "foto-13", "foto-17", "foto-08", "foto-09", "foto-15", "foto-16", "foto-19", "foto-20",
    ].map((arquivo) => ({ arquivo, lugar: "", data: "", filme: "", confirmado: true })),
  },

  /* ---------- TRABALHOS ---------- */
  /* A página Trabalhos mostra três grupos, nesta ordem. O título de cada grupo é editável na prévia. */
  gruposTrabalhos: [
    { id: "social", titulo: "Social Media & Conteúdo" },
    { id: "campanhas", titulo: "Campanhas & Audiovisual" },
    { id: "digitais", titulo: "Sites & Experiências digitais" },
  ],
  /* tipo "social": texto da KIKI Studios + clientes, cada um com a sua vitrine.
     tipo "projeto": card com capa, título, resumo e botão; a página completa (projeto.html?p=<id>)
       mostra os blocos. Campos:
       grupo        -> id do grupo
       capa, capaW, capaH -> imagem principal do card (proporção original, sem corte)
       capa2        -> imagem de apoio no card, à direita, alinhada à base da capa (opcional)
       pagina       -> true: tem página completa; emBreve: true -> selo "Em breve", sem botão nem página
       botao        -> texto do botão do card
       link         -> { url, rotulo } externo, abre em outra aba (na página completa)
       blocos       -> conteúdo da página: secao (título de seção), texto (título + texto),
                       imagem (largura: "cheia" | "metade" | "terco" | "celular"), citacao.
     A prévia editável troca textos, imagens, links, ordem e status sem mexer aqui (vai para ajustes.js). */
  trabalhos: [
    {
      id: "social",
      tipo: "social",
      grupo: "social",
      titulo: "Social Media & Content",
      papel: "KIKI Studios · planejamento, redação e produção de conteúdo",
      mosaico: ["assets/img/social/pcd-remada.jpg", "assets/img/carrosseis/bm-enxergar/01.jpg", "assets/video/flavia/fv-ep01.jpg"],
      texto: [
        "Criei a KIKI Studios. É um estúdio de conteúdo, audiovisual e branding. Meu trabalho em social media passa pelo planejamento de pautas, pela redação e pela produção de conteúdo para redes. Abaixo, reuni alguns trabalhos.",
      ],
      /* Cada peça tem um id fixo e um tipo:
           imagem    -> { tipo: "imagem", src }
           video     -> { tipo: "video", src (arquivo do vídeo), capa (imagem) }
           carrossel -> { tipo: "carrossel", slides: [imagens...], capa (opcional; padrão = 1º slide) }
         Cada cliente tem um id fixo: as mídias editadas na prévia ficam em ajustes.js como "case:<id>". */
      cases: [
        {
          id: "pcd",
          cliente: "PCD em Movimento",
          descricao: "Projeto social de esporte adaptado. Conteúdo, comunicação das ações e cobertura audiovisual.",
          pecas: [
            { id: "pcd-luta", tipo: "carrossel", slides: slides("pcd-luta", 10), alt: "Carrossel: uma história de luta que continua sendo escrita (21 de setembro)" },
            { id: "pcd-libras", tipo: "carrossel", slides: slides("pcd-libras", 5), alt: "Carrossel: você sabia que existem centenas de línguas de sinais no mundo?" },
            { id: "pcd-remada", tipo: "imagem", src: "assets/img/social/pcd-remada.jpg", alt: "Post com atleta: mas o que tem de tão especial em um dia de remada?" },
            { id: "pcd-vem-passar", tipo: "imagem", src: "assets/img/social/pcd-vem-passar-um-dia.jpg", alt: "Story: vem passar um dia com a gente" },
            { id: "pcd-arraia", tipo: "imagem", src: "assets/img/social/pcd-arraia.jpg", alt: "Story: da canoa pro arraiá, especial festa junina" },
            { id: "pcd-remos", tipo: "imagem", src: "assets/img/social/pcd-remos.jpg", alt: "Story: remos, canoas e encontros" },
            { id: "pcd-aquario", tipo: "video", src: "assets/video/enviados/Aquario-web.mp4", capa: "assets/video/enviados/Aquario-capa-animada.jpg", capaAnimada: "assets/video/enviados/Aquario-capa-animada.mp4", alt: "Reels: passeio ao AquaRio" },
          ],
        },
        {
          id: "bem-morar",
          cliente: "Bem Morar Arquitetura",
          descricao: "Escritório de arquitetura. Planejamento editorial e produção de conteúdo para redes sociais.",
          pecas: [
            { id: "bm-enxergar", tipo: "carrossel", slides: slides("bm-enxergar", 7), alt: "Carrossel: como você começa a enxergar o seu projeto antes da obra?" },
            { id: "bm-crenca", tipo: "carrossel", slides: slides("bm-crenca", 5), alt: "Carrossel: você não precisa de uma casa maior ou definitiva" },
            { id: "bm-criancas", tipo: "carrossel", slides: slides("bm-criancas", 6), alt: "Carrossel de Dia das Crianças: vale a pena pensar em um quarto infantil" },
            { id: "bm-duvida", tipo: "carrossel", slides: slides("bm-duvida", 5), alt: "Carrossel: preciso trocar todos os móveis?" },
            { id: "bm-professores", tipo: "carrossel", slides: slides("bm-professores", 9), alt: "Carrossel de Dia dos Professores: coisas que todo professor tem em casa" },
            { id: "bm-vaso", tipo: "imagem", src: "assets/img/social/bm-vaso.jpg", alt: "Post de ambientação com vaso e flores" },
          ],
        },
        {
          id: "flavia",
          cliente: "Flávia Vasconcelos · Curadoria em Viagem",
          descricao: "Série de vídeos verticais da cobertura da viagem: edição, roteiro de montagem, trilha e legendas, um episódio por dia.",
          pecas: [
            { id: "fv-ep01", tipo: "video", src: "assets/video/flavia/fv-ep01.mp4", capa: "assets/video/flavia/fv-ep01.jpg", alt: "Episódio 1: Ilhabela" },
            { id: "fv-ep02", tipo: "video", src: "assets/video/flavia/fv-ep02.mp4", capa: "assets/video/flavia/fv-ep02.jpg", alt: "Episódio 2: Ilhabela" },
            { id: "fv-ep03", tipo: "video", src: "assets/video/flavia/fv-ep03.mp4", capa: "assets/video/flavia/fv-ep03.jpg", alt: "Episódio 3: recap de Ilhabela" },
            { id: "fv-ep04", tipo: "video", src: "assets/video/flavia/fv-ep04.mp4", capa: "assets/video/flavia/fv-ep04.jpg", alt: "Episódio 4: São Paulo" },
          ],
        },
      ],
      confirmado: true,
    },
    {
      id: "ollie",
      tipo: "projeto",
      grupo: "campanhas",
      titulo: "Ollie",
      papel: "Direção de arte · campanha acadêmica",
      capa: "assets/img/trabalhos/ollie-capa.jpg", capaW: 1080, capaH: 1350,
      capaAlt: "Peça da campanha Ollie: protetor solar em bastão e embalagens amarela e lilás sobre um banco de palha, entre folhagens",
      capa2: { src: "assets/img/trabalhos/ollie-modelos.jpg", w: 1600, h: 908, alt: "Grade da campanha Ollie: retratos das modelos segurando o protetor solar junto ao rosto, entre fotos do produto" },
      /* Texto original do case no Readymag (página Ollie), sem alterações. */
      resumo: "Campanha acadêmica de reposicionamento para a Ollie, aproximando proteção solar e diversidade brasileira. A proposta reúne diferentes peles, idades e texturas de cabelo em uma direção de arte inspirada na publicidade de cosméticos dos anos 1980. ‘Protege cada tom. Valoriza cada história’ traduz o conceito que orienta as peças.",
      /* abaixo do título, na página completa: a frase original do Readymag, que abre o texto seguinte */
      resumoPagina: "A Ollie se posiciona como uma marca consciente, mas pouco representativa.",
      pagina: true,
      botao: "Continuar lendo",
      blocos: [
        { id: "abertura", tipo: "texto", largura: "abertura", texto: "A campanha parte desse gap: uma marca vegana, brasileira, voltada para cuidado real que ainda não refletia a pluralidade de quem a consome. O trabalho foi construir uma comunicação que finalmente fizesse sentido para esse público, reconhecendo diferentes histórias, corpos e vivências." },
        { id: "s-conceito", tipo: "secao", titulo: "Conceito" },
        { id: "conceito", tipo: "texto", largura: "metade", texto: "Proteção, Cuidado e Beleza para Peles Brasileiras. Peles da Diversidade. Um reposicionamento: o protetor solar como gesto de reconhecimento. Proteger a pele é proteger a história de quem está dentro dela. A campanha não vende um produto — propõe um estilo de vida onde cada pele é vista, cuidada e valorizada." },
        { id: "universo", tipo: "texto", largura: "metade", titulo: "Universo", texto: "Nem praia nem dermatologia. A Ollie vive num terceiro território brasileiro: o cuidado doméstico da propaganda de cosmético dos anos 80 — Natura primeiros anos, Monange, sabonete em revista de banca. Luz de estúdio limpa, cor sólida como fundo, sorriso sem pose, retrato frontal que lembra foto de família mais do que campanha. Uma nostalgia deslocada: a estética afetiva do passado aplicada pra corrigir o casting que essa estética nunca teve. A Ollie não vira retrô, passa a herdar o calor humano daquela imagem e devolve com a pele que faltava." },
        { id: "s-arte", tipo: "secao", titulo: "Direção de arte" },
        { id: "sistema", tipo: "texto", largura: "metade", titulo: "Sistema visual", texto: "Amarelo Ollie como marca-registro, sustentado por uma paleta suave de tons pastel nas roupas (verde-água, amarelo manteiga, azul leite). A embalagem em lilás e amarelo entra como cor, não como packshot. Composição em grade: retratos e produto no mesmo nível hierárquico, sem hierarquia entre pele e mercadoria." },
        { id: "tipografia", tipo: "texto", largura: "metade", titulo: "Tipografia e peça", texto: "Wordmark existente da marca preservado. Para a peça publicitária, tipografia serifada em rosa sobre imagem quente e vegetal — deslocando a Ollie do registro clínico para o registro afetivo." },
        { id: "s-casting", tipo: "secao", titulo: "Casting" },
        { id: "direcao", tipo: "texto", largura: "terco", titulo: "Direção", texto: "Casting de cinco peles, cinco idades, cinco texturas de cabelo. Retrato frontal, fundo neutro, sem estilismo de moda — o corpo é o assunto. Cada modelo segura o produto no rosto: o gesto vira parte do retrato, não pose de reclame." },
        { id: "modelos", tipo: "imagem", largura: "dois-tercos", src: "assets/img/trabalhos/ollie-modelos.jpg", w: 1600, h: 908, alt: "Grade da campanha Ollie: retratos das modelos segurando o protetor solar junto ao rosto, entre fotos do produto" },
        { id: "s-materiais", tipo: "secao", titulo: "Peça publicitária" },
        { id: "peca", tipo: "imagem", largura: "metade", src: "assets/img/trabalhos/ollie-capa.jpg", w: 1080, h: 1350, alt: "Peça da campanha Ollie: protetor solar em bastão e embalagens amarela e lilás sobre um banco de palha, entre folhagens" },
        { id: "slogan", tipo: "citacao", titulo: "Slogan", texto: "Protege cada tom. Valoriza cada história.", largura: "metade" },
      ],
      confirmado: true,
    },
    {
      id: "nars",
      tipo: "projeto",
      grupo: "campanhas",
      titulo: "NARS",
      papel: "Fashion film · TCC em Publicidade e Propaganda",
      capa: "assets/img/trabalhos/nars-capa.jpg", capaW: 1920, capaH: 1080,
      capaAlt: "Marca NARS sobre a superfície da água de uma piscina",
      resumo: "“Um Dia de Sábado” é o fashion film que criei para o meu TCC em Publicidade e Propaganda, pensado para a NARS: os rituais de preparação de uma jovem para um encontro entre amigas, com a espera, a intimidade e os pequenos gestos cotidianos. A pesquisa de recepção que acompanha o filme ouviu quatro mulheres sobre os sentidos que elas atribuem à narrativa, à personagem, aos produtos e à marca.",
      resumoPagina: "Entre o íntimo e o cotidiano: recepção e construção de sentidos em um fashion film para a NARS.",
      nota: "sem vínculo com a marca",
      pagina: true,
      botao: "Continuar lendo",
      capaNaPagina: false,
      /* Apresentação do TCC (PDF original, sem redesenho): cada slide é um bloco "slide" (imagem para a página +
         versão grande, carregada só ao ampliar). No lugar do slide "Fashion Film" entra o filme. O slide "Obrigada!"
         fica só no PDF. A transcrição reproduz o texto dos slides para leitores de tela e para quem prefere ler. */
      blocos: [
        { id: "aviso", tipo: "legenda", texto: "Projeto acadêmico, sem vínculo com a marca. Trabalho de conclusão de curso em Publicidade e Propaganda, Unilasalle." },
        { id: "s-apresentacao", tipo: "secao", titulo: "Apresentação" },
        { id: "slide-01", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-01.jpg", grande: "assets/img/trabalhos/nars/slides/slide-01-grande.jpg", w: 1600, h: 900, alt: "Slide 1, capa: Entre o íntimo e o cotidiano. Recepção e construção de sentidos em um fashion film para a NARS. Beatriz Chianello Ramos Farell Sanchez. Ao lado, produtos NARS sobre fundo rosa." },
        { id: "slide-02", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-02.jpg", grande: "assets/img/trabalhos/nars/slides/slide-02-grande.jpg", w: 1600, h: 900, alt: "Slide 2, contexto: da criação à pesquisa. Apresenta o filme Um Dia de Sábado, o novo olhar da pesquisa e a pergunta central." },
        { id: "slide-03", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-03.jpg", grande: "assets/img/trabalhos/nars/slides/slide-03-grande.jpg", w: 1600, h: 900, alt: "Slide 3, moodboard de Um dia de Sábado: nove imagens de preparação, banho, maquiagem, telefone e encontro entre amigas, paleta em tons de rosa e nude e um gloss NARS." },
        { id: "slide-04", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-04.jpg", grande: "assets/img/trabalhos/nars/slides/slide-04-grande.jpg", w: 1600, h: 900, alt: "Slide 4, referências: colagem sobre fundo rosa com cenas de Sex in the City, Audrey Hepburn, Clueless e Sofia Coppola, anotadas à mão." },
        { id: "filme", tipo: "video", src: "assets/video/nars/um-dia-de-sabado-slide.mp4", capa: "assets/video/nars/um-dia-de-sabado-slide-capa.jpg", w: 1920, h: 1080, alt: "Fashion film Um Dia de Sábado", legenda: "Um Dia de Sábado · fashion film" },
        { id: "slide-06", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-06.jpg", grande: "assets/img/trabalhos/nars/slides/slide-06-grande.jpg", w: 1600, h: 900, alt: "Slide 6, fundamentação teórica: três lentes para a recepção (fashion film, estudos de recepção e experiência vivida)." },
        { id: "slide-07", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-07.jpg", grande: "assets/img/trabalhos/nars/slides/slide-07-grande.jpg", w: 1600, h: 900, alt: "Slide 7, objetivos da investigação: objetivo geral e quatro objetivos específicos." },
        { id: "slide-08", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-08.jpg", grande: "assets/img/trabalhos/nars/slides/slide-08-grande.jpg", w: 1600, h: 900, alt: "Slide 8, metodologia e participantes: quem assistiu ao filme. Quatro participantes, cada uma com um produto NARS, idade, profissão e uma fala sobre a marca." },
        { id: "slide-09", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-09.jpg", grande: "assets/img/trabalhos/nars/slides/slide-09-grande.jpg", w: 1600, h: 900, alt: "Slide 9, metodologia de análise: da entrevista à análise, em três etapas (leitura individual, comparação das falas e construção dos temas)." },
        { id: "slide-10", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-10.jpg", grande: "assets/img/trabalhos/nars/slides/slide-10-grande.jpg", w: 1600, h: 900, alt: "Slide 10, resultados, tema 01: a preparação como experiência, com duas cenas do filme e falas das participantes P01 e P04." },
        { id: "slide-11", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-11.jpg", grande: "assets/img/trabalhos/nars/slides/slide-11-grande.jpg", w: 1600, h: 900, alt: "Slide 11, resultados, tema 02: entre memória e desejo, com duas cenas do filme e falas das participantes." },
        { id: "slide-12", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-12.jpg", grande: "assets/img/trabalhos/nars/slides/slide-12-grande.jpg", w: 1600, h: 900, alt: "Slide 12, resultados, tema 03: narrativa e publicidade. Tabela com como cada participante leu a publicidade e a imagem que atribuiu à NARS." },
        { id: "slide-13", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-13.jpg", grande: "assets/img/trabalhos/nars/slides/slide-13-grande.jpg", w: 1600, h: 900, alt: "Slide 13, resultados, leitura transversal: feminilidade no cotidiano, em três cenas do filme (gestos, intimidade e amizade)." },
        { id: "slide-14", tipo: "slide", src: "assets/img/trabalhos/nars/slides/slide-14.jpg", grande: "assets/img/trabalhos/nars/slides/slide-14-grande.jpg", w: 1600, h: 900, alt: "Slide 14, considerações finais: o que as leituras mostram." },
                { id: "transcricao", tipo: "transcricao", titulo: "Transcrição da apresentação", itens: [
          { titulo: "Slide 1 · Capa", texto: "Entre o íntimo e o cotidiano\nRecepção e construção de sentidos em um fashion film para a NARS\nBeatriz Chianello Ramos Farell Sanchez" },
          { titulo: "Slide 2 · Contexto", texto: "Da criação à pesquisa\nDa intenção de quem cria aos sentidos construídos por quem assiste\nUm Dia de Sábado: o fashion film acompanha os rituais de preparação de uma jovem para um encontro entre amigas, explorando a espera, a intimidade e os pequenos gestos cotidianos, com produtos NARS integrados à narrativa.\nO novo olhar: investigar as interpretações da narrativa audiovisual e das representações de feminilidade, considerando as experiências das participantes.\nComo mulheres recebem e atribuem sentidos ao fashion film, à personagem, aos produtos e à marca NARS?" },
          { titulo: "Slide 3 · Moodboard", texto: "Um dia de Sábado (imagens de referência e paleta de cores)" },
          { titulo: "Slide 4 · Referências", texto: "Referências: Sex in the City, Audrey Hepburn, Clueless e Sofia Coppola" },
          { titulo: "Fashion film", texto: "Um Dia de Sábado (vídeo acima)" },
          { titulo: "Slide 6 · Fundamentação teórica", texto: "Três lentes para a recepção\nDiferentes perspectivas para compreender como os sentidos são construídos na relação entre imagem e espectadora.\n01 Fashion film: comunicação de moda e beleza por meio de narrativas audiovisuais. Campos (2023); Lopes et al. (2025)\n02 Estudos de recepção: o público interpreta a obra a partir de mediações e repertórios. Orozco Gómez (2001)\n03 Experiência vivida: as vivências pessoais participam da atribuição de sentidos. Forghieri (1993)\n“O sentido não está apenas na imagem, mas também na experiência de quem vê.”" },
          { titulo: "Slide 7 · Objetivos", texto: "Objetivos da investigação: investigar como as participantes recebem e atribuem sentidos ao fashion film, considerando a narrativa, a personagem, a feminilidade, os produtos e a marca.\nObjetivos específicos\n01 Compreender os sentidos atribuídos aos elementos visuais e narrativos do filme.\n02 Identificar as percepções sobre personagem, produtos, marca e feminilidade.\n03 Mapear as leituras: reconhecer recorrências e divergências entre as participantes.\n04 Discutir a contribuição para estratégias narrativas na comunicação de moda e beleza." },
          { titulo: "Slide 8 · Metodologia / participantes", texto: "Quem assistiu ao filme\nPesquisa qualitativa de percepção, fundamentada nos estudos de recepção. Quatro participantes assistiram ao filme e, em seguida, foram entrevistadas individualmente.\nP01, 39 anos, cabeleireira e maquiadora: “Íntima. Muito íntima. Melhores amigas (risos).” (p. 31)\nP02, 42 anos, produção cultural: “Média. Consumo produtos, mas não é uma marca que eu chego de cara e já vou direto.” (p. 34)\nP03, 22 anos, estudante de Publicidade: “A Nars, eu acho que para nós, meninas da Geração Z, sempre esteve muito presente.” (p. 37)\nP04, 54 anos, advogada: “Bem próxima, porque eu gosto dos produtos da Nars, da base [...].” (p. 40)" },
          { titulo: "Slide 9 · Metodologia / análise", texto: "Da entrevista à análise\nComo as diferentes interpretações deram origem aos três temas da pesquisa.\n01 Leitura individual: identificar o que chamou atenção e como a participante interpretou a narrativa.\n02 Comparação das falas: distinguir o que surgiu espontaneamente do que apareceu após uma pergunta.\n03 Construção dos temas: interpretar o que os contrastes revelam sobre a recepção do filme." },
          { titulo: "Slide 10 · Resultados / tema 01", texto: "A preparação como experiência\nO futuro desejado participa do sentido da experiência presente. Forghieri (1993)\nP01 / Ficar pronta para o encontro: “A pessoa do vídeo, ela tem a necessidade de se produzir pra um encontro.”\nP04 / O prazer da espera: “[…] é até melhor do que propriamente o evento em si.”" },
          { titulo: "Slide 11 · Resultados / tema 02", texto: "Entre memória e desejo\nA identificação com a personagem revela a singularidade das experiências vividas e dos repertórios individuais. Forghieri (1993); Orozco Gómez (2001)\nMemória / P01, P02 e P04: “Quando eu era jovem, a minha rotina era muito parecida”\nDesejo / P03: “É a minha vida ideal de verão no Rio de Janeiro”" },
          { titulo: "Slide 12 · Resultados / tema 03", texto: "Narrativa e publicidade\nTodas perceberam os produtos da NARS, mas atribuíram diferentes sentidos à presença da marca na narrativa.\nComo leram a publicidade / imagem da NARS\nP01: reconheceu pela presença recorrente da marca. Encantadora.\nP02: notou a marca, mas não classificou a peça como publicidade. Descolada e sofisticada.\nP03: reconheceu a publicidade e descreveu a inserção como orgânica. Jovial.\nP04: leu o conjunto como cotidiano e depois apontou sinais de propaganda. Glamourosa." },
          { titulo: "Slide 13 · Resultados / leitura transversal", texto: "Feminilidade no cotidiano\nA feminilidade surgiu nos gestos cotidianos, na intimidade e nas relações de amizade.\nGestos: maquiagem e preparação\nIntimidade: o ritual de se arrumar sozinha\nAmizade: encontro e compartilhamento" },
          { titulo: "Slide 14 · Considerações finais", texto: "O que as leituras mostram\nEstratégia narrativa: os resultados apontam para o potencial do fashion film como estratégia narrativa de comunicação de marca.\nPara além do produto: a NARS foi associada a experiências, gestos e relações, ultrapassando a exposição dos produtos.\nEnvolvimento com a narrativa: neste grupo, a presença publicitária não comprometeu o envolvimento com a narrativa." },
        ] },
      ],
      confirmado: true,
    },
    {
      id: "havaianas",
      tipo: "projeto",
      grupo: "campanhas",
      titulo: "Havaianas",
      papel: "Conceito, redação e direção criativa",
      capa: "assets/img/trabalhos/havaianas/kv.jpg", capaW: 1600, capaH: 903,
      capaAlt: "Key visual Par Livre: “Seu par. Do seu jeito.” Pernas de cinco pessoas lado a lado no calçadão de Ipanema, com prótese, muleta e órtese, cada uma de Havaianas de uma cor",
      resumo: "Uma proposta de campanha para a Havaianas que parte da liberdade de escolher o próprio par. Sob o conceito ‘O par começa em você’, o projeto reúne diferentes corpos e formas de usar o produto em cenas de verão brasileiro. A assinatura ‘Seu par. Do seu jeito.’ conecta o key visual ao carrossel para redes sociais.",
      nota: "projeto acadêmico, não veiculado",
      pagina: true,
      botao: "Continuar lendo",
      blocos: [
        { id: "s-conceito", tipo: "secao", titulo: "Conceito" },
        { id: "conceito", tipo: "texto", largura: "dois-tercos", texto: "Par Livre parte de uma ideia simples: o par deve se adaptar à pessoa. A proposta contempla a compra de um único pé ou a combinação de numerações diferentes, aproximando a comunicação de uma escolha concreta de produto. ‘O par começa em você’ orienta a campanha, enquanto ‘Seu par. Do seu jeito.’ funciona como assinatura." },
        { id: "conceito-frase", tipo: "citacao", titulo: "Conceito", texto: "O par começa em você.", largura: "metade" },
        { id: "assinatura", tipo: "citacao", titulo: "Assinatura", texto: "Seu par. Do seu jeito.", largura: "metade" },
        { id: "s-direcao", tipo: "secao", titulo: "Direção criativa" },
        { id: "direcao", tipo: "texto", largura: "dois-tercos", texto: "No key visual, o enquadramento concentra a atenção nas pernas, nos calçados e nas diferentes formas de apoio e movimento. Próteses, muletas e órteses aparecem junto de outros corpos no mesmo cenário de lazer. A escolha coloca as pessoas com deficiência dentro do cotidiano da campanha, sem recorrer a uma narrativa de superação." },
        { id: "s-linguagem", tipo: "secao", titulo: "Linguagem visual e desdobramentos" },
        { id: "linguagem", tipo: "texto", largura: "dois-tercos", texto: "O calçadão, a praia, os tecidos e as cores vivas aproximam as peças do repertório de verão da Havaianas. As chamadas combinam texto claro e palavras em amarelo, criando continuidade entre o key visual e os três cards. O carrossel começa com uma personagem, passa pelo encontro entre pessoas e termina no produto com a assinatura da campanha." },
        { id: "s-carrossel", tipo: "secao", titulo: "Carrossel para redes sociais" },
        { id: "carrossel", tipo: "insta", perfil: "Havaianas", avatar: "assets/img/trabalhos/havaianas/perfil.jpg", alt: "Carrossel da proposta Par Livre em um celular", legenda: "Simulação de carrossel para Instagram · projeto acadêmico não veiculado.", slides: [
          { id: "c1", src: "assets/img/trabalhos/havaianas/carrossel-01.jpg", w: 1080, h: 1350, alt: "Peça 1: “Um par pode começar de muitos jeitos.” Mulher sorridente com prótese na perna, sentada numa cadeira de praia vermelha no calçadão de Ipanema, de Havaianas amarelas" },
          { id: "c2", src: "assets/img/trabalhos/havaianas/carrossel-02.jpg", w: 1080, h: 1350, alt: "Peça 2: “O melhor deles começa por você.” Três amigos brindam na areia; um homem com amputação no braço e uma mulher com aparelho auditivo, de Havaianas" },
          { id: "c3", src: "assets/img/trabalhos/havaianas/carrossel-03.jpg", w: 1080, h: 1350, alt: "Peça 3: “Seu par. Do seu jeito.” Par de Havaianas amarelas estampadas na areia, com bolsa de palha, toalha e água de coco" },
        ] },
        { id: "s-participacao", tipo: "secao", titulo: "Minha participação" },
        { id: "participacao", tipo: "texto", largura: "abertura", texto: "Desenvolvi o conceito, a redação e a direção criativa da campanha, orientando a construção do key visual e dos desdobramentos para redes sociais. As imagens foram geradas por inteligência artificial sob a minha orientação, com seleção e refinamento das composições." },
        { id: "aviso", tipo: "legenda", texto: "Projeto acadêmico, não veiculado." },
      ],
      confirmado: true,
    },
    {
      id: "prato-cheio",
      tipo: "projeto",
      grupo: "digitais",
      titulo: "Prato Cheio, Desperdício Zero",
      papel: "Identidade visual e desenvolvimento web · projeto acadêmico",
      capa: "assets/img/trabalhos/prato-cheio/capa.jpg", capaW: 1448, capaH: 1086,
      capaAlt: "Capa do projeto Prato Cheio, Desperdício Zero: frutas e verduras de feira de perto, com o símbolo creme de prato e garfo ao centro",
      resumo: "Landing page interativa sobre desperdício de alimentos, desenvolvida para uma atividade acadêmica de Ecologia Integral. Criei a identidade visual, a logo e toda a experiência digital, da pesquisa de referências à organização do conteúdo, às interações e à adaptação para diferentes telas.",
      pagina: true,
      botao: "Ver projeto",
      link: { url: "https://pratocheiodesperdiciozero.lovable.app/", rotulo: "Visitar site" },
      blocos: [
        { id: "s-contexto", tipo: "secao", titulo: "Contexto" },
        { id: "contexto", tipo: "texto", largura: "dois-tercos", links: [{ texto: "Prato Cheio, Desperdício Zero", url: "https://pratocheiodesperdiciozero.lovable.app/" }], texto: "Prato Cheio, Desperdício Zero é uma landing page interativa que desenvolvi para uma atividade acadêmica de Ecologia Integral no Unilasalle. O ponto de partida é a relação entre alimentação, meio ambiente e responsabilidade coletiva: o desperdício de alimentos, o consumo responsável e os impactos ambientais do que vai para o lixo." },
        { id: "missao", tipo: "texto", largura: "dois-tercos", texto: "A pergunta que abre o site resume a proposta: quando você joga comida fora, o que mais está desperdiçando? A campanha liga o desperdício à água, ao solo, à energia e ao trabalho envolvidos na produção, sugere práticas para o dia a dia e apresenta iniciativas que ampliam o acesso à alimentação." },
        { id: "img-abertura-cel", tipo: "imagem", largura: "celular", src: "assets/img/trabalhos/prato-cheio/celular-abertura.jpg", w: 780, h: 1247, alt: "Abertura do site no celular: título, prato de comida e o botão Participar da experiência" },
        { id: "s-experiencia", tipo: "secao", titulo: "A experiência" },
        { id: "proposta", tipo: "texto", largura: "dois-tercos", texto: "Em vez de só informar, a landing page pede pequenas escolhas e mostra o que vem junto com elas. A leitura acontece em etapas, cada uma com uma interação." },
        { id: "lista", tipo: "texto", largura: "dois-tercos", titulo: "Lista da Mesa", texto: "Um questionário curto, voluntário e anônimo, com cinco itens sobre hábitos à mesa, como a frequência com que sobra comida no prato. A partir das respostas, o site propõe uma lista de ações para a rotina de quem participa." },
        { id: "img-lista-cel", tipo: "imagem", largura: "celular-esquerda", src: "assets/img/trabalhos/prato-cheio/celular-lista-da-mesa.jpg", w: 780, h: 1526, alt: "Questionário Lista da Mesa no celular" },
        { id: "maca", tipo: "texto", largura: "dois-tercos", titulo: "O que você não vê", texto: "Uma maçã muda de estado conforme a rolagem, de fresca a esquecida até estragar, enquanto o texto lembra a água, o solo, o trabalho, o transporte e o preparo que vão para o lixo junto com ela. Em seguida, contadores apresentam os números do relatório da ONU sobre desperdício de alimentos, com a fonte citada." },
        { id: "img-dados", tipo: "imagem", largura: "junto", src: "assets/img/trabalhos/prato-cheio/desktop-dados.jpg", w: 1600, h: 474, alt: "Contadores com dados de desperdício de alimentos de 2022, segundo o PNUMA" },
        { id: "img-maca-cel", tipo: "imagem", largura: "celular", src: "assets/img/trabalhos/prato-cheio/celular-maca.jpg", w: 780, h: 1307, alt: "Seção O que você não vê no celular: a maçã no estágio Esquecida" },
        { id: "ligar", tipo: "texto", largura: "terco", titulo: "O que você quer ligar?", texto: "Duas chaves, Desperdício e Terra, trocam a mensagem da seção: uma mostra o que se perde quando a comida vai para o lixo; a outra, o que se protege quando ela é aproveitada." },
        { id: "img-ligar", tipo: "imagem", largura: "dois-tercos", src: "assets/img/trabalhos/prato-cheio/desktop-o-que-ligar.jpg", w: 1600, h: 443, alt: "Seção O que você quer ligar?, com as chaves Desperdício e Terra" },
        { id: "outro-lado", tipo: "texto", largura: "terco", titulo: "O outro lado da mesa", texto: "A última etapa fala de acesso à alimentação e apresenta o Sesc Mesa Brasil, que recebe alimentos ainda bons para consumo e os encaminha a instituições sociais. Em Escolha um prato, cada prato revela uma frase sobre o caminho da comida até a mesa." },
        { id: "img-outro-lado", tipo: "imagem", largura: "dois-tercos", src: "assets/img/trabalhos/prato-cheio/desktop-outro-lado.jpg", w: 1600, h: 689, alt: "Seção O outro lado da mesa, com quatro pratos em fundos coloridos" },
        { id: "s-participacao", tipo: "secao", titulo: "Minha participação" },
        { id: "participacao", tipo: "texto", largura: "abertura", texto: "Fui responsável pela pesquisa de referências, pela identidade visual e pela criação da logo, além da concepção e do desenvolvimento completo do site. Organizei o conteúdo e a navegação e desenvolvi as interações, o questionário, as animações e as adaptações para computador e celular." },
      ],
      confirmado: true,
    },
  ],
};

/* Modo rascunho: acrescente ?rascunho ao endereço para ver também os itens a confirmar. */
window.RASCUNHO = new URLSearchParams(location.search).has("rascunho");
window.visivel = (item) => window.RASCUNHO || item.confirmado === true;
