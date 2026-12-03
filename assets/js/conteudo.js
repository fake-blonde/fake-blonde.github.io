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
      resumo: "Projeto de fashion film desenvolvido para o meu TCC em Publicidade e Propaganda, pensado para a NARS. A proposta aproxima beleza, intimidade e cotidiano, acompanhada de uma pesquisa qualitativa sobre como o público interpreta o filme e constrói sentidos a partir de suas imagens.",
      nota: "Projeto acadêmico, sem vínculo com a marca.",
      emBreve: true,
      confirmado: true,
    },
    {
      id: "prato-cheio",
      tipo: "projeto",
      grupo: "digitais",
      titulo: "Prato Cheio, Desperdício Zero",
      papel: "Landing page interativa · projeto acadêmico em grupo (Unilasalle)",
      capa: "assets/img/trabalhos/prato-cheio/capa.jpg", capaW: 1448, capaH: 1086,
      capaAlt: "Capa do projeto Prato Cheio, Desperdício Zero: frutas e verduras de feira de perto, com o símbolo creme de prato e garfo ao centro",
      resumo: "Experiência interativa sobre desperdício de alimentos, criada em grupo para a Atividade Integradora sobre Ecologia Integral do Unilasalle. Participei da concepção e do desenvolvimento da landing page.",
      pagina: true,
      botao: "Ver projeto",
      link: { url: "https://pratocheiodesperdiciozero.lovable.app/", rotulo: "Visitar site" },
      blocos: [
        { id: "s-contexto", tipo: "secao", titulo: "Contexto" },
        { id: "contexto", tipo: "texto", largura: "dois-tercos", links: [{ texto: "Prato Cheio, Desperdício Zero", url: "https://pratocheiodesperdiciozero.lovable.app/" }], texto: "Prato Cheio, Desperdício Zero é uma iniciativa acadêmica de estudantes do Unilasalle, feita na Atividade Integradora sobre Ecologia Integral. O ponto de partida é a relação entre alimentação, meio ambiente e responsabilidade coletiva: o desperdício de alimentos, o consumo responsável e os impactos ambientais do que vai para o lixo." },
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
        { id: "participacao", tipo: "texto", largura: "abertura", texto: "Fui responsável pela identidade visual e pela criação da logo, além da concepção e do desenvolvimento completo do site. Pesquisei referências visuais e de interação, organizei o conteúdo e desenvolvi a experiência de navegação, com o questionário, as animações e as adaptações para computador e celular. O projeto integra uma campanha acadêmica coletiva, cujos demais materiais foram desenvolvidos pelos outros integrantes do grupo." },
      ],
      confirmado: true,
    },
  ],
};

/* Modo rascunho: acrescente ?rascunho ao endereço para ver também os itens a confirmar. */
window.RASCUNHO = new URLSearchParams(location.search).has("rascunho");
window.visivel = (item) => window.RASCUNHO || item.confirmado === true;
