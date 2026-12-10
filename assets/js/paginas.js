(function () {
  const P = window.PORTFOLIO;
  const vis = window.visivel;
  const pagina = document.body.dataset.pagina;
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const data = (iso) => {
    if (!iso) return "";
    const [a, m, d] = iso.split("-");
    return `${Number(d)} ${meses[Number(m) - 1]} ${a}`;
  };
  const slug = (url) => String(url || "").replace(/\/+$/, "").split("/").pop();
  const carimbo = (item) => (item.confirmado ? "" : '<span class="carimbo">a confirmar</span>');

  /* ---------- Ajustes salvos pela prévia editável ----------
     Na versão publicada vale só window.AJUSTES (assets/js/ajustes.js).
     No servidor de edição local, o rascunho em andamento tem prioridade. */
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  window.AJUSTES_ATIVOS = window.AJUSTES || {};
  if (local) {
    try {
      const r = JSON.parse(localStorage.getItem("portfolio-ajustes-rascunho") || "null");
      if (r && r.__base === (window.AJUSTES_VERSAO || "")) window.AJUSTES_ATIVOS = r;
      else if (r) { // rascunho feito sobre outra versão: guardado à parte, sem sobrescrever o que está salvo
        localStorage.setItem("portfolio-ajustes-rascunho-antigo", JSON.stringify(r));
        localStorage.removeItem("portfolio-ajustes-rascunho");
      }
    } catch (_) {}
  }
  const AJ = () => window.AJUSTES_ATIVOS || {};
  const ordena = (lista, chave, idDe) => {
    const ord = AJ().ordem && AJ().ordem[chave];
    if (!ord) return lista;
    const pos = new Map(ord.map((id, i) => [id, i]));
    const p = (x) => (pos.has(idDe(x)) ? pos.get(idDe(x)) : 999);
    return [...lista].sort((a, b) => p(a) - p(b));
  };
  const capaDe = (orig) => (AJ().capas && AJ().capas[orig]) || orig;

  /* ---------- Modo rascunho (itens a confirmar) ---------- */
  if (window.RASCUNHO) {
    document.querySelectorAll('a[href$=".html"]').forEach((a) => { a.href = a.getAttribute("href") + "?rascunho"; });
    const alvo = document.querySelector("[data-aviso]");
    if (alvo) {
      const aviso = document.createElement("p");
      aviso.className = "aviso-rascunho";
      aviso.textContent = "Modo rascunho: itens marcados “a confirmar” não aparecem no link enviado.";
      alvo.prepend(aviso);
    }
  }

  /* ---------- Folha de textos (hover que revela o trecho) ---------- */
  const folhaTexto = (t, opc) => `
    <li class="texto${opc.capa ? "" : " simples"}"${opc.capa && t.capa ? ` data-tamanho data-controles="tam"` : ""}>
      <a href="${esc(t.link)}" target="_blank" rel="noopener">
        ${t.trecho ? `<div class="verso"><p>“${esc(t.trecho)}”</p></div>` : ""}
        <div class="rosto">
          ${opc.capa && t.capa ? `<div class="capa-post"><img src="${esc(t.capa)}" alt="" loading="lazy" data-capa="${esc(t.capa)}" data-capa-chave="textos.capa.${esc(slug(t.link))}" data-enquadrar="textos.capa.${esc(slug(t.link))}"></div>` : ""}
          ${opc.logo ? `<img class="logo-fb" src="${esc(opc.logo)}" alt="">` : ""}
          <div class="corpo-folha">
            <time datetime="${esc(t.data)}">${data(t.data)}</time>
            <h3>${esc(t.titulo)}</h3>
            ${t.subtitulo ? `<p class="subtitulo">${esc(t.subtitulo)}</p>` : ""}
            ${carimbo(t)}
            <span class="ler">Ler em ${esc(opc.onde)}<span class="sr"> (abre em nova aba)</span></span>
          </div>
        </div>
      </a>
    </li>`;

  if (pagina === "textos") {
    const A = P.autorais;
    document.getElementById("autorais").innerHTML = `
      <section class="frente-textos fb" aria-labelledby="t-fb">
        <header>
          <h2 id="t-fb" class="arte-fb"><img src="assets/img/marca/fake-blonde-arte.jpg" width="1000" height="702" alt="Fake Blonde Loves You"></h2>
          <div>
            ${(A.descricao || []).map((p, i) => `<p data-editavel="textos.fb.${i}">${esc(p)}</p>`).join("")}
            ${A.assinatura ? `<p class="assinatura"><em>${esc(A.assinatura)}</em></p>` : ""}
            <p class="credito">${esc(A.credito)}</p>
          </div>
        </header>
        <ul class="folhas">${A.textos.filter(vis).map((t) => folhaTexto(t, { capa: true, logo: A.logo, onde: A.plataforma })).join("")}</ul>
      </section>`;
  }

  if (pagina === "outros-textos") {
    document.getElementById("outros").innerHTML = P.outros
      .map((f) => {
        const itens = f.textos.filter(vis);
        if (!itens.length) return "";
        return `
        <section class="frente-textos" id="${f.id}" aria-labelledby="t-${f.id}">
          <header>
            <h2 id="t-${f.id}"><span>${esc(f.nome)}<small>pela ${esc(f.contexto)}</small></span></h2>
            <div>
              <p>${esc(f.nota)}</p>
              <p class="credito">${esc(f.credito)}</p>
            </div>
          </header>
          <ul class="folhas">${itens.map((t) => folhaTexto(t, { capa: false, onde: f.nome })).join("")}</ul>
        </section>`;
      })
      .join("");
  }

  /* ---------- Visualizador (fotos, slides de um carrossel, vídeos) ---------- */
  const dlg = document.getElementById("lightbox");
  let lb = { itens: [], atual: 0, origem: null };
  if (dlg) {
    const palco = dlg.querySelector(".palco");
    const cont = dlg.querySelector("[data-contador]");
    const leg = dlg.querySelector(".legenda");
    const setas = dlg.querySelectorAll(".seta");
    const mostrar = (n) => {
      lb.atual = (n + lb.itens.length) % lb.itens.length;
      const it = lb.itens[lb.atual];
      palco.classList.remove("ampliado");
      palco.classList.toggle("com-zoom", !!it.zoom);
      palco.innerHTML = it.tipo === "video"
        ? `<video src="${esc(it.src)}" poster="${esc(it.capa || "")}" controls autoplay playsinline aria-label="${esc(it.alt)}"></video>`
        : it.zoom
          ? `<img src="${esc(it.src)}" alt="${esc(it.alt)}" tabindex="0" role="button" aria-pressed="false" aria-label="${esc(it.alt)}. Aproximar para ler">`
          : `<img src="${esc(it.src)}" alt="${esc(it.alt)}">`;
      cont.textContent = lb.itens.length > 1 ? `${lb.atual + 1}/${lb.itens.length}` : "";
      leg.textContent = it.zoom ? "Toque ou clique na imagem para aproximar e ler; arraste para percorrer." : (it.legenda || "");
      if (it.zoom) {
        const img = palco.querySelector("img");
        const alternar = (ev) => {
          const r = img.getBoundingClientRect();
          const fx = ev && ev.clientX != null ? (ev.clientX - r.left) / r.width : 0.5, fy = ev && ev.clientY != null ? (ev.clientY - r.top) / r.height : 0.5;
          const ampliar = !palco.classList.contains("ampliado");
          palco.classList.toggle("ampliado", ampliar);
          img.setAttribute("aria-pressed", String(ampliar));
          img.setAttribute("aria-label", `${it.alt}. ${ampliar ? "Afastar" : "Aproximar para ler"}`);
          if (ampliar) palco.scrollTo(fx * palco.scrollWidth - palco.clientWidth / 2, fy * palco.scrollHeight - palco.clientHeight / 2);
        };
        img.addEventListener("click", alternar);
        img.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alternar(); } });
      }
      setas.forEach((s) => (s.hidden = lb.itens.length < 2));
    };
    const fechar = (viaHistorico) => {
      if (!dlg.open) return;
      dlg.close();
      palco.innerHTML = "";
      if (!viaHistorico && history.state && history.state.ampliado) history.back();
    };
    dlg.addEventListener("close", () => lb.origem && lb.origem.focus({ preventScroll: true }));
    dlg.querySelector(".fechar").addEventListener("click", () => fechar(false));
    dlg.querySelector(".ant").addEventListener("click", () => mostrar(lb.atual - 1));
    dlg.querySelector(".prox").addEventListener("click", () => mostrar(lb.atual + 1));
    dlg.addEventListener("cancel", (e) => { e.preventDefault(); fechar(false); });
    palco.addEventListener("click", (e) => { if (e.target === palco && !palco.classList.contains("ampliado")) fechar(false); });
    document.addEventListener("keydown", (e) => {
      if (!dlg.open || lb.itens.length < 2) return;
      if (e.key === "ArrowRight") mostrar(lb.atual + 1);
      if (e.key === "ArrowLeft") mostrar(lb.atual - 1);
    });
    window.addEventListener("popstate", () => fechar(true));
    let x0 = null;
    dlg.addEventListener("touchstart", (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    dlg.addEventListener("touchend", (e) => {
      // com a imagem aproximada (ou com zoom de pinça), arrastar percorre a imagem em vez de trocar de item
      if (palco.classList.contains("ampliado") || (window.visualViewport && visualViewport.scale > 1.05)) { x0 = null; return; }
      if (x0 === null || lb.itens.length < 2) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostrar(lb.atual + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    window.abrirVisualizador = (itens, n, origem) => {
      lb = { itens, atual: 0, origem };
      mostrar(n || 0);
      dlg.showModal();
      history.pushState({ ampliado: true }, "");
    };
  }

  /* ---------- Fotografia ---------- */
  if (pagina === "fotografia") {
    const ficha = document.querySelector("[data-ficha]");
    if (ficha) ficha.textContent = P.fotografia.ficha;
    const src = (f, p) => `assets/img/fotos/${f.arquivo}${p ? "-p" : ""}.jpg`;
    const legenda = (f) => [f.lugar, f.data, f.filme].filter(Boolean).join(" · ");
    const medidas = {};
    const medir = (f) =>
      medidas[f.arquivo] ? Promise.resolve({ ...f, ...medidas[f.arquivo] }) : new Promise((ok) => {
        const im = new Image();
        im.onload = () => { medidas[f.arquivo] = { w: im.naturalWidth, h: im.naturalHeight }; ok({ ...f, ...medidas[f.arquivo] }); };
        im.onerror = () => ok({ ...f, w: 3, h: 2 });
        im.src = src(f, true);
      });
    const gal = document.getElementById("galeria");
    let lista = [];
    const ajustaUnidade = window.ajustaUnidadeGaleria = () => {
      if (gal.classList.contains("livre")) gal.style.setProperty("--u", gal.clientWidth + "px");
    };
    new ResizeObserver(ajustaUnidade).observe(gal);
    let larguraAnterior = innerWidth;
    addEventListener("resize", () => {
      // troca entre layout de desktop e de celular ao cruzar 900px
      if ((larguraAnterior <= 900) !== (innerWidth <= 900)) window.renderFotografia();
      larguraAnterior = innerWidth;
    });
    window.renderFotografia = () => {
      const fotos = ordena(P.fotografia.fotos.filter(vis), "fotos", (f) => f.arquivo);
      return Promise.all(fotos.map(medir)).then((l) => {
        lista = l;
        // ---- Composição livre (AJ().composicao.desktop / .mobile) ----
        // Cada foto: { x, y, w, h } em frações da largura da galeria (escala com a tela), recorte: true/false.
        const celular = !!window.__previaCelular || matchMedia("(max-width: 900px)").matches;
        const C = AJ().composicao || {};
        const L = celular ? (C.mobile || null) : (C.desktop || null);
        gal.classList.toggle("previa-celular", !!window.__previaCelular);
        if (L && L.itens && Object.keys(L.itens).length) {
          renderLivre(L);
          return;
        }
        gal.classList.remove("livre");
        gal.style.removeProperty("--u");
        gal.style.height = "";
        if (celular && C.desktop && C.desktop.itens) {
          // celular sem composição própria: mesma sequência da composição do desktop (de cima para baixo), uma foto por vez
          const pos = C.desktop.itens;
          lista.sort((a, b) => ((pos[a.arquivo] || {}).y ?? 99) - ((pos[b.arquivo] || {}).y ?? 99) || ((pos[a.arquivo] || {}).x ?? 0) - ((pos[b.arquivo] || {}).x ?? 0));
          window.__fotosEmOrdem = lista.map((f) => f.arquivo);
          gal.innerHTML = lista.map((f, idx) => `<div class="linha grande paisagem">${figura(idx, "")}</div>`).join("");
          if (window.aplicarAjustesDOM) window.aplicarAjustesDOM();
          return;
        }
        // Composição: AJ().galeria[id] = { junto: true (fica ao lado da próxima), larg: % quando sozinha, peso: espaço no par }
        const comp = window.composicaoGaleria = (window.composicaoGaleria0 = () => {
          const salvo = AJ().galeria || {};
          if (Object.keys(salvo).length) return salvo;
          // padrão: alterna uma grande e um par
          const c = {}; let grande = true;
          for (let i = 0; i < lista.length; i++) {
            if (!grande && i < lista.length - 1) { c[lista[i].arquivo] = { junto: true }; i++; }
            grande = !grande;
          }
          return c;
        })();
        const linhas = [];
        for (let i = 0; i < lista.length; i++) {
          const g = comp[lista[i].arquivo] || {};
          if (g.junto && i < lista.length - 1) { linhas.push([i, i + 1]); i++; }
          else linhas.push([i]);
        }
        function renderLivre(L) {
          const itens = L.itens;
          const ids = lista.map((f) => f.arquivo).filter((id) => itens[id]);
          // ordem de leitura (para o visualizador e leitores de tela): de cima para baixo, da esquerda para a direita
          ids.sort((a, b) => itens[a].y - itens[b].y || itens[a].x - itens[b].x);
          lista = ids.map((id) => lista.find((f) => f.arquivo === id));
          window.__fotosEmOrdem = ids;
          const fundo = Math.max(...ids.map((id) => itens[id].y + itens[id].h), 0.2);
          gal.classList.add("livre");
          gal.style.setProperty("--fundo", fundo);
          gal.innerHTML = lista.map((f, idx) => {
            const it = itens[f.arquivo];
            return `<div class="item-livre" data-livre="${f.arquivo}" style="--x:${it.x};--y:${it.y};--w:${it.w};--h:${it.h}">${figura(idx, "", true)}</div>`;
          }).join("");
          ajustaUnidade();
          if (window.aplicarAjustesDOM) window.aplicarAjustesDOM();
        }
        function figura(idx, estilo, livre) {
          const f = lista[idx];
          const leg = legenda(f);
          return `<figure style="${estilo}" data-foto="${f.arquivo}">
            <button type="button" data-i="${idx}" aria-label="Ampliar foto ${idx + 1} de ${lista.length}">
              <span class="quadro-foto"><img src="${src(f, true)}" width="${f.w}" height="${f.h}" loading="${idx < 3 ? "eager" : "lazy"}" data-enquadrar="foto.${f.arquivo}" alt="Fotografia analógica ${idx + 1}${leg ? ", " + esc(leg) : ""}"></span>
            </button>
            ${leg && !livre ? `<figcaption>${esc(leg)}</figcaption>` : ""}
          </figure>`;
        }
        const fig = (idx, flex) => {
          const f = lista[idx];
          const leg = legenda(f);
          const g = comp[f.arquivo] || {};
          const estilo = flex ? `flex:${((f.w / f.h) * (g.peso || 1)).toFixed(3)} 1 0` : (g.larg ? `width:${g.larg}%` : "");
          return `<figure style="${estilo}" data-foto="${f.arquivo}">
            <button type="button" data-i="${idx}" aria-label="Ampliar foto ${idx + 1} de ${lista.length}">
              <span class="quadro-foto"><img src="${src(f, true)}" width="${f.w}" height="${f.h}" loading="${idx < 3 ? "eager" : "lazy"}" data-enquadrar="foto.${f.arquivo}" alt="Fotografia analógica ${idx + 1}${leg ? ", " + esc(leg) : ""}"></span>
            </button>
            ${leg ? `<figcaption>${esc(leg)}</figcaption>` : ""}
          </figure>`;
        };
        gal.innerHTML = linhas
          .map((l) => (l.length === 1
            ? `<div class="linha grande ${lista[l[0]].w >= lista[l[0]].h ? "paisagem" : "retrato"}${(comp[lista[l[0]].arquivo] || {}).larg ? " com-largura" : ""}">${fig(l[0], false)}</div>`
            : `<div class="linha par">${fig(l[0], true)}${fig(l[1], true)}</div>`))
          .join("");
        if (window.aplicarAjustesDOM) window.aplicarAjustesDOM();
      });
    };
    window.renderFotografia();
    gal.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]");
      if (!b || !window.abrirVisualizador) return;
      const itens = lista.map((f, n) => ({ tipo: "imagem", src: src(f, false), alt: `Fotografia analógica ${n + 1}`, legenda: legenda(f) || P.fotografia.ficha }));
      if (document.body.classList.contains("ed-ativo")) return;
      window.abrirVisualizador(itens, Number(b.dataset.i), b);
    });
  }

  /* ---------- Trabalhos ---------- */
  // Clientes: cada um tem um id fixo; as mídias editadas ficam em AJ.midias["case:<id>"].
  // Internamente as vitrines usam o índice do cliente na lista (ci).
  const socialBase = () => P.trabalhos.find((t) => t.cases);
  const chaveCase = window.chaveCase = (ci) => `case:${((socialBase() || {}).cases || [])[ci]?.id ?? ci}`;
  const ordemClientes = window.ordemClientes = (n) => {
    const cases = (socialBase() || {}).cases || [];
    const o = ((AJ().ordem && AJ().ordem.clientes) || []).map((id) => cases.findIndex((c) => c.id === id)).filter((i) => i >= 0 && i < n);
    const base = Array.from({ length: n }, (_, i) => i);
    return o.concat(base.filter((i) => !o.includes(i)));
  };
  window.reordenarClientes = () => {
    const secoes = [...document.querySelectorAll(".case[data-case]")];
    if (!secoes.length) return;
    const pai = secoes[0].parentElement;
    ordemClientes(secoes.length).forEach((ci) => pai.appendChild(document.querySelector(`.case[data-case="${ci}"]`)));
  };
  window.pecasDoCase = (ci) => {
    const soc = socialBase();
    const m = AJ().midias && AJ().midias[chaveCase(ci)];
    return m || (soc ? soc.cases[ci].pecas : []);
  };
  const capaDaPeca = (p) => p.capa || (p.tipo === "carrossel" ? (p.slides || [])[0] : p.src) || "";

  // Projetos: base de conteudo.js + o que a prévia salvou (AJ.projetos[id] substitui campos;
  // projetos novos têm novo: true). A ordem fica em AJ.ordem.projetos.
  const projetosTodos = window.projetosTrabalhos = (todos) => {
    const ov = AJ().projetos || {};
    let lista = P.trabalhos.map((t) => (ov[t.id] ? Object.assign({}, t, ov[t.id]) : t));
    Object.values(ov).forEach((o) => { if (o && o.novo && !lista.some((t) => t.id === o.id)) lista.push(Object.assign({ tipo: "projeto", confirmado: true }, o)); });
    lista = lista.filter((t) => !t.removido);
    lista = ordena(lista, "projetos", (t) => t.id);
    return todos ? lista : lista.filter(vis);
  };
  const temPagina = (t) => t.tipo === "projeto" && !t.emBreve && !!t.pagina;
  const srcDe = (chave, orig) => (AJ().capas && AJ().capas[chave]) || orig;
  const linkProjeto = (t) => `projeto.html?p=${encodeURIComponent(t.id)}`;
  // o texto base vai no HTML; o texto editado entra por aplicarAjustesDOM (assim "voltar ao original" funciona)
  const textoDe = (chave, orig) => esc(orig);
  const proporcao = (w, h) => (w && h ? `--ar:${w} / ${h}` : "");
  /* Componente "selo Em breve": desenho aprovado (borda, inclinação de 4°, mono em caixa alta), definido em
     .selo-breve no estilo.css. Aparece em qualquer projeto com a situação "Em breve" (emBreve: true). */
  const seloBreve = window.seloBreve = (texto) => `<span class="selo-breve">${esc(texto || "Em breve")}</span>`;

  // imagem editável: moldura na proporção original; troca, tamanho, formato, zoom e posição pela prévia
  const imagemEditavel = (chave, im, cls, ampliar) => `
    <figure class="${cls}" data-tamanho data-controles="tam" style="margin:0">
      ${ampliar ? `<button type="button" class="ampliar-case" aria-label="Ampliar: ${esc(im.alt)}">` : ""}
        <span class="quadro-int" style="${proporcao(im.w, im.h)}"><img src="${esc(srcDe(chave, im.src))}" alt="${esc(im.alt || "")}"${im.w ? ` width="${im.w}" height="${im.h}"` : ""} loading="lazy" data-capa="${esc(im.src)}" data-capa-chave="${chave}" data-enquadrar="${chave}"></span>
      ${ampliar ? "</button>" : ""}
      ${im.legenda != null ? `<figcaption data-editavel="${chave}.legenda">${esc(im.legenda)}</figcaption>` : ""}
    </figure>`;

  const ligarAmpliar = (raiz) => raiz.querySelectorAll(".ampliar-case").forEach((b) => b.addEventListener("click", () => {
    if (document.body.classList.contains("ed-ativo") || !window.abrirVisualizador) return;
    const todas = [...raiz.querySelectorAll(".ampliar-case img")];
    const itens = todas.map((img) => ({ tipo: "imagem", src: img.getAttribute("src"), alt: img.alt, legenda: img.alt }));
    window.abrirVisualizador(itens, todas.indexOf(b.querySelector("img")), b);
  }));

  // slides: ampliar abre o visualizador com a versão grande (toque/clique na imagem aproxima para ler)
  const ligarSlides = (raiz) => raiz.querySelectorAll(".ampliar-slide").forEach((b) => b.addEventListener("click", () => {
    if (document.body.classList.contains("ed-ativo") || !window.abrirVisualizador) return;
    const todos = [...raiz.querySelectorAll(".ampliar-slide")];
    const itens = todos.map((x) => {
      const img = x.querySelector("img");
      const trocada = img.getAttribute("src") !== img.dataset.capa; // imagem trocada no editor: usa a nova
      return { tipo: "imagem", src: trocada ? img.getAttribute("src") : x.dataset.grande, alt: img.alt, legenda: img.alt, zoom: true };
    });
    window.abrirVisualizador(itens, todos.indexOf(b), b);
  }));

  // carrossel no celular: setas, deslizar (rolagem com encaixe), teclado e indicador de posição
  const ligarInsta = (raiz) => raiz.querySelectorAll(".pp-insta").forEach((fig) => {
    const trilho = fig.querySelector(".insta-trilho");
    if (!trilho) return;
    const n = trilho.children.length;
    const ant = fig.querySelector(".insta-seta.ant"), prox = fig.querySelector(".insta-seta.prox");
    const cont = fig.querySelector(".insta-contador"), pontos = [...fig.querySelectorAll(".insta-pontos i")];
    // pos = peça de destino (as setas contam a partir dela, mesmo com a rolagem ainda em andamento)
    let pos = 0, indo = 0;
    const naTela = () => Math.round(trilho.scrollLeft / Math.max(1, trilho.clientWidth));
    const marcar = (i) => {
      if (cont) cont.textContent = `${i + 1}/${n}`;
      pontos.forEach((p, k) => p.classList.toggle("atual", k === i));
      if (ant) ant.hidden = i <= 0;
      if (prox) prox.hidden = i >= n - 1;
    };
    const ir = (i) => {
      pos = Math.max(0, Math.min(n - 1, i));
      marcar(pos);
      clearTimeout(indo); indo = setTimeout(() => { indo = 0; }, 900);
      trilho.scrollTo({ left: pos * trilho.clientWidth, behavior: reduz ? "auto" : "smooth" });
    };
    if (ant) ant.addEventListener("click", () => ir(pos - 1));
    if (prox) prox.addEventListener("click", () => ir(pos + 1));
    trilho.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); ir(pos + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); ir(pos - 1); }
    });
    // deslizar com o dedo (ou rolar): acompanha a peça que ficou na tela
    let espera = 0;
    trilho.addEventListener("scroll", () => {
      if (indo) return;
      cancelAnimationFrame(espera);
      espera = requestAnimationFrame(() => { pos = naTela(); marcar(pos); });
    }, { passive: true });
    addEventListener("resize", () => { trilho.scrollLeft = pos * trilho.clientWidth; });
    marcar(0);
  });

  if (pagina === "trabalhos") {
    const iconeTipo = (p) =>
      p.tipo === "video" ? '<span class="play" aria-hidden="true"></span>'
      : p.tipo === "carrossel" ? `<span class="paginas" aria-hidden="true">1/${(p.slides || []).length}</span>` : "";
    const rotulo = (p) => (p.tipo === "video" ? "Assistir" : p.tipo === "carrossel" ? `Abrir carrossel (${(p.slides || []).length} páginas)` : "Ampliar");

    const social = (t) => `
      <article class="projeto social" id="${t.id}" data-projeto="${esc(t.id)}">
        <div class="topo">
          <div class="mosaico pilha" role="group" aria-label="Capas em destaque: toque para girar">${t.mosaico.map((s, i) => `<button type="button" class="pilha-item" data-pos="${[0, 1, 2][i]}" aria-label="Capa ${i + 1}"><span class="pilha-foto"><img src="${esc(s)}" alt="" data-capa="${esc(s)}" data-capa-chave="trabalhos.pilha.${i + 1}" data-enquadrar="trabalhos.pilha.${i + 1}"></span></button>`).join("")}</div>
          <div>
            <p class="papel">${esc(t.papel)}${carimbo(t)}</p>
            <div class="intro">${t.texto.map((p, i) => `<p data-editavel="trabalhos.social.${i}">${esc(p)}</p>`).join("")}</div>
          </div>
        </div>
        ${ordemClientes(t.cases.length).map((ci) => [t.cases[ci], ci]).map(([c, ci]) => `
          <section class="case" aria-labelledby="case-${ci}" data-case="${ci}" data-cliente="${esc(c.id)}">
            <header>
              <div>
                <h3 id="case-${ci}">${esc(c.cliente)}</h3>
                <p>${esc(c.descricao)}</p>
              </div>
              <div class="carrossel-ctrl">
                <button type="button" data-dir="-1" aria-label="Voltar na vitrine de ${esc(c.cliente)}">←</button>
                <button type="button" data-dir="1" aria-label="Avançar na vitrine de ${esc(c.cliente)}">→</button>
              </div>
            </header>
            <ul class="carrossel" tabindex="0" aria-label="Trabalhos para ${esc(c.cliente)}"></ul>
          </section>`).join("")}
      </article>`;

    // card da seleção: capa grande à esquerda; título, resumo, botão e imagem de apoio à direita
    const card = (t) => {
      const k = `trabalhos.${t.id}`;
      const pag = temPagina(t);
      const capa = `<span class="quadro-int" style="${proporcao(t.capaW, t.capaH)}"><img src="${esc(srcDe(`capa.${t.id}`, t.capa))}" alt="${esc(t.capaAlt || `Capa do projeto ${t.titulo}`)}"${t.capaW ? ` width="${t.capaW}" height="${t.capaH}"` : ""} loading="lazy" data-capa="${esc(t.capa)}" data-capa-chave="capa.${t.id}" data-enquadrar="capa.${t.id}"></span>`;
      return `
      <article class="card-projeto${t.emBreve ? " em-breve" : ""}${t.capa2 ? " com-apoio" : ""}" id="${esc(t.id)}" data-projeto="${esc(t.id)}">
        <div class="cp-capa" data-tamanho data-controles="tam">
          ${pag ? `<a href="${linkProjeto(t)}" class="cp-capa-link" tabindex="-1" aria-hidden="true">${capa}</a>` : capa}
          ${t.emBreve ? seloBreve() : ""}
        </div>
        <div class="cp-texto">
          <h3 data-editavel="${k}.titulo">${textoDe(`${k}.titulo`, t.titulo)}</h3>
          <p class="resumo" data-editavel="${k}.resumo">${textoDe(`${k}.resumo`, t.resumo)}</p>
          <p class="papel cp-info"><span data-editavel="${k}.papel">${textoDe(`${k}.papel`, t.papel)}</span>${t.nota ? `<span aria-hidden="true"> · </span><span class="nota" data-editavel="${k}.nota">${textoDe(`${k}.nota`, t.nota)}</span>` : ""}${carimbo(t)}</p>
          ${pag ? `<a class="botao-projeto" href="${linkProjeto(t)}"><span data-editavel="${k}.botao">${textoDe(`${k}.botao`, t.botao || "Ver projeto completo")}</span> <span aria-hidden="true">→</span></a>` : ""}
          ${t.capa2 ? imagemEditavel(`capa2.${t.id}`, t.capa2, "cp-apoio", true) : ""}
        </div>
      </article>`;
    };

    window.renderTrabalhos = () => {
    const lista = projetosTodos();
    const grupos = P.gruposTrabalhos || [{ id: "", titulo: "" }];
    document.getElementById("projetos").innerHTML = grupos.map((g) => {
      const itens = lista.filter((t) => (t.grupo || "") === g.id);
      if (!itens.length) return "";
      return `
      <section class="grupo-trabalhos" id="grupo-${g.id}" data-grupo="${g.id}" aria-labelledby="titulo-grupo-${g.id}">
        <h2 class="titulo-grupo" id="titulo-grupo-${g.id}" data-editavel="trabalhos.grupo.${g.id}">${esc(g.titulo)}</h2>
        ${itens.map((t) => (t.tipo === "social" ? social(t) : card(t))).join("")}
      </section>`;
    }).join("");

    // vitrine de cada cliente: redesenha na hora quando a prévia muda as mídias
    window.renderVitrine = (ci) => {
      const ul = document.querySelector(`.case[data-case="${ci}"] .carrossel`);
      if (!ul) return;
      ul.innerHTML = window.pecasDoCase(ci).map((p, pi) => `
        <li data-id="${esc(p.id)}" class="peca-${esc(p.tipo)}${p.capaAnimada ? " peca-animada" : ""}"><figure><button type="button" data-case="${ci}" data-i="${pi}" aria-label="${rotulo(p)}: ${esc(p.alt)}">
          <span class="quadro-peca"><img src="${esc(capaDaPeca(p))}" alt="${esc(p.alt)}" loading="lazy"${p.tipo === "video" ? ` data-enquadrar="peca.${esc(p.id)}"` : ""}>${p.capaAnimada ? `<video class="capa-animada" muted loop playsinline disablepictureinpicture preload="none" aria-hidden="true" tabindex="-1" data-src="${esc(p.capaAnimada)}"></video>` : ""}</span>${iconeTipo(p)}
        </button></figure></li>`).join("");
      ul.dispatchEvent(new Event("scroll"));
      if (window.aplicarAjustesDOM) window.aplicarAjustesDOM();
      if (window.ligarCapasAnimadas) window.ligarCapasAnimadas(ul);
    };

    // capas animadas das vitrines: tocam em loop, sem som, só enquanto aparecem na tela.
    // Com movimento reduzido (ou se o vídeo falhar) fica o quadro estático por baixo.
    const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
    const vigia = "IntersectionObserver" in window ? new IntersectionObserver((ents) => ents.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting && !semMovimento.matches) {
        if (!v.getAttribute("src")) { v.src = v.dataset.src; }
        const t = v.play(); if (t && t.catch) t.catch(() => {});
      } else if (!v.paused) v.pause();
    }), { threshold: 0.25 }) : null;
    window.ligarCapasAnimadas = (raiz) => (raiz || document).querySelectorAll("video.capa-animada:not([data-ligada])").forEach((v) => {
      v.dataset.ligada = "1";
      v.addEventListener("error", () => v.remove());
      v.addEventListener("playing", () => v.classList.add("tocando"));
      if (vigia) vigia.observe(v);
    });
    semMovimento.addEventListener?.("change", () => { if (semMovimento.matches) document.querySelectorAll("video.capa-animada").forEach((v) => v.pause()); });
    document.querySelectorAll(".case").forEach((sec) => {
      const ci = Number(sec.dataset.case);
      window.renderVitrine(ci);
      const trilho = sec.querySelector(".carrossel");
      const [ant, prox] = sec.querySelectorAll(".carrossel-ctrl button");
      const atualiza = () => {
        ant.disabled = trilho.scrollLeft < 8;
        prox.disabled = trilho.scrollLeft + trilho.clientWidth > trilho.scrollWidth - 8;
      };
      sec.querySelectorAll(".carrossel-ctrl button").forEach((b) =>
        b.addEventListener("click", () => trilho.scrollBy({ left: Number(b.dataset.dir) * trilho.clientWidth * 0.8, behavior: reduz ? "auto" : "smooth" })));
      trilho.addEventListener("scroll", atualiza, { passive: true });
      addEventListener("resize", atualiza);
      setTimeout(atualiza, 300);
      // abrir uma peça: carrossel -> só os slides daquele post; vídeo -> player; imagem -> ela
      trilho.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-i]");
        if (!b || !window.abrirVisualizador || document.body.classList.contains("ed-ativo")) return;
        const p = window.pecasDoCase(ci)[Number(b.dataset.i)];
        const cliente = socialBase().cases[ci].cliente;
        const legenda = `${cliente} · ${p.alt}`;
        const itens = p.tipo === "carrossel"
          ? (p.slides || []).map((s, k) => ({ tipo: "imagem", src: s, alt: `${p.alt}, página ${k + 1}`, legenda }))
          : [{ tipo: p.tipo === "video" ? "video" : "imagem", src: p.src, capa: p.capa, alt: p.alt, legenda }];
        window.abrirVisualizador(itens, 0, b);
      });
    });

    // pilha de capas: lateral vem para a frente; a da frente faz a pilha avançar
    document.querySelectorAll(".pilha").forEach((pilha) => {
      pilha.addEventListener("click", (e) => {
        const item = e.target.closest(".pilha-item");
        if (!item || document.body.classList.contains("ed-ativo")) return;
        const itens = [...pilha.querySelectorAll(".pilha-item")];
        const frente = itens.find((x) => x.dataset.pos === "1");
        if (item === frente) {
          const prox = { 0: "2", 1: "0", 2: "1" };
          itens.forEach((x) => { x.dataset.pos = prox[x.dataset.pos]; });
        } else {
          const p = item.dataset.pos;
          item.dataset.pos = "1";
          frente.dataset.pos = p;
        }
      });
    });

    document.querySelectorAll(".card-projeto").forEach(ligarAmpliar);
    if (window.aplicarAjustesDOM) window.aplicarAjustesDOM();
    document.querySelectorAll(".card-projeto.com-apoio").forEach((c) => observaApoio.observe(c));
    ajustarApoio();
    };

    // card com imagem de apoio (Ollie): se o texto ficar mais alto que a capa, a imagem de apoio
    // diminui só o necessário para a base dela continuar alinhada à base da capa
    const ajustarApoio = () => document.querySelectorAll(".card-projeto.com-apoio").forEach((c) => {
      const capa = c.querySelector(".cp-capa"), apoio = c.querySelector(".cp-apoio");
      if (!capa || !apoio) return;
      apoio.style.maxWidth = "";
      if (matchMedia("(max-width: 900px)").matches) return;
      for (let i = 0; i < 3; i++) {
        const sobra = apoio.getBoundingClientRect().bottom - capa.getBoundingClientRect().bottom;
        if (sobra < 1) break;
        const r = apoio.getBoundingClientRect();
        apoio.style.maxWidth = `${Math.max(apoio.parentElement.clientWidth * 0.6, r.width * (1 - sobra / Math.max(1, r.height - 24)))}px`;
      }
    });
    let esperaApoio = 0;
    const observaApoio = new ResizeObserver(() => { cancelAnimationFrame(esperaApoio); esperaApoio = requestAnimationFrame(ajustarApoio); });
    window.renderTrabalhos();

    // índice da página: rolagem suave até o grupo (sem animação se a pessoa prefere menos movimento)
    document.querySelectorAll(".indice-folha a[href^='#']").forEach((a) => a.addEventListener("click", (e) => {
      if (document.body.classList.contains("ed-ativo")) return;
      const alvo = document.getElementById(a.getAttribute("href").slice(1));
      if (!alvo) return;
      e.preventDefault();
      alvo.scrollIntoView({ behavior: reduz ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", a.getAttribute("href"));
      alvo.setAttribute("tabindex", "-1");
      alvo.focus({ preventScroll: true });
    }));
  }

  /* ---------- Página completa de um projeto (projeto.html?p=<id>) ---------- */
  // tela de celular + os textos (e imagens "junto") que vêm antes dela formam um par lado a lado;
  // "celular-esquerda" põe o celular à esquerda. No celular, o par vira uma coluna: textos e depois a tela.
  const agrupar = (blocos, bloco) => {
    const out = [];
    blocos.forEach((b) => {
      if (b.tipo === "imagem" && String(b.largura).startsWith("celular")) {
        let j = out.length;
        while (j > 0 && (out[j - 1].b.tipo === "texto" || (out[j - 1].b.tipo === "imagem" && out[j - 1].b.largura === "junto"))) j--;
        if (j < out.length) {
          const itens = out.splice(j);
          const comImagem = itens.some((x) => x.b.tipo === "imagem");
          const esq = b.largura === "celular-esquerda";
          out.push({ b: { tipo: "par" }, html: `<div class="pp-par${esq ? " cel-esq" : ""}${comImagem ? " com-imagem" : ""}"><div class="pp-pilha">${itens.map((x) => x.html).join("")}</div>${bloco(b)}</div>` });
          return;
        }
      }
      out.push({ b, html: bloco(b) });
    });
    return out.map((x) => x.html).join("");
  };
  if (pagina === "projeto") window.renderProjeto = () => {
    const id = new URLSearchParams(location.search).get("p") || "";
    const raiz = document.getElementById("projeto-pagina");
    const t = projetosTodos(window.RASCUNHO).find((x) => x.id === id);
    const voltar = `<a class="botao-voltar" href="trabalhos.html${t ? "#" + encodeURIComponent(t.id) : ""}"><span aria-hidden="true">←</span> Voltar a Trabalhos</a>`;
    if (!t || !temPagina(t)) {
      raiz.innerHTML = `<header class="cabeca"><div><h1>Projeto não encontrado</h1><p class="sub">Este projeto não tem uma página publicada.</p></div></header><div class="pp-fim">${voltar}</div>`;
    } else {
      const k = `trabalhos.${t.id}`;
      const titulo = (t.titulo || "").replace(/<[^>]*>/g, "");
      document.title = `${(AJ().textos || {})[`${k}.titulo`] ? String(AJ().textos[`${k}.titulo`]).replace(/<[^>]*>/g, "") : titulo} · Beatriz Chianello`;
      const link = t.link && t.link.url ? `<a class="botao-projeto externo" href="${esc(t.link.url)}" target="_blank" rel="noopener" data-link-projeto>${esc(t.link.rotulo || "Visitar site")} <span aria-hidden="true">↗</span><span class="sr"> (abre em nova aba)</span></a>` : "";
      const bloco = (b) => {
        const kb = `${k}.b.${b.id}`;
        if (b.tipo === "secao") return `<h2 class="pp-secao" data-bloco="${esc(b.id)}" data-editavel="${kb}.titulo">${textoDe(`${kb}.titulo`, b.titulo)}</h2>`;
        if (b.tipo === "citacao") return `<blockquote class="pp-citacao larg-${esc(b.largura || "metade")}" data-bloco="${esc(b.id)}">${b.titulo ? `<p class="rotulo" data-editavel="${kb}.titulo">${textoDe(`${kb}.titulo`, b.titulo)}</p>` : ""}<p data-editavel="${kb}.texto">${textoDe(`${kb}.texto`, b.texto)}</p></blockquote>`;
        if (b.tipo === "legenda") return `<p class="pp-legenda" data-bloco="${esc(b.id)}" data-editavel="${kb}.texto">${textoDe(`${kb}.texto`, b.texto)}</p>`;
        if (b.tipo === "link" && b.arquivo) return `<p class="pp-link pp-baixar" data-bloco="${esc(b.id)}"><a class="link-texto" href="${esc(b.url || "#")}" download data-link-texto data-editavel="${kb}.texto">${textoDe(`${kb}.texto`, b.texto)}</a> <span aria-hidden="true">↓</span>${b.info ? ` <span class="pp-link-info">${esc(b.info)}</span>` : ""}</p>`;
        if (b.tipo === "link") return `<p class="pp-link" data-bloco="${esc(b.id)}"><a class="link-texto" href="${esc(b.url || "#")}" target="_blank" rel="noopener" data-link-texto data-editavel="${kb}.texto">${textoDe(`${kb}.texto`, b.texto)}</a> <span aria-hidden="true">↗</span><span class="sr"> (abre em nova aba)</span></p>`;
        // vídeo na página: capa, controles e tela cheia nativos; só toca quando o visitante pede (preload="none")
        if (b.tipo === "video") return `<figure class="pp-video larg-${esc(b.largura || "cheia")}" data-bloco="${esc(b.id)}" data-tamanho data-controles="tam" style="margin:0">
            <span class="pp-video-quadro" style="${proporcao(b.w, b.h)}"><video controls playsinline preload="none" poster="${esc(b.capa || "")}" aria-label="${esc(b.alt || "")}" data-video="${esc(kb)}"><source src="${esc(b.src)}" type="video/mp4"></video></span>
            ${b.legenda != null ? `<figcaption data-editavel="${kb}.legenda">${textoDe(`${kb}.legenda`, b.legenda)}</figcaption>` : ""}
          </figure>`;
        // slide de apresentação: imagem leve na página; a versão grande só carrega ao ampliar
        if (b.tipo === "slide") return `<figure class="pp-slide larg-${esc(b.largura || "cheia")}" data-bloco="${esc(b.id)}" data-tamanho data-controles="tam" style="margin:0">
            <button type="button" class="ampliar-slide" data-grande="${esc(b.grande || b.src)}" aria-label="Ampliar para ler: ${esc(b.alt || "")}">
              <span class="quadro-int" style="${proporcao(b.w, b.h)}"><img src="${esc(srcDe(kb, b.src))}" alt="${esc(b.alt || "")}"${b.w ? ` width="${b.w}" height="${b.h}"` : ""} loading="lazy" decoding="async" data-capa="${esc(b.src)}" data-capa-chave="${kb}" data-enquadrar="${kb}"></span>
            </button>
          </figure>`;
        // carrossel em mockup de celular (simulação da interface do Instagram, sem números de curtidas ou comentários)
        if (b.tipo === "insta") {
          const sl = b.slides || [];
          return `<figure class="pp-insta" data-bloco="${esc(b.id)}" style="margin:0">
            <div class="insta-cel" role="group" aria-roledescription="carrossel" aria-label="${esc(b.alt || "Carrossel para Instagram")}">
              <div class="insta-tela">
                <div class="insta-topo" aria-hidden="true">${b.avatar ? `<span class="insta-avatar com-foto"><img src="${esc(srcDe(`${kb}.avatar`, b.avatar))}" alt="" data-capa="${esc(b.avatar)}" data-capa-chave="${kb}.avatar"></span>` : `<span class="insta-avatar">${esc((b.perfil || "").split(/\s+/).map((p) => p[0] || "").join("").slice(0, 2))}</span>`}<span class="insta-nome">${esc(b.perfil || "")}</span><span class="insta-mais">•••</span></div>
                <div class="insta-palco">
                  <ul class="insta-trilho" tabindex="0" aria-label="Peças do carrossel">${sl.map((s, i) => `<li class="insta-slide" aria-roledescription="peça" aria-label="${i + 1} de ${sl.length}" data-slide="${esc(s.id)}"><img src="${esc(srcDe(`${kb}.s.${s.id}`, s.src))}" alt="${esc(s.alt || "")}"${s.w ? ` width="${s.w}" height="${s.h}"` : ""} loading="lazy" draggable="false" data-capa="${esc(s.src)}" data-capa-chave="${kb}.s.${esc(s.id)}"></li>`).join("")}</ul>
                  ${sl.length > 1 ? `<button type="button" class="insta-seta ant" aria-label="Peça anterior" hidden>‹</button><button type="button" class="insta-seta prox" aria-label="Próxima peça">›</button><span class="insta-contador" aria-live="polite">1/${sl.length}</span>` : ""}
                </div>
                <div class="insta-acoes" aria-hidden="true">
                  <span class="insta-icones"><svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg><svg viewBox="0 0 24 24"><path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.4L3.5 20.5l1.5-4.6a8.4 8.4 0 1 1 15.5-4.3z"/></svg><svg viewBox="0 0 24 24"><path d="M21 3.5 10.2 14.2M21 3.5l-6.7 17-4.1-6.3-6.7-4.1z"/></svg></span>
                  ${sl.length > 1 ? `<span class="insta-pontos">${sl.map((_, i) => `<i${i === 0 ? ' class="atual"' : ""}></i>`).join("")}</span>` : ""}
                  <svg class="insta-salvar" viewBox="0 0 24 24"><path d="M6 3.5h12v17l-6-4.6-6 4.6z"/></svg>
                </div>
              </div>
            </div>
            ${b.legenda ? `<figcaption data-editavel="${kb}.legenda">${textoDe(`${kb}.legenda`, b.legenda)}</figcaption>` : ""}
          </figure>`;
        }
        // transcrição do conteúdo (fechada por padrão; abre com um clique)
        if (b.tipo === "transcricao") return `<details class="pp-transcricao" data-bloco="${esc(b.id)}">
            <summary><span data-editavel="${kb}.titulo">${textoDe(`${kb}.titulo`, b.titulo || "Transcrição")}</span></summary>
            <div class="pp-transcricao-corpo">${(b.itens || []).map((it, i) => `<section><h3 data-editavel="${kb}.i${i}.titulo">${textoDe(`${kb}.i${i}.titulo`, it.titulo)}</h3><p data-editavel="${kb}.i${i}.texto">${textoDe(`${kb}.i${i}.texto`, it.texto)}</p></section>`).join("")}</div>
          </details>`;
        if (b.tipo === "imagem") return imagemEditavel(kb, b, `pp-img larg-${b.largura === "celular-esquerda" ? "celular" : (b.largura || "cheia")}`, true).replace("<figure ", `<figure data-bloco="${esc(b.id)}" `);
        return `<div class="pp-texto larg-${esc(b.largura || "dois-tercos")}" data-bloco="${esc(b.id)}">${b.titulo ? `<h3 data-editavel="${kb}.titulo">${textoDe(`${kb}.titulo`, b.titulo)}</h3>` : ""}<p data-editavel="${kb}.texto"${b.links && b.links.length ? ` data-links="${esc(JSON.stringify(b.links))}"` : ""}>${textoDe(`${kb}.texto`, b.texto)}</p></div>`;
      };
      const capaNaPagina = t.capaNaPagina !== false && t.capa && !(t.blocos || []).some((b) => b.src === t.capa);
      raiz.innerHTML = `
        <article class="pagina-projeto" data-projeto="${esc(t.id)}">
          <header class="pp-cabeca">
            <p class="papel"><span data-editavel="${k}.papel">${textoDe(`${k}.papel`, t.papel)}</span>${carimbo(t)}</p>
            <h1 data-editavel="${k}.titulo">${textoDe(`${k}.titulo`, t.titulo)}</h1>
            ${t.resumoPagina ? `<p class="pp-resumo" data-editavel="${k}.resumoPagina">${textoDe(`${k}.resumoPagina`, t.resumoPagina)}</p>` : `<p class="pp-resumo" data-editavel="${k}.resumo">${textoDe(`${k}.resumo`, t.resumo)}</p>`}
            ${link ? `<p class="pp-acoes">${link}</p>` : ""}
          </header>
          ${capaNaPagina ? imagemEditavel(`capa.${t.id}`, { src: t.capa, w: t.capaW, h: t.capaH, alt: t.capaAlt || "" }, "pp-img pp-capa larg-cheia", true) : ""}
          ${montarBlocos(t, bloco)}
          <footer class="pp-fim">${voltar}${link}</footer>
        </article>`;
      ligarAmpliar(raiz);
      ligarSlides(raiz);
      ligarInsta(raiz);
      marcarLids(raiz);
    }
    if (window.aplicarAjustesDOM) window.aplicarAjustesDOM();
    aplicarDiagramacao();
  };

  /* ---------- Diagramação manual das páginas de projeto ----------
     Salva em AJUSTES.layout (entra na versão publicada; não depende do editor):
       layout.estilos[estilo]           -> mudanças globais de um estilo de texto (Título, Subtítulo...)
       layout.paginas[id].desktop       -> { faixas: [seções], el: { idDoElemento: ajustes } }
       layout.paginas[id].mobile        -> { ordem: [ids dos blocos], el: { ... } }
     Sem layout salvo, a página continua na composição automática. Cada elemento tem um id fixo
     (data-lid): "b:<bloco>", "b:<bloco>:titulo", "b:<bloco>:texto", "b:<bloco>:legenda", "cab:titulo",
     "capa", "f:<seção>", "c:<coluna>", sem depender da posição na página. */
  const ehCel = window.ehCelularPagina = () => (window.__previaCelular != null ? !!window.__previaCelular : matchMedia("(max-width: 900px)").matches);
  const diagPagina = window.diagPagina = (id) => (((AJ().layout || {}).paginas || {})[id]) || {};
  const PRESETS = window.ESTILOS_TEXTO = {
    titulo: { nome: "Título", ff: "var(--serifa)", fw: 400, fs: "clamp(40px, 6vw, 76px)", fsCel: "40px", lh: 1, ls: "-.01em", tt: "none", cor: "var(--tinta)" },
    subtitulo: { nome: "Subtítulo", ff: "var(--serifa)", fw: 400, fs: "26px", fsCel: "24px", lh: 1.2, ls: "-.005em", tt: "none", cor: "var(--tinta)" },
    texto: { nome: "Texto", ff: "var(--texto)", fw: 400, fs: "17px", fsCel: "16.5px", lh: 1.7, ls: "0em", tt: "none", cor: "var(--tinta)" },
    destaque: { nome: "Destaque", ff: "var(--serifa)", fw: 400, fs: "clamp(19px, 1.7vw, 22px)", fsCel: "19px", lh: 1.5, ls: "0em", tt: "none", cor: "var(--tinta)" },
    citacao: { nome: "Citação", ff: "var(--serifa)", fw: 400, fs: "clamp(26px, 2.6vw, 34px)", fsCel: "26px", lh: 1.2, ls: "0em", tt: "none", cor: "var(--tinta)" },
    legenda: { nome: "Legenda", ff: "var(--mono)", fw: 400, fs: "12.5px", fsCel: "12.5px", lh: 1.5, ls: "0em", tt: "none", cor: "var(--tinta-3)" },
    rotulo: { nome: "Rótulo de seção", ff: "var(--mono)", fw: 500, fs: "13px", fsCel: "13px", lh: 1.3, ls: ".14em", tt: "uppercase", cor: "var(--tinta-2)" },
  };
  // estilo que o elemento já tem pelo CSS do site (é o que "alterar todos os subtítulos" alcança)
  const estiloNatural = window.estiloNatural = (el) => {
    if (el.matches(".pp-cabeca h1")) return "titulo";
    if (el.matches(".pp-texto > h3")) return "subtitulo";
    if (el.matches(".pp-resumo, .pp-texto.larg-abertura > p, .pp-texto.larg-destaque > p")) return "destaque";
    if (el.matches(".pp-texto > p")) return "texto";
    if (el.matches(".pp-citacao > p:last-child")) return "citacao";
    if (el.matches("figcaption, .pp-legenda")) return "legenda";
    if (el.matches(".pp-secao, .pp-citacao > .rotulo")) return "rotulo";
    return null;
  };
  // no celular, valem do computador só as escolhas de texto e o "oculto"; medidas e espaços são próprios
  const HERDA_CEL = ["oculto", "estilo", "fw", "ta", "ls", "lh", "cor"];
  const elDoDispositivo = window.elDoDispositivo = (L, cel) => {
    const d = (L.desktop && L.desktop.el) || {};
    if (!cel) return d;
    const m = (L.mobile && L.mobile.el) || {}, out = {};
    Object.keys(d).forEach((k) => { HERDA_CEL.forEach((p) => { if (d[k][p] != null) (out[k] = out[k] || {})[p] = d[k][p]; }); });
    Object.keys(m).forEach((k) => { out[k] = Object.assign({}, out[k], m[k]); });
    return out;
  };
  const textoTem = (b) => b && b.tipo !== "imagem";
  // ordem do celular: a escolhida para o celular; senão, a da composição do computador lida em coluna
  // (em cada seção, as colunas com texto vêm antes das só de imagem); senão, null = automática
  const ordemCelular = window.ordemCelular = (L, blocos) => {
    const ids = blocos.map((b) => b.id), tem = new Set(ids);
    let ordem = null;
    if (L.mobile && L.mobile.ordem) ordem = L.mobile.ordem.filter((id) => tem.has(id));
    else if (L.desktop && L.desktop.faixas && L.desktop.faixas.length) {
      const porId = new Map(blocos.map((b) => [b.id, b]));
      ordem = [];
      L.desktop.faixas.forEach((f) => {
        if (f.modo === "livre") {
          const it = f.itens || {};
          ordem.push(...[...(f.blocos || [])].sort((a, b) => ((it[a] || {}).y || 0) - ((it[b] || {}).y || 0) || ((it[a] || {}).x || 0) - ((it[b] || {}).x || 0)));
        } else {
          const cols = f.cols || [];
          const comTexto = cols.filter((c) => (c.blocos || []).some((id) => textoTem(porId.get(id))));
          [...comTexto, ...cols.filter((c) => !comTexto.includes(c))].forEach((c) => ordem.push(...(c.blocos || [])));
        }
      });
      ordem = ordem.filter((id) => tem.has(id));
    }
    if (!ordem) return null;
    const vistos = new Set(ordem);
    return ordem.concat(ids.filter((id) => !vistos.has(id)));
  };
  const montarBlocos = (t, bloco) => {
    const L = diagPagina(t.id), blocos = t.blocos || [];
    const porId = new Map(blocos.map((b) => [b.id, b]));
    if (ehCel()) {
      const ordem = ordemCelular(L, blocos);
      if (!ordem) return `<div class="pp-blocos">${agrupar(blocos, bloco)}</div>`;
      return `<div class="pp-blocos lay lay-cel">${ordem.map((id) => bloco(porId.get(id))).join("")}</div>`;
    }
    const F = L.desktop && L.desktop.faixas;
    if (!F || !F.length) return `<div class="pp-blocos">${agrupar(blocos, bloco)}</div>`;
    const usados = new Set();
    const pega = (id) => { if (!porId.has(id) || usados.has(id)) return ""; usados.add(id); return bloco(porId.get(id)); };
    const html = F.map((f) => {
      const st = [];
      if (f.mt != null) st.push(`margin-top:${f.mt}px`);
      if (f.pt) st.push(`padding-top:${f.pt}px`);
      if (f.pb) st.push(`padding-bottom:${f.pb}px`);
      if (f.largura && f.largura < 0.999) st.push(`width:${+(f.largura * 100).toFixed(2)}%`);
      if (f.esq) st.push(`margin-left:${+(f.esq * 100).toFixed(2)}%`);
      if (f.modo === "livre") {
        const it = f.itens || {};
        const itens = (f.blocos || []).map((id) => { const h = pega(id); if (!h) return ""; const p = it[id] || { x: 0, y: 0, w: 0.5 }; return `<div class="lay-item" data-item="${esc(id)}" style="--x:${p.x};--y:${p.y};--w:${p.w}">${h}</div>`; }).join("");
        st.push(`--pt:${f.pt || 0}px`);
        return `<div class="lay-faixa lay-livre" data-lid="f:${esc(f.id)}" data-faixa="${esc(f.id)}" style="${st.join(";")}">${itens}</div>`;
      }
      const cols = f.cols && f.cols.length ? f.cols : [{ id: f.id + "-1", fr: 1, blocos: [] }];
      st.push(`grid-template-columns:${cols.map((c) => `minmax(0, ${c.fr || 1}fr)`).join(" ")}`);
      st.push(`column-gap:${f.gap != null ? f.gap : 72}px`);
      st.push(`align-items:${f.alinhar || "start"}`);
      return `<div class="lay-faixa" data-lid="f:${esc(f.id)}" data-faixa="${esc(f.id)}" style="${st.join(";")}">${cols.map((c) =>
        `<div class="lay-col" data-lid="c:${esc(c.id)}" data-col="${esc(c.id)}" style="row-gap:${f.gapV != null ? f.gapV : 48}px${c.alinhar ? `;align-self:${c.alinhar}` : ""}">${(c.blocos || []).map(pega).join("")}</div>`).join("")}</div>`;
    }).join("");
    const resto = blocos.filter((b) => !usados.has(b.id));
    const extra = resto.length ? `<div class="lay-faixa" data-faixa="__resto" style="margin-top:48px"><div class="lay-col" style="row-gap:48px">${resto.map(bloco).join("")}</div></div>` : "";
    return `<div class="pp-blocos lay lay-desk">${html}${extra}</div>`;
  };
  // ids fixos dos elementos da página (seleção no editor e ajustes salvos)
  function marcarLids(raiz) {
    raiz.querySelectorAll("[data-bloco]").forEach((el) => {
      const id = el.dataset.bloco;
      el.dataset.lid = `b:${id}`;
      const tit = el.querySelector(":scope > h3, :scope > .rotulo");
      if (tit) tit.dataset.lid = `b:${id}:titulo`;
      const p = el.querySelector(':scope > p[data-editavel$=".texto"], :scope > a[data-editavel$=".texto"]');
      if (p) p.dataset.lid = `b:${id}:texto`;
      const fc = el.querySelector("figcaption");
      if (fc) fc.dataset.lid = `b:${id}:legenda`;
    });
    const cab = raiz.querySelector(".pp-cabeca");
    if (cab) {
      cab.dataset.lid = "cab";
      [[".papel", "cab:papel"], ["h1", "cab:titulo"], [".pp-resumo", "cab:resumo"], [".pp-acoes", "cab:botao"]].forEach(([s, l]) => { const x = cab.querySelector(s); if (x) x.dataset.lid = l; });
    }
    const capa = raiz.querySelector(".pp-capa");
    if (capa) capa.dataset.lid = "capa";
  }
  const PROPS = ["marginTop", "marginBottom", "marginLeft", "marginRight", "width", "maxWidth", "fontFamily", "fontWeight", "fontSize", "lineHeight", "letterSpacing", "textTransform", "color", "textAlign"];
  const aplicarDiagramacao = window.aplicarDiagramacao = () => {
    const art = document.querySelector(".pagina-projeto[data-projeto]");
    if (!art) return;
    const L = diagPagina(art.dataset.projeto), cel = ehCel();
    const EL = elDoDispositivo(L, cel), G = (AJ().layout || {}).estilos || {};
    art.querySelectorAll("[data-lay-aplicado]").forEach((x) => { PROPS.forEach((p) => { x.style[p] = ""; }); x.classList.remove("lay-oculto", "lay-oculto-ed"); delete x.dataset.layAplicado; });
    const marca = (x) => { x.dataset.layAplicado = ""; return x; };
    art.querySelectorAll("[data-lid]").forEach((x) => {
      const v = EL[x.dataset.lid] || {};
      const pre = v.estilo || estiloNatural(x);
      const g = (pre && G[pre]) || {};
      if (v.oculto) marca(x).classList.add(window.__layMostrarOcultos ? "lay-oculto-ed" : "lay-oculto");
      if (v.mt != null) marca(x).style.marginTop = v.mt + "px";
      if (v.mb != null) marca(x).style.marginBottom = v.mb + "px";
      if (v.w != null && !x.parentElement.classList.contains("lay-item")) { marca(x).style.width = v.w + "%"; x.style.maxWidth = "100%"; }
      if (v.alinhar) { marca(x); x.style.marginLeft = v.alinhar === "esq" ? "0" : "auto"; x.style.marginRight = v.alinhar === "dir" ? "0" : "auto"; }
      if (v.gapTit != null) { const t = x.querySelector(":scope > h3, :scope > .rotulo"); if (t) marca(t).style.marginBottom = v.gapTit + "px"; }
      // texto: estilo escolhido (se diferente do natural) + mudança global do estilo + ajuste só deste elemento
      const s = {};
      if (v.estilo && v.estilo !== estiloNatural(x) && PRESETS[v.estilo]) {
        const P0 = PRESETS[v.estilo];
        Object.assign(s, { fontFamily: P0.ff, fontWeight: P0.fw, fontSize: cel ? P0.fsCel : P0.fs, lineHeight: P0.lh, letterSpacing: P0.ls, textTransform: P0.tt, color: P0.cor });
      }
      const fsG = cel ? g.fsCel : g.fs, fsE = v.fs;
      if (fsG != null) s.fontSize = fsG + "px";
      if (fsE != null) s.fontSize = fsE + "px";
      [["lh", "lineHeight", ""], ["fw", "fontWeight", ""], ["ls", "letterSpacing", "em"], ["ta", "textAlign", ""], ["cor", "color", ""]].forEach(([k, p, u]) => {
        if (g[k] != null) s[p] = g[k] + u;
        if (v[k] != null) s[p] = v[k] + u;
      });
      if (Object.keys(s).length) { marca(x); Object.assign(x.style, s); }
    });
    ajustarLivres();
  };
  // seção livre: a altura acompanha os elementos (nada é cortado e a seção seguinte não é sobreposta)
  const ajustarLivres = window.ajustarLivres = () => document.querySelectorAll(".lay-livre").forEach((s) => {
    let h = 0;
    s.querySelectorAll(":scope > .lay-item").forEach((i) => { if (i.offsetParent !== null || getComputedStyle(i).display !== "none") h = Math.max(h, i.offsetTop + i.offsetHeight); });
    s.style.height = Math.ceil(h + (parseFloat(getComputedStyle(s).paddingBottom) || 0)) + "px";
  });
  const observaLivres = new ResizeObserver(() => requestAnimationFrame(ajustarLivres));
  new MutationObserver(() => document.querySelectorAll(".lay-livre > .lay-item").forEach((i) => observaLivres.observe(i))).observe(document.body, { childList: true, subtree: true });
  document.addEventListener("load", (e) => { if (e.target.tagName === "IMG" && e.target.closest(".lay-livre")) ajustarLivres(); }, true);
  // computador <-> celular: a página troca de composição quando passa de 900 px
  matchMedia("(max-width: 900px)").addEventListener("change", () => { if (pagina === "projeto" && window.__previaCelular == null && window.renderProjeto) window.renderProjeto(); });
  if (pagina === "projeto") window.renderProjeto();

  /* ---------- Ajustes de texto, enquadramento e capas (também na versão publicada) ---------- */
  window.aplicarAjustesDOM = function (aj) {
    aj = aj || AJ();
    document.querySelectorAll("[data-editavel]").forEach((el) => {
      if (el.dataset.original == null) el.dataset.original = el.innerHTML;
      const v = aj.textos && aj.textos[el.dataset.editavel];
      el.innerHTML = v != null ? v : el.dataset.original;
    });
    // links dentro do texto: o trecho indicado vira link (o texto continua editável como texto comum)
    document.querySelectorAll("[data-links]").forEach((el) => {
      let links = [];
      try { links = JSON.parse(el.dataset.links); } catch (_) {}
      links.forEach((l) => {
        if (!l || !l.texto || !l.url) return;
        const anda = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let n = anda.nextNode(); n; n = anda.nextNode()) {
          if (n.parentElement.closest("a")) continue;
          const i = n.data.indexOf(l.texto);
          if (i < 0) continue;
          const resto = n.splitText(i);
          resto.splitText(l.texto.length);
          const a = document.createElement("a");
          a.href = l.url; a.target = "_blank"; a.rel = "noopener";
          a.className = "link-texto"; a.dataset.linkTexto = "";
          a.setAttribute("aria-label", `${l.texto} (abre em nova aba)`);
          resto.replaceWith(a); a.appendChild(resto);
          break;
        }
      });
    });
    document.querySelectorAll("[data-enquadrar]").forEach((el) => {
      const e = aj.enquadrar && aj.enquadrar[el.dataset.enquadrar];
      el.style.objectPosition = e ? `${e.x}% ${e.y}%` : "";
      el.style.transform = e && e.zoom && e.zoom !== 1 ? `scale(${e.zoom})` : "";
      el.style.transformOrigin = e ? `${e.x}% ${e.y}%` : "";
      const quadro = el.closest("[data-tamanho]");
      if (quadro) {
        quadro.style.setProperty("--tam", e && e.tam ? e.tam : 1);
        quadro.style.setProperty("--prop", e && e.prop ? e.prop : "");
        quadro.style.setProperty("--acima", e && e.acima != null ? e.acima : "");
        if (!(e && e.prop)) quadro.style.removeProperty("--prop");
        if (!(e && e.acima != null)) quadro.style.removeProperty("--acima");
        // formato da moldura para qualquer imagem (a fachada da pasta usa --prop no CSS)
        if (!(quadro.dataset.controles || "").includes("prop")) {
          const moldura = el.parentElement;
          const p = e && e.prop;
          moldura.style.aspectRatio = p ? `1 / ${p}` : "";
          moldura.style.height = p ? "auto" : "";
          moldura.style.overflow = p ? "hidden" : "";
          el.style.width = p ? "100%" : "";
          el.style.height = p ? "100%" : "";
          el.style.aspectRatio = p ? "auto" : "";
        }
      }
    });
    document.querySelectorAll("img[data-capa]").forEach((img) => {
      const chave = img.dataset.capaChave || img.dataset.capa;
      const alvo = (aj.capas && aj.capas[chave]) || img.dataset.capa;
      if (img.getAttribute("src") !== alvo) img.setAttribute("src", alvo);
    });
    if (window.aplicarDiagramacao) window.aplicarDiagramacao();
  };
  window.aplicarAjustesDOM();

  /* ---------- Coraçõezinhos no hover/foco (como no Readymag) ---------- */
  if (!reduz) {
    const solta = (el) => {
      if (el._coracoes && Date.now() - el._coracoes < 700) return;
      el._coracoes = Date.now();
      const r = el.getBoundingClientRect();
      for (let i = 0; i < 3; i++) {
        const c = document.createElement("span");
        c.className = "coracao-voa";
        c.style.left = `${r.left + scrollX + r.width * (0.25 + 0.25 * i) - 7}px`;
        c.style.top = `${r.top + scrollY - 4}px`;
        c.style.setProperty("--dx", `${(i - 1) * 10}px`);
        c.style.setProperty("--rot", `${(i - 1) * 14}deg`);
        c.style.animationDelay = `${i * 90}ms`;
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 1300);
      }
    };
    document.querySelectorAll("[data-coracoes]").forEach((el) => {
      el.addEventListener("mouseenter", () => solta(el));
      el.addEventListener("focus", () => solta(el));
    });
  }
})();
