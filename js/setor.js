/* Simulador genérico por lista de artigos (AVAC, remodelações). Preços de EXEMPLO, cálculo no browser. */
(function () {
  "use strict";

  function euro(n) {
    return Number(n).toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "\u00a0€";
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function cents(x) { return Math.round(x * 100 + 1e-9); }
  function qtd(q) {
    return Number(q).toLocaleString("pt-PT", { maximumFractionDigits: 2 });
  }

  function iniciar() {
    var cfg = window.SETOR;
    var form = document.getElementById("form-setor");
    var resultado = document.getElementById("resultado");
    var folha = document.getElementById("folha-orcamento");
    if (!cfg || !form || !resultado) return;

    var itens = [];
    cfg.grupos.forEach(function (g) { g.itens.forEach(function (it) { itens.push(it); }); });

    // Construir o formulário
    var html = "";
    cfg.grupos.forEach(function (g) {
      html += "<fieldset class=\"grupo\"><legend>" + esc(g.titulo) + "</legend>";
      g.itens.forEach(function (it) {
        html += "<div class=\"item\"><label for=\"q-" + it.codigo + "\"><span class=\"item-nome\">" + esc(it.descricao) +
          "</span><span class=\"item-preco\">" + euro(it.preco) + " / " + esc(it.unidade) + " · preço de exemplo</span></label>" +
          "<div class=\"item-q\"><input type=\"number\" id=\"q-" + it.codigo + "\" name=\"" + it.codigo + "\" inputmode=\"decimal\" min=\"0\" max=\"" +
          it.max + "\" step=\"" + it.passo + "\" value=\"" + it.padrao + "\" aria-label=\"Quantidade: " + esc(it.descricao) + " (" + esc(it.unidade) + ")\">" +
          "<span class=\"item-un\" aria-hidden=\"true\">" + esc(it.unidade) + "</span></div></div>";
      });
      html += "</fieldset>";
    });
    form.innerHTML = html;

    function ler() {
      var q = {};
      itens.forEach(function (it) {
        var el = form.elements[it.codigo];
        var v = parseFloat(String(el.value).replace(",", "."));
        if (!isFinite(v) || v < 0) v = 0;
        if (v > it.max) v = it.max;
        q[it.codigo] = v;
      });
      return q;
    }

    function calcular(q) {
      var linhas = [];
      itens.forEach(function (it) {
        var n = q[it.codigo];
        if (n > 0) linhas.push({ descricao: it.descricao, qtd: n, unidade: it.unidade, unit: it.preco, total: cents(n * it.preco) });
      });
      if (!linhas.length) return null;
      (cfg.fixos || []).forEach(function (f) {
        linhas.push({ descricao: f.descricao, qtd: 1, unidade: "global", unit: f.preco, total: cents(f.preco) });
      });
      var sub = linhas.reduce(function (a, l) { return a + l.total; }, 0);
      var iva = Math.round(sub * cfg.iva + 1e-9);
      return { linhas: linhas, sub: sub / 100, iva: iva / 100, total: (sub + iva) / 100 };
    }

    function atualizarBarra(orc) {
      var barra = document.getElementById("barra-total");
      var valor = document.getElementById("barra-valor");
      if (!barra || !valor) return;
      if (!orc) { barra.hidden = true; valor.textContent = "—"; return; }
      valor.textContent = euro(orc.total);
      barra.hidden = false;
    }

    function render() {
      var orc = calcular(ler());
      var pct = Math.round(cfg.iva * 100);
      if (!orc) {
        resultado.innerHTML = "<p class=\"nota-min\">Escolha pelo menos uma quantidade acima para ver o orçamento.</p>";
        if (folha) folha.innerHTML = "";
        atualizarBarra(null);
        return;
      }
      var linhasHtml = orc.linhas.map(function (l) {
        return "<tr><td><span class=\"desc\">" + esc(l.descricao) + "</span><span class=\"qty\">" + qtd(l.qtd) + "\u00a0" + esc(l.unidade) +
          " × " + euro(l.unit) + "</span></td><td class=\"col-preco\">" + euro(l.total / 100) + "</td></tr>";
      }).join("");
      resultado.innerHTML =
        "<table class=\"linhas-orc\"><caption class=\"visually-hidden\">Linhas do orçamento de exemplo</caption>" +
        "<thead><tr><th scope=\"col\">Descrição</th><th scope=\"col\">s/IVA</th></tr></thead><tbody>" + linhasHtml + "</tbody></table>" +
        "<dl class=\"totais\">" +
        "<div><dt>Subtotal s/IVA</dt><dd>" + euro(orc.sub) + "</dd></div>" +
        "<div><dt>IVA " + pct + "%</dt><dd>" + euro(orc.iva) + "</dd></div>" +
        "<div class=\"total\"><dt>Total c/IVA</dt><dd>" + euro(orc.total) + "</dd></div></dl>" +
        "<p class=\"aviso-exemplo\">Preços de exemplo — com a sua tabela, o orçamento sai com os seus preços e o seu logótipo.</p>";
      atualizarBarra(orc);
      preencherFolha(orc, pct);
    }

    function preencherFolha(orc, pct) {
      if (!folha) return;
      var data = new Date().toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" });
      var linhas = orc.linhas.map(function (l) {
        return "<tr><td>" + esc(l.descricao) + "</td><td>" + qtd(l.qtd) + "\u00a0" + esc(l.unidade) + "</td><td>" + euro(l.unit) +
          "</td><td>" + euro(l.total / 100) + "</td></tr>";
      }).join("");
      folha.innerHTML =
        "<header class=\"folha-cab\"><p class=\"folha-marca\">Orçamentos Rápidos</p>" +
        "<p class=\"folha-aviso\">Preços de exemplo — com a sua tabela, o orçamento sai com os seus preços e o seu logótipo. Este documento é uma demonstração, não uma proposta comercial de uma empresa real.</p>" +
        "<p>Data: " + esc(data) + " · Referência: " + esc(cfg.ref) + "</p></header>" +
        "<h1>" + esc(cfg.titulo_pdf) + "</h1>" +
        "<table><thead><tr><th>Descrição</th><th>Qtd</th><th>Preço s/IVA</th><th>Total s/IVA</th></tr></thead><tbody>" + linhas + "</tbody></table>" +
        "<dl class=\"folha-totais\"><div><dt>Subtotal s/IVA</dt><dd>" + euro(orc.sub) + "</dd></div>" +
        "<div><dt>IVA " + pct + "%</dt><dd>" + euro(orc.iva) + "</dd></div>" +
        "<div><dt>Total c/IVA</dt><dd>" + euro(orc.total) + "</dd></div></dl>" +
        "<p class=\"folha-nota\">IVA à taxa normal de " + pct + "%. Cálculo feito no próprio browser, com preços de exemplo da Orçamentos Rápidos.</p>";
    }

    function imprimir() {
      render();
      document.body.classList.add("a-imprimir");
      window.print();
    }

    form.addEventListener("input", render);
    form.addEventListener("change", render);
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    var btnPdf = document.getElementById("btn-pdf");
    if (btnPdf) btnPdf.addEventListener("click", imprimir);
    var btnBarra = document.getElementById("btn-pdf-barra");
    if (btnBarra) btnBarra.addEventListener("click", imprimir);
    var btnLimpar = document.getElementById("btn-limpar");
    if (btnLimpar) btnLimpar.addEventListener("click", function () {
      itens.forEach(function (it) { form.elements[it.codigo].value = 0; });
      render();
    });
    var btnRepor = document.getElementById("btn-repor");
    if (btnRepor) btnRepor.addEventListener("click", function () {
      itens.forEach(function (it) { form.elements[it.codigo].value = it.padrao; });
      render();
    });
    window.addEventListener("afterprint", function () { document.body.classList.remove("a-imprimir"); });
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
