/* Dados de EXEMPLO (preços fictícios, s/IVA). */
window.SETOR = {
 "id": "remodelacoes",
 "ref": "ORC-DEMO-OBRAS",
 "titulo_pdf": "Orçamento de demonstração — Remodelações e obras",
 "iva": 0.23,
 "fixos": [
  {
   "descricao": "Deslocação e gestão de obra (zona de exemplo)",
   "preco": 40.0
  }
 ],
 "grupos": [
  {
   "titulo": "Pintura",
   "itens": [
    {
     "codigo": "pintpar",
     "descricao": "Pintura de paredes interiores (preparação simples, 2 demãos)",
     "unidade": "m²",
     "preco": 8.5,
     "padrao": 60,
     "max": 1000,
     "passo": 1
    },
    {
     "codigo": "pintteto",
     "descricao": "Pintura de tetos (preparação simples, 2 demãos)",
     "unidade": "m²",
     "preco": 9.5,
     "padrao": 20,
     "max": 1000,
     "passo": 1
    }
   ]
  },
  {
   "titulo": "Pavimentos",
   "itens": [
    {
     "codigo": "rempav",
     "descricao": "Remoção de pavimento existente",
     "unidade": "m²",
     "preco": 12.0,
     "padrao": 0,
     "max": 1000,
     "passo": 1
    },
    {
     "codigo": "flut",
     "descricao": "Pavimento flutuante AC4, fornecido e aplicado",
     "unidade": "m²",
     "preco": 34.0,
     "padrao": 0,
     "max": 1000,
     "passo": 1
    },
    {
     "codigo": "cer",
     "descricao": "Pavimento cerâmico ou porcelânico (gama média), fornecido e assente",
     "unidade": "m²",
     "preco": 58.0,
     "padrao": 0,
     "max": 1000,
     "passo": 1
    },
    {
     "codigo": "rodape",
     "descricao": "Rodapé, fornecido e aplicado",
     "unidade": "m",
     "preco": 7.0,
     "padrao": 0,
     "max": 1000,
     "passo": 1
    }
   ]
  },
  {
   "titulo": "Casa de banho",
   "itens": [
    {
     "codigo": "demcb",
     "descricao": "Demolição e preparação de uma casa de banho",
     "unidade": "global",
     "preco": 650.0,
     "padrao": 0,
     "max": 5,
     "passo": 1
    },
    {
     "codigo": "imper",
     "descricao": "Impermeabilização de pavimento e zona de duche",
     "unidade": "m²",
     "preco": 26.0,
     "padrao": 0,
     "max": 100,
     "passo": 1
    },
    {
     "codigo": "revcb",
     "descricao": "Revestimento cerâmico de paredes (gama média), fornecido e assente",
     "unidade": "m²",
     "preco": 52.0,
     "padrao": 0,
     "max": 200,
     "passo": 1
    },
    {
     "codigo": "duche",
     "descricao": "Base de duche com resguardo de vidro",
     "unidade": "un.",
     "preco": 720.0,
     "padrao": 0,
     "max": 5,
     "passo": 1
    },
    {
     "codigo": "sanita",
     "descricao": "Sanita suspensa com autoclismo de embutir",
     "unidade": "un.",
     "preco": 430.0,
     "padrao": 0,
     "max": 5,
     "passo": 1
    },
    {
     "codigo": "lavat",
     "descricao": "Móvel de lavatório com torneira",
     "unidade": "un.",
     "preco": 460.0,
     "padrao": 0,
     "max": 5,
     "passo": 1
    }
   ]
  },
  {
   "titulo": "Cozinha",
   "itens": [
    {
     "codigo": "movcoz",
     "descricao": "Montagem de móveis de cozinha (mão de obra)",
     "unidade": "m",
     "preco": 90.0,
     "padrao": 0,
     "max": 30,
     "passo": 1
    },
    {
     "codigo": "banc",
     "descricao": "Bancada em quartzo, fornecida e montada",
     "unidade": "m",
     "preco": 280.0,
     "padrao": 0,
     "max": 30,
     "passo": 1
    },
    {
     "codigo": "pontos",
     "descricao": "Ponto de eletricidade ou de água na cozinha",
     "unidade": "un.",
     "preco": 85.0,
     "padrao": 0,
     "max": 50,
     "passo": 1
    }
   ]
  },
  {
   "titulo": "Obra",
   "itens": [
    {
     "codigo": "entulho",
     "descricao": "Remoção de entulho (contentor de 5 m³)",
     "unidade": "un.",
     "preco": 190.0,
     "padrao": 0,
     "max": 20,
     "passo": 1
    },
    {
     "codigo": "limp",
     "descricao": "Limpeza final de obra",
     "unidade": "m²",
     "preco": 2.5,
     "padrao": 80,
     "max": 1000,
     "passo": 1
    }
   ]
  }
 ]
};
