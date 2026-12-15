# 0001 — Portfólio K1

Status: implementada e verificada. Público: recrutadores e potenciais clientes.

| Requisito | Critério de aceite |
| --- | --- |
| R1 Identidade K1 | Logo original no cabeçalho, rodapé, favicon e Open Graph. Temas marinho e claro, navegação adaptável e movimento reduzido. |
| R2 Conteúdo bilíngue | Início, catálogo, 39 estudos de caso, laboratório e metadados em PT-BR e EN. Seletor aponta para a página equivalente. |
| R3 Projetos | Busca, filtros compartilháveis, grade/lista, casos e relações. Slugs e links legados preservados. |
| R4 Simulações | Fluxo de viagem, cronograma por prioridade e transcrição acessíveis, com dados fictícios. |
| R5 Power BI e contato | Oito demonstrações sob demanda, saída para Power BI, e-mail, GitHub e LinkedIn. |
| R6 Publicação | Versão oficial no novo domínio. Domínio anterior redireciona de forma permanente com caminho e consulta. |

## Contrato e segurança

As rotas existentes de casos em português continuam válidas. Páginas em inglês têm URL própria. O contato consiste em links e cópia local do endereço profissional já publicado. Os relatórios públicos do Power BI são integração externa. Cada URL de incorporação é validada e só é carregada após ação do visitante.

- AB-01 Uma URL inesperada entra no catálogo. O validador rejeita domínios, protocolos e caminhos fora do formato do Power BI.
- AB-02 Um visitante percorre páginas sem abrir relatórios. Nenhum iframe ou contato com o Power BI é iniciado pelo portfólio.
- AB-03 Uma simulação é confundida com operação real. Os exemplos são identificados como fictícios e executados localmente.

Ficam fora do escopo formulários com coleta, APIs novas e dados operacionais. Datas, métricas e resultados pendentes exigem confirmação editorial.
