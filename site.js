{
  const pega = (id) => document.getElementById(id);
  const linkWhats = (texto) =>
    `https://wa.me/${DADOS.whatsapp}?text=${encodeURIComponent(texto)}`;

  // Todos os botões de WhatsApp
  for (const a of document.querySelectorAll("[data-whats]")) {
    a.href = linkWhats("Olá, Brian! Vi seu site e gostaria de saber sobre atendimento.");
    a.target = "_blank";
    a.rel = "noopener";
  }

  // Dados opcionais: só aparecem quando preenchidos em dados.js
  if (DADOS.nomeCompleto) {
    document.querySelector("[data-nome]").textContent = DADOS.nomeCompleto;
    document.querySelector("[data-nome-rodape]").textContent = `${DADOS.nomeCompleto}. `;
  }
  if (DADOS.foto) {
    pega("foto").src = DADOS.foto;
    pega("foto").hidden = false;
  }
  if (DADOS.endereco) {
    const mapa = document.createElement("a");
    mapa.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DADOS.endereco)}`;
    mapa.target = "_blank";
    mapa.rel = "noopener";
    mapa.textContent = DADOS.endereco;
    pega("endereco").replaceChildren(mapa);
  }
  if (DADOS.horario) {
    pega("horario").textContent = DADOS.horario;
    pega("horario").hidden = false;
  }
  if (DADOS.formacao.length) {
    pega("formacao").replaceChildren(
      ...DADOS.formacao.map((texto) => {
        const li = document.createElement("li");
        li.textContent = texto;
        return li;
      })
    );
    pega("formacao").hidden = false;
  }

  // Exemplos de padrões: cada botão mostra uma tirinha
  const botoes = document.querySelectorAll("[data-ex]");
  const tiras = document.querySelectorAll("[data-tira]");
  for (const botao of botoes) {
    botao.addEventListener("click", () => {
      for (const b of botoes) b.setAttribute("aria-pressed", String(b === botao));
      for (const t of tiras) t.hidden = t.dataset.tira !== botao.dataset.ex;
    });
  }

  // Montador de mensagem
  const form = pega("form-mensagem");
  const montar = () => {
    const { quem, formato, periodo } = Object.fromEntries(new FormData(form));
    const partes = [`O atendimento é ${quem}`];
    if (formato) partes.push(formato);
    if (periodo) partes.push(`de preferência ${periodo}`);
    const texto = `Olá, Brian! Vi seu site e gostaria de saber sobre horários. ${partes.join(", ")}.`;
    pega("previa").textContent = texto;
    pega("enviar").href = linkWhats(texto);
  };
  form.addEventListener("change", montar);
  form.addEventListener("submit", (e) => e.preventDefault());
  montar();

  // Botão fixo do celular: some quando já existe outro botão de WhatsApp na tela
  const fixo = document.querySelector(".flutua");
  const visiveis = new Set();
  const observador = new IntersectionObserver((itens) => {
    for (const i of itens) visiveis[i.isIntersecting ? "add" : "delete"](i.target);
    fixo.classList.toggle("some", visiveis.size > 0);
  });
  for (const el of [document.querySelector(".capa"), form, document.querySelector(".rodape")]) {
    observador.observe(el);
  }
}
