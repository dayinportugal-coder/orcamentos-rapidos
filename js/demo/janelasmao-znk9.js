/* Exemplo preparado para JanelasMAO — gerado a partir do catálogo de exemplo. */
(function () {
  var c = JSON.parse(JSON.stringify(window.CATALOGO_EXEMPLO));
  c.meta.titulo = "Exemplo preparado para JanelasMAO";
  c.regras.encomenda_minima_eur_s_iva = 0;
  c.series.forEach(function (s) {
    if (s.codigo === "PVC-76") {
      s.nome = "PVC oscilobatente, 1 folha (preço público do vosso site, a confirmar)";
      s.preco_eur_m2 = 110.4;
      s.notas = "238,99 € c/IVA (assumido) para 88×200 cm = 1,76 m² → 135,79 €/m² c/IVA → 110,40 €/m² s/IVA. A confirmar.";
    }
  });
  window.CATALOGO_EXEMPLO = c;
  window.DEMO_EMPRESA = { nome: "JanelasMAO", materiais: ["pvc"], aviso: "Janelas PVC calculadas a partir dos preços públicos do vosso site (a confirmar); estores, serviços e extras são preços de exemplo. Com a vossa tabela completa, o orçamento sai só com os vossos preços e o vosso logótipo." };
})();
