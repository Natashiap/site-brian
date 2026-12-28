// Modelos do site e a barra para trocar entre eles.
// A barra existe só no rascunho: quando o Brian escolher, fica um modelo e este arquivo sai.
{
  const BODONI = "Bodoni+Moda:opsz,wght@6..96,600";
  const FIGTREE = "Figtree:wght@400;500;600;700";

  // css: arquivos em ordem. img: pasta de cada grupo de desenhos (capa, cel, tira, publico, tema).
  const MODELOS = [
    { id: "azul", nome: "Azul", sobre: "Azul-marinho e verde-oliva, calmo e direto.", css: ["azul"], fontes: [FIGTREE, BODONI], img: { capa: "azul" } },
    { id: "verde", nome: "Verde", sobre: "Verde e dourado, com clima de fim de tarde.", css: ["verde"], fontes: [FIGTREE, BODONI], img: { capa: "verde" } },
    { id: "hq", nome: "HQ", sobre: "Quadrinho de verdade, com tirinhas e balões.", css: ["hq"], fontes: [FIGTREE, BODONI, "Bangers", "Comic+Neue:wght@700"], img: { capa: "hq", cel: "hq", tira: "hq", publico: "hq", tema: "hq" } },
    { id: "hq-leve", nome: "HQ leve", sobre: "O azul de sempre, com quadrinhos discretos.", css: ["azul", "tiras", "hq-leve"], fontes: [FIGTREE, BODONI], img: { capa: "azul", tira: "hq", publico: "hq" } },
    { id: "brian", nome: "Estilo Brian", sobre: "Escuro e dourado, como as artes do seu Instagram.", css: ["azul", "brian"], fontes: ["Montserrat:wght@400;500;600;700", "EB+Garamond:wght@500;600"], img: { capa: "brian", cel: "brian", tema: "hq" } },
    { id: "manga", nome: "Mangá", sobre: "Preto, branco e vermelho, com muita expressão.", css: ["hq", "palco", "manga"], fontes: [FIGTREE, BODONI, "Dela+Gothic+One", "Comic+Neue:wght@700"], img: { capa: "manga", cel: "manga", tira: "hq", publico: "hq", tema: "hq" } },
    { id: "jogo", nome: "Jogo", sobre: "Aventura em pixel art, com janelas de RPG.", css: ["azul", "tiras", "jogo"], fontes: ["Jersey+15", "VT323"], tipo: "png", img: { capa: "jogo", cel: "jogo", tira: "jogo", publico: "jogo", tema: "jogo" } },
    { id: "orbita", nome: "Órbita", sobre: "Pôster espacial: girar no mesmo lugar ou mudar a rota.", css: ["azul", "palco", "orbita"], fontes: ["Outfit:wght@400;500;600;700", "Righteous"], img: { capa: "orbita", cel: "orbita", publico: "orbita" } },
    { id: "disco", nome: "Disco", sobre: "Anos 70: o padrão é um disco riscado que repete.", css: ["azul", "palco", "disco"], fontes: ["DM+Sans:wght@400;500;600;700", "Shrikhand"], img: { capa: "disco", cel: "disco", publico: "disco" } },
    { id: "metro", nome: "Metrô", sobre: "Mapa de linhas: a terapia é a estação de baldeação.", css: ["azul", "palco", "metro"], fontes: ["Barlow:wght@400;500;600;700;800"], img: { capa: "metro", cel: "metro" } },
    { id: "navio", nome: "Navio", sobre: "Cordel e xilogravura, com o Navio de Teseu.", css: ["azul", "palco", "tiras", "navio"], fontes: ["Bitter:wght@400;500;600;700", "Alfa+Slab+One"], img: { capa: "navio", cel: "navio", tira: "hq", publico: "hq", tema: "hq" } },
    { id: "papel", nome: "Papel", sobre: "Camadas de papel recortado, colorido e leve.", css: ["azul", "palco", "papel"], fontes: ["Nunito:wght@400;500;600;700", "Fredoka:wght@500;600"], img: { capa: "papel", cel: "papel", publico: "papel" } },
  ];

  const parametros = new URLSearchParams(location.search);
  const mostraBarra = !document.currentScript.hasAttribute("data-sem-barra") && !parametros.has("limpo");
  const raiz = document.documentElement;
  let atual = MODELOS.find((m) => m.id === parametros.get("modelo")) || MODELOS[0];
  let alvo = atual; // último modelo pedido, mesmo que ainda esteja carregando
  let pedido = 0;

  const folhas = (m) => [
    `https://fonts.googleapis.com/css2?${m.fontes.map((f) => `family=${f}`).join("&")}&display=swap`,
    ...m.css.map((nome) => `css/${nome}.css`),
  ];

  // Primeira carga: escrito no <head> para a página já abrir com o visual certo
  document.write(folhas(atual).map((href) => `<link rel="stylesheet" data-modelo href="${href.replaceAll("&", "&amp;")}">`).join(""));
  if (mostraBarra) {
    document.write("<style>:root{--barra:56px}.topo{top:var(--barra)!important}html{scroll-padding-top:calc(84px + var(--barra))!important}</style>");
  }

  const pintarImagens = () => {
    const parado = matchMedia("(prefers-reduced-motion:reduce)").matches;
    for (const el of document.querySelectorAll("[data-img]")) {
      const pasta = atual.img[el.dataset.grupo];
      if (el.tagName === "SOURCE") el.media = `(max-width:${atual.css.includes("palco") ? 1100 : 640}px)`;
      const atributo = el.tagName === "SOURCE" ? "srcset" : "src";
      if (!pasta) { el.removeAttribute(atributo); continue; }
      const nome = parado && atual.tipo === "png" && el.dataset.grupo !== "tira" && el.dataset.img.startsWith("capa") ? "capa-parada" : el.dataset.img;
      const caminho = `img/${pasta}/${nome}.${atual.tipo || "svg"}`;
      if (el.getAttribute(atributo) !== caminho) el.setAttribute(atributo, caminho);
    }
    // As duas páginas continuam no mesmo modelo
    for (const a of document.querySelectorAll('a[href^="privacidade.html"],a[href^="index.html"]')) {
      a.href = `${a.getAttribute("href").split("?")[0]}?modelo=${atual.id}`;
    }
  };

  // Guarda a seção que está na tela, para continuar nela depois da troca
  const lugar = () => {
    if (scrollY < 40) return null;
    const linha = innerHeight * 0.35;
    for (const s of document.querySelectorAll("section,aside,footer")) {
      const c = s.getBoundingClientRect();
      if (c.top <= linha && c.bottom > linha) return { s, parte: (linha - c.top) / c.height, linha };
    }
    return null;
  };
  const voltarPara = (l) => {
    if (!l) return;
    const c = l.s.getBoundingClientRect();
    scrollTo({ top: scrollY + c.top + c.height * l.parte - l.linha, behavior: "instant" });
  };

  const trocar = async (novo) => {
    const meu = ++pedido;
    alvo = novo;
    if (novo === atual) return;
    const links = folhas(novo).map((href) => {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.dataset.modelo = "";
      l.media = "not all"; // carrega sem aplicar ainda
      l.href = href;
      return l;
    });
    const antigos = [...document.querySelectorAll("link[data-modelo]")];
    const prontos = links.map((l, i) => new Promise((ok, erro) => {
      l.onload = ok;
      l.onerror = i ? erro : ok; // sem a fonte a página ainda funciona
    }));
    antigos.at(-1).after(...links);
    try {
      await Promise.all(prontos);
    } catch {
      for (const l of links) l.remove();
      if (meu !== pedido) return;
      alvo = atual;
      avisar("Não carregou. Confira a internet e tente de novo.");
      return;
    }
    if (meu !== pedido) { for (const l of links) l.remove(); return; }
    const l = lugar();
    atual = novo;
    for (const link of links) link.media = "all";
    for (const link of antigos) link.remove();
    pintarImagens();
    voltarPara(l);
    try {
      const url = new URL(location.href);
      url.searchParams.set("modelo", novo.id);
      history.replaceState(null, "", url);
    } catch { /* arquivo aberto direto do computador */ }
    atualizarBarra();
  };

  let atualizarBarra = () => {};
  let avisar = () => {};

  const criarBarra = () => {
    const casa = document.createElement("div");
    casa.id = "barra-modelos";
    casa.style.cssText = "position:sticky;top:0;z-index:15;display:block";
    const s = casa.attachShadow({ mode: "open" });
    s.innerHTML = `<style>
:host{all:initial}
*{box-sizing:border-box}
.barra,dialog{font:400 16px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff;-webkit-text-size-adjust:100%}
button{font:inherit;color:inherit;cursor:pointer;border:0;background:none;padding:0}
button:focus-visible{outline:3px solid #7cc4ff;outline-offset:2px}
.barra{height:56px;background:#17181b;display:flex;align-items:center;gap:6px;padding:0 max(5vw,10px,calc((100vw - 1240px)/2))}
.aviso{margin-right:auto;color:#c4c7cc}
.seta{width:44px;height:44px;border-radius:8px;display:grid;place-items:center}
.seta svg{width:20px;height:20px}
.seta:hover{background:#33363c}
.qual{min-width:136px;text-align:center;line-height:1.2}
.qual small{display:block;font-size:13px;color:#c4c7cc}
.qual b{font-weight:650}
.abrir{min-height:44px;padding:0 18px;margin-left:10px;border-radius:8px;background:#fff;color:#17181b;font-weight:650;white-space:nowrap}
.abrir:hover{background:#dfe3e8}
dialog{width:min(1120px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 24px);margin:auto;padding:0;border:0;border-radius:14px;background:#fff;color:#17181b;overflow:auto;overscroll-behavior:contain}
dialog::backdrop{background:#000b}
.cabeca{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:16px;background:#fff;padding:16px 16px 12px 24px;border-bottom:1px solid #dcdfe4}
.cabeca div{margin-right:auto}
h2{font-size:22px;line-height:1.2;margin:0}
.cabeca p{margin:3px 0 0;color:#50555d}
.cabeca .seta:hover{background:#eceef1}
ul{list-style:none;margin:0;padding:20px 24px 24px;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:24px 20px}
li button{display:block;width:100%;text-align:left;border-radius:10px}
li img{display:block;width:100%;height:auto;aspect-ratio:8/5;border-radius:10px;box-shadow:0 0 0 1px #0002;background:#eceef1}
li button:hover img{box-shadow:0 0 0 3px #17181b}
li button[aria-current] img{box-shadow:0 0 0 4px #1769d1}
li b{display:block;font-size:18px;margin-top:11px}
li button[aria-current] b::after{content:"Na tela agora";margin-left:9px;font-size:14px;font-weight:600;color:#1259b3}
li span{display:block;color:#50555d}
.pe{padding:0 24px 24px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px}
.copiar{min-height:44px;padding:0 18px;border-radius:8px;border:2px solid #17181b;font-weight:650}
.copiar:hover{background:#eceef1}
@media(max-width:640px){
  .aviso{display:none}
  .barra{gap:2px;padding:0 10px}
  .qual{min-width:0;flex:1}
  .abrir{margin-left:4px;padding:0 14px}
  .cabeca{padding-left:16px}
  ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 12px;padding:16px}
  li b{font-size:17px}
  li span{font-size:15px}
  li button[aria-current] b::after{display:block;margin:0}
  .pe{padding:0 16px 20px}
}
</style>
<div class="barra" role="region" aria-label="Modelos do site">
  <span class="aviso">Rascunho para aprovação</span>
  <button class="seta" data-passo="-1" aria-label="Modelo anterior"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6"/></svg></button>
  <span class="qual" aria-live="polite"><small></small><b></b></span>
  <button class="seta" data-passo="1" aria-label="Próximo modelo"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7.5 4 6 6-6 6"/></svg></button>
  <button class="abrir">Trocar modelo</button>
</div>
<dialog aria-labelledby="t">
  <div class="cabeca"><div><h2 id="t">Escolha um modelo</h2><p>O texto é o mesmo em todos. Só o visual muda.</p></div>
  <button class="seta" data-fechar aria-label="Fechar"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg></button></div>
  <ul>${MODELOS.map((m) => `<li><button data-id="${m.id}"><img src="img/mini/${m.id}.webp" alt="" width="480" height="300" loading="lazy"><b>${m.nome}</b><span>${m.sobre}</span></button></li>`).join("")}</ul>
  <div class="pe"><button class="copiar"></button><span role="status"></span></div>
</dialog>`;
    const um = (q) => s.querySelector(q);
    const janela = um("dialog");
    const copiar = um(".copiar");
    const estado = um("[role=status]");

    atualizarBarra = () => {
      um(".qual small").textContent = `Modelo ${MODELOS.indexOf(atual) + 1} de ${MODELOS.length}`;
      um(".qual b").textContent = atual.nome;
      copiar.textContent = `Copiar link do modelo ${atual.nome}`;
      for (const b of s.querySelectorAll("[data-id]")) {
        if (b.dataset.id === atual.id) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      }
    };
    avisar = (texto) => { um(".qual b").textContent = texto; };

    for (const b of s.querySelectorAll("[data-passo]")) {
      b.addEventListener("click", () => {
        const i = MODELOS.indexOf(alvo) + Number(b.dataset.passo);
        trocar(MODELOS.at(i % MODELOS.length));
      });
    }
    um(".abrir").addEventListener("click", () => { estado.textContent = ""; janela.showModal(); });
    um("[data-fechar]").addEventListener("click", () => janela.close());
    janela.addEventListener("click", (e) => { if (e.target === janela) janela.close(); });
    for (const b of s.querySelectorAll("[data-id]")) {
      b.addEventListener("click", () => {
        janela.close();
        trocar(MODELOS.find((m) => m.id === b.dataset.id));
      });
    }
    copiar.addEventListener("click", async () => {
      const url = new URL(location.href);
      url.hash = "";
      url.searchParams.set("modelo", atual.id);
      try {
        await navigator.clipboard.writeText(url.href);
        estado.textContent = "Link copiado.";
      } catch {
        estado.textContent = url.href;
      }
    });

    atualizarBarra();
    document.querySelector(".pular").after(casa);
    document.querySelector('meta[name="theme-color"]').content = "#17181b";
  };

  document.addEventListener("DOMContentLoaded", () => {
    pintarImagens();
    if (mostraBarra) criarBarra();
  });
}
