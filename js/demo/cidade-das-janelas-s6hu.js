/* Exemplo preparado para Cidade das Janelas — gerado a partir do catálogo de exemplo. */
(function () {
  var c = JSON.parse(JSON.stringify(window.CATALOGO_EXEMPLO));
  c.meta.titulo = "Exemplo preparado para Cidade das Janelas";
  c.regras.encomenda_minima_eur_s_iva = 0;
  window.CATALOGO_EXEMPLO = c;
  window.DEMO_EMPRESA = { nome: "Cidade das Janelas", materiais: ["pvc","aluminio"], aviso: "Preços de exemplo da Orçamentos Rápidos, não são os de Cidade das Janelas. Com a vossa tabela, o orçamento sai com os vossos preços e o vosso logótipo." };
})();
