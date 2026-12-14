/* Exemplo preparado para Alves & Cerqueira — gerado a partir do catálogo de exemplo. */
(function () {
  var c = JSON.parse(JSON.stringify(window.CATALOGO_EXEMPLO));
  c.meta.titulo = "Exemplo preparado para Alves & Cerqueira";
  c.regras.encomenda_minima_eur_s_iva = 0;
  window.CATALOGO_EXEMPLO = c;
  window.DEMO_EMPRESA = { nome: "Alves & Cerqueira", materiais: ["aluminio"], aviso: "Preços de exemplo da Orçamentos Rápidos, não são os de Alves & Cerqueira. Com a vossa tabela, o orçamento sai com os vossos preços e o vosso logótipo." };
})();
