# Arquitetura do NexaVarejo

## Visão geral
O NexaVarejo é um MVP web desenvolvido com HTML, CSS e JavaScript puro. A aplicação funciona diretamente no navegador, sem servidor ou dependências externas.

## Organização
- `index.html`: estrutura da interface, estilos e lógica de interação do MVP.
- `docs/requisitos.md`: requisitos funcionais e não funcionais.
- `docs/validacao-mvp.md`: critérios e regra de decisão para validação.

## Fluxo principal de venda
1. O usuário acessa a área de vendas.
2. Seleciona os produtos e informa as quantidades.
3. O sistema verifica a disponibilidade no estoque.
4. O sistema calcula o total da venda.
5. Após a confirmação, registra a venda e atualiza o estoque.
6. O painel e os alertas refletem os dados atualizados.

## Persistência
Os dados do MVP são armazenados no `localStorage` do navegador. Isso permite manter os dados no mesmo navegador após atualizar a página, mas não oferece sincronização entre dispositivos, autenticação ou cópia centralizada.

## Limitações conhecidas
Esta arquitetura atende à demonstração e validação inicial do fluxo. Uma versão de produção deverá considerar backend, banco de dados, autenticação, controle de acesso, backup e trilha de auditoria.
