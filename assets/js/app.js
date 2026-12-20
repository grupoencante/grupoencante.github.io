/* ===========================================================================
   GRUPO ENCANTE — COMPORTAMENTO DA PÁGINA
   ---------------------------------------------------------------------------
   Este arquivo monta a página a partir do que está em config.js.
   Em geral você não precisa mexer aqui: edite apenas o config.js.
   =========================================================================== */

(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     Ícones de traço fino (dourado). Usados enquanto não houver fotos.
     --------------------------------------------------------------------- */
  const ICONES = {
    violao: '<svg viewBox="0 0 48 48" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M24 44c-6.2 0-10.5-4.2-10.5-9.4 0-3.7 2.3-5.9 2.3-9.1 0-3-2.1-4.6-2.1-7.5 0-4.3 4.4-7.6 10.3-7.6s10.3 3.3 10.3 7.6c0 2.9-2.1 4.5-2.1 7.5 0 3.2 2.3 5.4 2.3 9.1 0 5.2-4.3 9.4-10.5 9.4z"/><circle cx="24" cy="26.5" r="3.3"/><path d="M22 10.4V5.5h4v4.9"/><path d="M20.8 4h6.4"/></svg>',
    violino: '<svg viewBox="0 0 48 48" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M21 41c-4.4 0-7.6-3-7.6-6.9 0-2.4 1.5-4 2.6-5.4.9-1.1 1.4-2 1.4-2.9s-.5-1.8-1.4-2.7c-1-1.1-2.2-2.4-2.2-4.3 0-3.3 3.2-5.7 7.2-5.7s7.2 2.4 7.2 5.7c0 1.9-1.2 3.2-2.2 4.3-.9.9-1.4 1.8-1.4 2.7s.5 1.8 1.4 2.9c1.1 1.4 2.6 3 2.6 5.4 0 3.9-3.2 6.9-7.6 6.9z"/><path d="M17.6 27c-.8 2.1-.8 4.3 0 6.4M24.4 27c.8 2.1.8 4.3 0 6.4"/><path d="M24.4 16.6l6.4-6.4"/><path d="M30.8 10.2c1.2-1.2 3.1-1.2 4.3 0 1.2 1.2 1.2 3.1 0 4.3-.9.9-2.4 1-3.4.2"/><path d="M7.5 34.5L33.5 21.5"/></svg>',
    teclado: '<svg viewBox="0 0 48 48" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="15" width="38" height="19" rx="2"/><path d="M13.5 15v11M22 15v11M30.5 15v11M38 15v11"/><path d="M5 26h38"/><path d="M10 15v7h3v-7M18.5 15v7h3v-7M27 15v7h3v-7M35.5 15v7h3v-7"/></svg>',
    trompete: '<svg viewBox="0 0 48 48" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M43 15.5v17l-9-4.3v-8.4z"/><path d="M34 24H13.5"/><path d="M17 17.5h3.2v6.5H17zM23 17.5h3.2v6.5H23zM29 17.5h3.2v6.5H29z"/><path d="M13.5 20.5v7"/><path d="M13.5 24h-4"/><path d="M9.5 21.5v5"/></svg>',
    saxofone: '<svg viewBox="0 0 48 48" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M26.5 5.5h8"/><path d="M30.5 5.5v16.8c0 9.8-4.8 16.2-12 16.2-4.6 0-8.2-3.4-8.2-7.6 0-4.2 3.4-7.3 7.8-7.3h4.6"/><path d="M10.3 30.9c-2.8-.6-5.4.7-6.3 3l6.6 2.8"/><circle cx="30.5" cy="13" r="1.3"/><circle cx="30.5" cy="19" r="1.3"/></svg>',
    cerimonia: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4v40"/><path d="M14 16h20"/><path d="M8 44V28c0-8.8 7.2-16 16-16s16 7.2 16 16v16"/></svg>',
    entradas: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 42V14c0-4.4 3.6-8 8-8h8c4.4 0 8 3.6 8 8v28"/><path d="M6 42h36"/><circle cx="30" cy="24" r="1.6"/><path d="M20 14c0-2.2 1.8-4 4-4s4 1.8 4 4"/></svg>',
    repertorio: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M18 34V10l20-4v24"/><circle cx="14" cy="34" r="4.2"/><circle cx="34" cy="30" r="4.2"/><path d="M18 17l20-4"/></svg>',
    som: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="12" y="5" width="24" height="38" rx="3"/><circle cx="24" cy="30" r="7"/><circle cx="24" cy="14" r="3.2"/></svg>',
    pessoa: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="17" r="8"/><path d="M8 42c0-8.8 7.2-16 16-16s16 7.2 16 16"/></svg>',

  };

  /* ---------------------------------------------------------------------
     Ajudantes
     --------------------------------------------------------------------- */

  // Evita que um texto do config quebre o HTML da página.
  function texto(valor) {
    return String(valor == null ? "" : valor).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Deixa em negrito o que estiver entre **asteriscos duplos**.
  // O texto é escapado antes, então isso não abre porta para HTML solto.
  function negrito(valor) {
    return texto(valor).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  // Se houver um arquivo de ícone no config, ele tem preferência sobre o
  // desenho interno.
  function icone(nome) {
    const imagens = CONFIG.iconesImagem || {};
    if (imagens[nome]) {
      return '<img class="icone-imagem" src="' + texto(imagens[nome]) + '" alt="" loading="lazy">';
    }
    return ICONES[nome] || ICONES.repertorio;
  }

  const numeroDefinido =
    typeof CONFIG.whatsapp === "string" && /^\d{12,13}$/.test(CONFIG.whatsapp.replace(/\D/g, ""));

  function linkWhatsApp(mensagem) {
    const numero = String(CONFIG.whatsapp).replace(/\D/g, "");
    return "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);
  }

  // Aplica o link do WhatsApp em um elemento <a>.
  function aplicarWhatsApp(elemento, mensagem) {
    if (numeroDefinido) {
      elemento.href = linkWhatsApp(mensagem);
      elemento.target = "_blank";
      elemento.rel = "noopener";
      return;
    }
    // Enquanto o número não estiver no config.js, o botão avisa em vez de abrir.
    elemento.href = "#";
    elemento.addEventListener("click", function (evento) {
      evento.preventDefault();
      window.alert(
        "Falta configurar o número do WhatsApp.\n\n" +
          "Abra o arquivo assets/js/config.js e escreva o número no campo " +
          '"whatsapp", assim: "5584999991234".\n\n' +
          "Mensagem que seria enviada:\n" + mensagem
      );
    });
  }

  function marcaProvisoria(rotulo) {
    if (!CONFIG.mostrarMarcasProvisorias) return "";
    return '<span class="provisorio">' + texto(rotulo || "Provisório") + "</span>";
  }

  function montarTopo() {
    const menu = document.getElementById("menu");
    const botao = document.getElementById("menu-botao");
    function abrirMenu(aberto) {
      botao.setAttribute("aria-expanded", String(aberto));
      menu.classList.toggle("aberto", aberto);
    }
    botao.addEventListener("click", function () {
      abrirMenu(!menu.classList.contains("aberto"));
    });
    document.addEventListener("click", function (evento) {
      if (!botao.contains(evento.target)) abrirMenu(false);
    });
    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape" && menu.classList.contains("aberto")) {
        abrirMenu(false);
        botao.focus();
      }
    });

    const flutuante = document.querySelector(".flutuante");
    const visiveis = new Set();
    const observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) visiveis.add(entrada.target);
        else visiveis.delete(entrada.target);
      });
      flutuante.hidden = visiveis.size > 0;
    });
    document.querySelectorAll("#topo, #monte, footer").forEach(function (bloco) {
      observador.observe(bloco);
    });

    const fotos = [
      { arquivo: CONFIG.fotoTopo, celular: CONFIG.fotoTopoCelular, alt: CONFIG.fotoTopoAlt },
      ...(CONFIG.outrasFotosTopo || [])
    ].filter(function (foto) { return foto.arquivo; });
    if (!fotos.length) return;

    const fundo = document.getElementById("topo-fundo");
    const controle = document.getElementById("controle-capa");
    const numero = document.getElementById("foto-atual");
    const progresso = controle.querySelector(".trilho span");
    let atual = 0;
    controle.hidden = fotos.length < 2;
    document.getElementById("total-fotos").textContent = String(fotos.length).padStart(2, "0");

    function mostrarFoto(indice) {
      atual = (indice + fotos.length) % fotos.length;
      const foto = fotos[atual];
      const imagem = new Image();
      imagem.alt = foto.alt || "";
      imagem.fetchPriority = "high";
      const quadro = document.createElement("picture");
      if (foto.celular) {
        const source = document.createElement("source");
        source.media = "(max-width: 700px)";
        source.srcset = foto.celular;
        quadro.appendChild(source);
      }
      quadro.appendChild(imagem);
      imagem.onload = function () {
        if (fotos[atual] !== foto) return;
        fundo.replaceChildren(quadro);
        numero.textContent = String(atual + 1).padStart(2, "0");
        progresso.style.width = 100 * (atual + 1) / fotos.length + "%";
      };
      imagem.src = foto.arquivo;
    }
    document.getElementById("capa-esquerda").addEventListener("click", function () { mostrarFoto(atual - 1); });
    document.getElementById("capa-direita").addEventListener("click", function () { mostrarFoto(atual + 1); });
    mostrarFoto(0);
  }

  function montarVideos() {
    const lista = document.getElementById("lista-videos");
    const videos = (CONFIG.videos || []).filter(function (item) { return item.arquivo; });
    document.getElementById("videos").hidden = videos.length === 0;
    const dialogo = document.getElementById("apresentacao");
    const video = document.getElementById("reprodutor");
    const falha = document.getElementById("falha-video");
    video.addEventListener("error", function () {
      if (dialogo.open) falha.hidden = false;
    });
    document.getElementById("fechar-video").addEventListener("click", function () { dialogo.close(); });
    dialogo.addEventListener("click", function (evento) {
      if (evento.target === dialogo) dialogo.close();
    });
    dialogo.addEventListener("close", function () {
      video.pause();
      video.removeAttribute("src");
      video.load();
    });

    videos.forEach(function (item) {
      const capa = document.createElement("button");
      capa.className = "video";
      const titulo = item.titulo || "Grupo Encante ao vivo";
      capa.innerHTML =
        (item.capa ? '<img src="' + texto(item.capa) + '" alt="" loading="lazy">' : "") +
        '<span class="tocar" aria-hidden="true"><svg class="simbolo"><use href="#play"></use></svg></span>' +
        (item.duracao ? '<span class="duracao">' + texto(item.duracao) + "</span>" : "") +
        '<span class="faixa">' + (item.momento ? "<small>" + texto(item.momento) + "</small>" : "") +
        texto(titulo) + "</span>";
      capa.type = "button";
      capa.setAttribute("aria-label", "Reproduzir " + titulo + (item.duracao ? " (" + item.duracao + ")" : ""));
      capa.setAttribute("aria-haspopup", "dialog");
      capa.addEventListener("click", function () {
        document.getElementById("titulo-apresentacao").textContent = titulo;
        falha.hidden = true;
        video.poster = item.capa || "";
        video.src = item.arquivo;
        dialogo.showModal();
        video.play().catch(function () { /* O visitante ainda pode usar os controles do vídeo. */ });
      });
      lista.appendChild(capa);
    });
  }

  function montarGaleria() {
    const bloco = document.getElementById("bloco-momentos");
    const caixa = document.getElementById("lista-galeria");
    const fotos = CONFIG.galeria || [];

    if (fotos.length === 0) {
      bloco.hidden = true;
      return;
    }
    bloco.hidden = false;

    const dialogo = document.getElementById("ampliacao");
    const imagem = new Image();
    const contador = dialogo.querySelector("[aria-live]");
    let atual = 0;
    function exibir(indice) {
      atual = (indice + fotos.length) % fotos.length;
      const foto = fotos[atual];
      imagem.src = foto.arquivo;
      imagem.alt = foto.alt || "";
      contador.textContent = (atual + 1) + " de " + fotos.length;
    }

    fotos.forEach(function (foto, indice) {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "momento";
      botao.setAttribute("aria-label", "Ampliar foto " + (indice + 1) + " — " + (foto.alt || "Casamento"));
      botao.innerHTML =
        '<img src="' + texto(foto.arquivo) + '" alt="" loading="lazy" decoding="async">' +
        (foto.legenda ? '<span class="momento__legenda">' + texto(foto.legenda) + "</span>" : "");
      botao.addEventListener("click", function () {
        exibir(indice);
        dialogo.querySelector(".setas").before(imagem);
        dialogo.showModal();
      });
      caixa.appendChild(botao);
    });
    document.getElementById("fechar-foto").addEventListener("click", function () { dialogo.close(); });
    document.getElementById("anterior").addEventListener("click", function () { exibir(atual - 1); });
    document.getElementById("proxima").addEventListener("click", function () { exibir(atual + 1); });
    dialogo.addEventListener("keydown", function (evento) {
      if (evento.key === "ArrowLeft") exibir(atual - 1);
      if (evento.key === "ArrowRight") exibir(atual + 1);
    });
    dialogo.addEventListener("click", function (evento) {
      if (evento.target === dialogo) dialogo.close();
    });

    ligarSetas(caixa);
  }

  function ligarSetas(caixa) {
    const esquerda = document.getElementById("seta-esquerda");
    const direita = document.getElementById("seta-direita");

    function rolar(sentido) {
      const passo = caixa.children[0].offsetWidth + parseFloat(getComputedStyle(caixa).gap);
      caixa.scrollBy({ left: sentido * passo });
    }

    esquerda.addEventListener("click", function () { rolar(-1); });
    direita.addEventListener("click", function () { rolar(1); });

    // Apaga a seta quando não há mais para onde rolar naquele lado.
    function atualizar() {
      const sobra = caixa.scrollWidth - caixa.clientWidth;
      const temRolagem = sobra > 8;
      esquerda.hidden = !temRolagem;
      direita.hidden = !temRolagem;
      if (!temRolagem) return;
      esquerda.disabled = caixa.scrollLeft <= 4;
      direita.disabled = caixa.scrollLeft >= sobra - 4;
    }

    caixa.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    atualizar();
  }

  /* ---------------------------------------------------------------------
     O que está incluso
     --------------------------------------------------------------------- */
  function montarInclusos() {
    const lista = document.getElementById("lista-inclusos");
    lista.innerHTML = (CONFIG.inclusos || [])
      .map(function (item) {
        return (
          '<li class="incluso">' +
            '<h4 class="incluso__titulo">' + texto(item.titulo) + "</h4>" +
            (item.provisorio ? marcaProvisoria("A confirmar") : "") +
            "<p>" + texto(item.texto) + "</p>" +
          "</li>"
        );
      })
      .join("");
  }

  /* ---------------------------------------------------------------------
     Formações (bases, destaques e o Encante Completo)
     --------------------------------------------------------------------- */
  function fotoFormacao(item) {
    if (item.fotos && item.fotos.length) {
      return '<div class="plano__grade">' + item.fotos.map(function (foto) {
        return '<img loading="lazy" decoding="async" src="' + texto(foto.arquivo) +
          '" alt="' + texto(foto.alt || "") + '">';
      }).join("") + "</div>";
    }
    if (!item.foto) {
      return '<div class="plano__figura" aria-hidden="true">' + icone(item.icone) + "</div>";
    }
    return '<img class="plano__foto" loading="lazy" decoding="async" src="' +
      texto(item.foto) + '" alt="' + texto(item.fotoAlt || "") + '">';
  }

  // "tipo" decide qual mensagem do WhatsApp o botão usa.
  function cartaoFormacao(item, tipo) {
    return (
      '<article class="plano">' +
        fotoFormacao(item) +
        '<div class="plano__corpo">' +
          '<h4 class="plano__nome">' + texto(item.nome) + "</h4>" +
          '<p class="plano__formacao">' + texto(item.formacao) + "</p>" +
          '<p class="plano__descricao">' + texto(item.descricao) + "</p>" +
          '<a class="botao botao--contorno" href="#" data-zap-tipo="' + tipo + '" data-zap-nome="' + texto(item.nome) + '">Consultar valores</a>' +
        "</div>" +
      "</article>"
    );
  }

  function montarFormacoes() {
    const bases = CONFIG.bases || [];
    const destaques = CONFIG.destaques || [];
    const completo = CONFIG.completo;

    document.getElementById("lista-bases").innerHTML = bases
      .map(function (item) { return cartaoFormacao(item, "plano"); })
      .join("");

    document.getElementById("lista-destaques").innerHTML = destaques
      .map(function (item) { return cartaoFormacao(item, "destaque"); })
      .join("");

    const nota = document.getElementById("nota-destaques");
    if (nota) {
      nota.textContent = CONFIG.notaDestaques || "";
      nota.hidden = !CONFIG.notaDestaques;
    }

    const caixaCompleto = document.getElementById("plano-destaque");
    if (completo) {
      caixaCompleto.innerHTML =
        '<article class="plano-destaque">' +
          fotoFormacao(completo) +
          '<div class="plano-destaque__corpo">' +
            (completo.selo ? '<p class="plano-destaque__selo">' + texto(completo.selo) + "</p>" : "") +
            (completo.seloProvisorio ? marcaProvisoria("Texto do selo a confirmar") : "") +
            '<h3 class="plano-destaque__nome">' + texto(completo.nome) + "</h3>" +
            '<p class="plano-destaque__formacao">' + texto(completo.formacao) + "</p>" +
            '<p class="plano-destaque__descricao">' + texto(completo.descricao) + "</p>" +
            '<a class="botao botao--principal" href="#" data-zap-tipo="completo" data-zap-nome="' + texto(completo.nome) + '">Consultar valores</a>' +
          "</div>" +
        "</article>";
    } else {
      caixaCompleto.innerHTML = "";
    }

    // Liga todos os botões "Consultar valores" ao WhatsApp.
    document.querySelectorAll("[data-zap-tipo]").forEach(function (botao) {
      const tipo = botao.getAttribute("data-zap-tipo");
      const nome = botao.getAttribute("data-zap-nome");
      botao.setAttribute("aria-label", "Consultar valores — " + nome);
      const modelo = (CONFIG.mensagens && CONFIG.mensagens[tipo]) || CONFIG.mensagens.geral;
      aplicarWhatsApp(botao, modelo.replace("[NOME]", nome));
    });
  }

  /* ---------------------------------------------------------------------
     Monte seu plano
     --------------------------------------------------------------------- */

  // Escolhe "na", "no" ou "em" conforme o lugar, para a frase ficar natural.
  function preposicao(local) {
    const primeira = local.trim().split(/\s+/)[0].toLowerCase().replace(/[.,]/g, "");
    const femininas = ["igreja", "capela", "paróquia", "paroquia", "catedral", "matriz", "fazenda", "chácara", "chacara", "praia", "casa", "comunidade"];
    const masculinos = ["santuário", "santuario", "sítio", "sitio", "salão", "salao", "espaço", "espaco", "clube", "hotel", "mosteiro", "convento"];
    if (femininas.indexOf(primeira) >= 0) return "na";
    if (masculinos.indexOf(primeira) >= 0) return "no";
    return "em";
  }

  function dataEmPortugues(valorIso) {
    if (!valorIso) return "";
    const partes = valorIso.split("-");
    if (partes.length !== 3) return valorIso;
    return partes[2] + "/" + partes[1] + "/" + partes[0];
  }

  function listaEmPortugues(itens) {
    if (itens.length === 0) return "";
    if (itens.length === 1) return itens[0];
    return itens.slice(0, -1).join(", ") + " e " + itens[itens.length - 1];
  }

  function montarFormulario() {
    const formulario = document.getElementById("formulario-plano");
    const caixas = formulario.querySelectorAll('input[name="instrumento"]');
    const tipo = document.getElementById("tipo-cerimonia");
    function atualizarTipo() {
      tipo.hidden = formulario.evento.value === "recepção";
      tipo.disabled = tipo.hidden;
    }
    formulario.addEventListener("change", atualizarTipo);
    atualizarTipo();

    const hoje = new Date();
    hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
    formulario.data.min = hoje.toISOString().slice(0, 10);

    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();

      const nome = formulario.nome.value.trim();
      const local = formulario.local.value.trim();
      const data = dataEmPortugues(formulario.data.value);
      const cerimonia = formulario.cerimonia.value;

      const instrumentos = [];
      caixas.forEach(function (caixa) {
        if (caixa.checked) instrumentos.push(caixa.value);
      });

      let mensagem = nome ? "Olá! Meu nome é " + nome + "." : "Olá!";
      const ocasiao = formulario.evento.value;
      let servico = "a recepção";
      if (ocasiao !== "recepção") {
        servico = "a " + (cerimonia || "cerimônia");
        if (ocasiao === "ambas") servico += " e a recepção";
      }
      mensagem += " Gostaria de consultar valores e disponibilidade para " + servico + " do meu casamento";
      if (data) mensagem += " no dia " + data;
      if (local) mensagem += " " + preposicao(local) + " " + local;
      mensagem += ".";
      mensagem += instrumentos.length
        ? " Tenho interesse em " + listaEmPortugues(instrumentos) + "."
        : " Podem me ajudar a escolher a formação?";

      if (!numeroDefinido) {
        window.alert(
          "Falta configurar o número do WhatsApp em assets/js/config.js.\n\n" +
            "Mensagem que seria enviada:\n" + mensagem
        );
        return;
      }
      window.open(linkWhatsApp(mensagem), "_blank", "noopener");
    });
  }

  /* ---------------------------------------------------------------------
     Quem somos
     --------------------------------------------------------------------- */
  function pessoaHtml(pessoa) {
    const foto = pessoa.foto
      ? '<div class="pessoa__foto" style="background-image:url(&quot;' + texto(pessoa.foto) + '&quot;)" role="img" aria-label="Foto de ' + texto(pessoa.nome) + '"></div>'
      : '<div class="pessoa__foto" aria-hidden="true">' + ICONES.pessoa + "</div>";

    return (
      '<article class="pessoa">' +
        foto +
        '<h3 class="pessoa__nome">' + texto(pessoa.nome) + "</h3>" +
        '<p class="pessoa__funcao">' + texto(pessoa.funcao) + "</p>" +
        (pessoa.provisorio ? marcaProvisoria("A revisar") : "") +
        (pessoa.texto ? "<p>" + texto(pessoa.texto) + "</p>" : "") +
      "</article>"
    );
  }

  function montarQuemSomos() {
    const dados = CONFIG.quemSomos || {};

    const apresentacao = document.getElementById("texto-quem-somos");
    if (apresentacao) apresentacao.innerHTML = negrito(dados.texto || "");

    document.getElementById("lista-pessoas").innerHTML =
      (dados.davi ? pessoaHtml(dados.davi) : "") + (dados.parceira ? pessoaHtml(dados.parceira) : "");
    document.getElementById("texto-musicos").innerHTML = negrito(dados.textoMusicos || "");

    const foto = document.getElementById("foto-musicos");
    if (dados.fotoMusicos) {
      foto.hidden = false;
      foto.innerHTML =
        '<img src="' + texto(dados.fotoMusicos) + '" alt="' + texto(dados.fotoMusicosAlt || "") + '" loading="lazy" decoding="async">';
    } else {
      foto.hidden = true;
      foto.innerHTML = "";
    }
  }

  /* ---------------------------------------------------------------------
     Depoimentos (a seção some quando não há nenhum cadastrado)
     --------------------------------------------------------------------- */
  function montarDepoimentos() {
    const secao = document.getElementById("depoimentos");
    const depoimentos = CONFIG.depoimentos || [];

    if (depoimentos.length === 0) {
      secao.hidden = true;
      return;
    }
    secao.hidden = false;

    document.getElementById("lista-depoimentos").innerHTML = depoimentos
      .map(function (item) {
        const foto = item.foto
          ? '<img class="depoimento__foto" src="' + texto(item.foto) + '" alt="Foto do casal ' + texto(item.casal) + '" loading="lazy" width="44" height="44">'
          : "";
        return (
          '<figure class="depoimento">' +
            '<span class="depoimento__aspas" aria-hidden="true">&ldquo;</span>' +
            "<p>" + texto(item.texto) + "</p>" +
            "<figcaption>" + foto +
              "<span>" +
                '<span class="depoimento__casal">' + texto(item.casal) + "</span>" +
                (item.local ? '<span class="depoimento__local">' + texto(item.local) + "</span>" : "") +
              "</span>" +
            "</figcaption>" +
          "</figure>"
        );
      })
      .join("");
  }

  /* ---------------------------------------------------------------------
     Perguntas frequentes
     --------------------------------------------------------------------- */
  function montarPerguntas() {
    document.getElementById("lista-perguntas").innerHTML = (CONFIG.perguntas || [])
      .map(function (item) {
        return (
          '<details class="pergunta">' +
            '<summary class="pergunta__titulo">' +
              "<span>" + texto(item.pergunta) + "</span>" +
              '<span class="pergunta__sinal" aria-hidden="true"></span>' +
            "</summary>" +
            '<div class="pergunta__resposta">' +
              (item.provisorio ? marcaProvisoria("Resposta a confirmar") : "") +
              "<p>" + texto(item.resposta) + "</p>" +
            "</div>" +
          "</details>"
        );
      })
      .join("");
  }

  /* ---------------------------------------------------------------------
     Instagram, região e botões gerais de WhatsApp
     --------------------------------------------------------------------- */
  function montarGerais() {
    const instagram = CONFIG.instagram || {};
    const perfil = document.getElementById("link-instagram-rodape");
    if (perfil && instagram.link) {
      perfil.href = instagram.link;
      perfil.textContent = instagram.usuario || instagram.link;
    }

    const regiao = document.getElementById("rodape-regiao");
    if (regiao) regiao.textContent = CONFIG.regiao || "";

    document.querySelectorAll("[data-whatsapp]").forEach(function (botao) {
      const chave = botao.getAttribute("data-whatsapp");
      const mensagem = (CONFIG.mensagens && CONFIG.mensagens[chave]) || CONFIG.mensagens.geral;
      aplicarWhatsApp(botao, mensagem);
    });
  }

  /* ---------------------------------------------------------------------
     Início
     --------------------------------------------------------------------- */
  function iniciar() {
    montarTopo();
    montarVideos();
    montarGaleria();
    montarInclusos();
    montarFormacoes();
    montarFormulario();
    montarQuemSomos();
    montarDepoimentos();
    montarPerguntas();
    montarGerais();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
