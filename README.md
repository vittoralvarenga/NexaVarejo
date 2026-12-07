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
- Categorias de produtos, preço e quantidade em estoque.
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


## Melhorias de interface e autenticação (em configuração)

Esta atualização adiciona alternância entre tema claro/escuro e telas de entrada e criação de conta. A autenticação utiliza Supabase Auth; por segurança, o formulário permanece bloqueado até que as credenciais públicas do projeto sejam configuradas. O GitHub Pages hospeda arquivos estáticos e não deve armazenar senhas nem chaves privadas.

### Ativar login e cadastro

1. Crie um projeto em https://supabase.com/ e abra Project Settings → API.
2. Copie a Project URL e a chave pública anon/public (nunca use a chave service_role no navegador).
3. No arquivo index.html, substitua os valores de SUPABASE_URL e SUPABASE_ANON_KEY pelos dados do seu projeto.
4. No painel Supabase, abra Authentication → URL Configuration e adicione https://vittoralvarenga.github.io/NexaVarejo/ à lista de Redirect URLs. Defina essa URL como Site URL.
5. Em Authentication → Providers → Email, mantenha o provedor de e-mail habilitado. Para cadastro com confirmação, configure o envio de e-mails e confirme o endereço antes do primeiro login.
6. Publique as alterações no GitHub Pages e teste cadastro, confirmação de e-mail, login e saída.

O tema escolhido fica salvo no navegador. Os registros do MVP continuam em localStorage, separados por identificador de usuário neste navegador. Isso não é sincronização entre dispositivos nem substitui regras de segurança de um banco de dados. Para uso real de mercado, o próximo passo é migrar produtos e vendas para tabelas Supabase com Row Level Security (RLS), políticas por usuário/mercado e validação das operações no servidor.

Importante: enquanto as duas constantes do Supabase estiverem com o texto COLE_AQUI, a autenticação não estará ativa. Não use o sistema para dados reais até concluir a configuração e os testes.
