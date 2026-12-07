# Validação e critérios de aceitação do MVP

## Objetivo da validação

Verificar se usuários representativos de um mercado de bairro conseguem executar os fluxos essenciais do NexaVarejo com sucesso, em tempo adequado e com satisfação suficiente, sem ocorrência de falhas críticas.

## Tarefas de teste sugeridas

1. Cadastrar um produto com nome, categoria, preço e quantidade.
2. Localizar um produto pela pesquisa.
3. Alterar preço ou quantidade de um produto.
4. Consultar a lista de estoque baixo.
5. Registrar uma venda com um ou mais produtos.
6. Tentar registrar uma quantidade maior que o estoque disponível.
7. Conferir o histórico de vendas e os indicadores do painel.

## Métricas

- **Taxa de sucesso:** tarefas concluídas corretamente ÷ tarefas tentadas × 100.
- **Tempo do fluxo central:** tempo para concluir o registro de uma venda válida, medido do início da tarefa até a confirmação.
- **Satisfação:** resposta do participante à pergunta: “De modo geral, quão fácil foi utilizar o NexaVarejo para realizar as tarefas propostas?”, em escala de 1 a 5, onde 1 = muito difícil e 5 = muito fácil.
- **Falhas críticas:** erros que impedem o uso do fluxo central ou comprometem a integridade dos dados, como concluir venda sem estoque suficiente, calcular total incorreto ou não atualizar o estoque após venda confirmada.

## Pontos de corte propostos

- Taxa de sucesso igual ou superior a **90%**.
- Pelo menos **90% dos participantes** concluem o fluxo central de venda em até **2 minutos**.
- Média de satisfação igual ou superior a **4,0** na escala de 1 a 5.
- **Nenhuma falha crítica** durante a validação.

## Regra integrada de decisão

### Aceito para implementação

O MVP será considerado **aceito** quando atingir simultaneamente todos os pontos de corte: taxa de sucesso mínima de 90%, pelo menos 90% dos participantes concluindo o fluxo central em até 2 minutos, satisfação média mínima de 4,0/5 e ausência de falhas críticas.

### Aceito com ajustes

O MVP será considerado **aceito com ajustes** quando não houver falha crítica, mas um ou mais indicadores quantitativos ficarem abaixo da meta, desde que a taxa de sucesso seja de pelo menos 70% e a satisfação média seja de pelo menos 3,0/5. Nesse caso, devem ser corrigidos os pontos de dificuldade identificados e realizada nova rodada de validação antes da implementação ampliada.

### Não aceito para implementação

O MVP será considerado **não aceito** se ocorrer qualquer falha crítica, se a taxa de sucesso ficar abaixo de 70% ou se a satisfação média ficar abaixo de 3,0/5. A solução deverá ser revisada e submetida a nova validação antes de prosseguir.

## Registro dos resultados

| Indicador | Meta | Resultado observado |
|---|---:|---|
| Taxa de sucesso | ≥ 90% | A preencher após os testes |
| Participantes que concluem a venda em até 2 min | ≥ 90% | A preencher após os testes |
| Satisfação média (1 a 5) | ≥ 4,0 | A preencher após os testes |
| Falhas críticas | 0 | A preencher após os testes |

> As metas acima são critérios propostos para avaliação. Os resultados reais só devem ser preenchidos após a execução dos testes com participantes.
