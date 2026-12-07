# Requisitos do NexaVarejo

## Objetivo

Oferecer a um mercado de bairro uma ferramenta simples para organizar produtos, acompanhar estoque e registrar vendas em um só lugar.

## Usuários previstos

- **Responsável/administrador do mercado:** mantém o catálogo, acompanha o estoque e consulta vendas.
- **Operador:** registra as vendas e consulta os produtos disponíveis.

> Os perfis são papéis previstos para a solução. O MVP atual não implementa autenticação nem permissões distintas.

## Requisitos funcionais

| ID | Requisito | Critério observável |
|---|---|---|
| RF01 | Cadastrar produto | Informar nome, categoria, preço e quantidade. |
| RF02 | Editar produto | Alterar os dados de um produto cadastrado. |
| RF03 | Excluir produto | Remover um produto após confirmação. |
| RF04 | Consultar produtos | Visualizar os produtos cadastrados. |
| RF05 | Pesquisar e filtrar | Localizar produtos por nome/categoria. |
| RF06 | Consultar estoque | Visualizar quantidade e situação do estoque. |
| RF07 | Alertar estoque baixo | Sinalizar itens com até 5 unidades. |
| RF08 | Registrar venda | Selecionar produtos e quantidades para uma venda. |
| RF09 | Calcular total | Somar automaticamente os valores dos itens. |
| RF10 | Atualizar estoque | Subtrair as quantidades vendidas após confirmação. |
| RF11 | Validar disponibilidade | Impedir conclusão quando não houver quantidade suficiente. |
| RF12 | Consultar vendas | Exibir histórico e operações recentes. |
| RF13 | Apresentar indicadores | Mostrar vendas, faturamento, produtos e estoque baixo. |

## Requisitos não funcionais

- **RNF01 — Usabilidade:** interface em português, navegação direta e rótulos compreensíveis.
- **RNF02 — Responsividade:** adaptação a telas de computador e celular.
- **RNF03 — Integridade operacional:** não concluir vendas com estoque insuficiente.
- **RNF04 — Persistência do protótipo:** manter os dados entre recargas no mesmo navegador por meio de armazenamento local.
- **RNF05 — Simplicidade de implantação:** permitir execução local sem instalação de dependências.

## Regras de negócio

1. O preço do produto deve ser maior que zero.
2. A quantidade em estoque deve ser um número inteiro igual ou maior que zero.
3. Estoque igual a zero significa produto indisponível para venda.
4. Estoque de até cinco unidades gera alerta de estoque baixo.
5. A confirmação de uma venda reduz o estoque dos produtos envolvidos.
6. A operação deve ser recusada se qualquer item não possuir estoque suficiente.

## Fora do escopo desta versão

Autenticação, múltiplos caixas, banco de dados remoto, sincronização entre dispositivos, emissão de nota fiscal, integração bancária ou com adquirentes e gestão de fornecedores.
