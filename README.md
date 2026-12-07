# NexaVarejo

**Sistema de gestão simplificada para mercados de bairro.**

O NexaVarejo é um MVP acadêmico desenvolvido para apoiar a rotina de pequenos mercados, reunindo em uma interface simples o cadastro de produtos, o acompanhamento do estoque e o registro de vendas.

## Como executar

O projeto é uma aplicação web estática, sem instalação de dependências:

1. Abra o arquivo `index.html` em um navegador atualizado.
2. Acesse **Produtos** para cadastrar, editar ou excluir itens.
3. Acesse **Vendas** ou use **Registrar venda** na tela inicial para lançar uma operação.
4. Consulte **Estoque** para acompanhar as quantidades e os alertas.

Os dados ficam salvos no armazenamento local do navegador (`localStorage`). Portanto, neste MVP, eles não são sincronizados entre computadores ou usuários. Limpar os dados do navegador pode apagar os registros.

## Funcionalidades implementadas

- Painel com quantidade de vendas, faturamento, produtos cadastrados e alertas de estoque baixo.
- Cadastro, edição, pesquisa, filtro e exclusão de produtos.
- Categorias de produtos, preço, quantidade em estoque e fotos ilustrativas por categoria.
- Cadastro de funcionários com nome, função, turno, contato opcional, status e observações.
- Edição, pesquisa, filtro por status e exclusão de funcionários.
- Registro de venda com seleção de itens e quantidades.
- Cálculo automático do total da venda.
- Baixa automática do estoque após a confirmação da venda.
- Validação para impedir venda com quantidade superior ao estoque disponível.
- Consulta de vendas recentes e histórico de operações.
- Interface responsiva para computador e celular.

## Regras do MVP

- Um produto é considerado com **estoque baixo** quando possui 5 unidades ou menos.
- Um produto com quantidade zero aparece como **sem estoque** e não pode ser vendido.
- A venda só é concluída quando todos os itens e quantidades forem válidos e houver estoque suficiente.
- O total da venda é a soma de preço × quantidade de cada item.

## Estrutura

```text
NexaVarejo/
├── index.html
├── README.md
└── docs/
    ├── requisitos.md
    └── validacao-mvp.md
```

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Web Storage API (`localStorage`)

## Limitações conhecidas

Esta versão é um protótipo funcional de front-end. Não possui servidor, banco de dados centralizado, autenticação, controle de permissões, emissão fiscal, integração com meios de pagamento ou sincronização em rede. Os dados são demonstrativos e permanecem no navegador utilizado.

## Próximas evoluções

1. Backend e banco de dados para persistência centralizada.
2. Login e perfis de acesso.
3. Relatórios por período e exportação.
4. Cadastro de fornecedores e entrada de mercadorias.
5. Histórico detalhado de movimentações e cancelamento controlado de vendas.

## Contexto acadêmico

Projeto desenvolvido como MVP para a disciplina **Projeto de Software** do curso de Análise e Desenvolvimento de Sistemas (ADS).


## Melhorias de interface

- Alternância entre tema claro e escuro, com preferência salva no navegador.
- Layout responsivo para computador e celular.
- Painel principal acessível diretamente, sem necessidade de login ou cadastro.

## Observação sobre os dados

O NexaVarejo permanece como MVP front-end. Produtos e vendas são armazenados localmente no navegador por meio de `localStorage`; não há sincronização entre dispositivos ou usuários. Evite utilizar informações comerciais reais ou sensíveis nesta versão.


## Cadastro de funcionários e imagens

A área **Funcionários** permite registrar e editar informações básicas da equipe. O contato é opcional; evite armazenar dados pessoais sensíveis. As imagens exibidas nos produtos são ilustrativas, carregadas por categoria a partir do Unsplash, e não representam necessariamente a marca ou embalagem exata do item.
