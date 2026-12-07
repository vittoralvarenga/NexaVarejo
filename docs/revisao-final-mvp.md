# Checklist de revisão final do NexaVarejo

Este documento reúne os pontos que devem ser conferidos antes da integração das alterações do MVP à branch principal.

## Funcionalidades
- [ ] Cadastrar, editar, excluir, buscar e filtrar produtos.
- [ ] Registrar vendas com um ou mais produtos.
- [ ] Conferir o cálculo automático do total da venda.
- [ ] Confirmar a baixa automática do estoque.
- [ ] Impedir vendas quando a quantidade disponível for insuficiente.
- [ ] Consultar o histórico de vendas.
- [ ] Verificar alertas de estoque baixo e sem estoque.

## Qualidade e validação
- [ ] Executar os casos de teste documentados em `docs/casos-de-teste.md`.
- [ ] Avaliar os critérios de aceitação descritos em `docs/validacao-mvp.md`.
- [ ] Confirmar que não existem falhas críticas nos fluxos centrais.
- [ ] Testar a interface em diferentes larguras de tela.

## Observações técnicas
O MVP utiliza armazenamento local do navegador (`localStorage`). Os dados não são sincronizados entre dispositivos e não há integração com servidor ou banco de dados remoto. Esses limites devem ser considerados na avaliação e em qualquer evolução futura.

## Decisão de integração
A aprovação para integração deve considerar os resultados reais dos testes. Não registrar como concluída uma validação que ainda não tenha sido executada.
