# Verificação e publicação

| Requisito | Evidência |
| --- | --- |
| R1 | Revisão das telas em desktop e celular e dos dois temas. A cena 3D usa a marca estática como alternativa e respeita movimento reduzido. |
| R2 | O validador exige tradução dos 39 projetos e paridade dos campos públicos. O sitemap lista 84 páginas públicas. |
| R3 | Testes de filtros combinados, busca sem acento, estado vazio, visualização, troca de idioma e retorno ao catálogo com a consulta original. |
| R4 e AB-03 | Fluxo navegável de viagem, cálculo de cronograma e reprodução de áudio com seleção de transcrição nas duas línguas. As simulações usam dados fictícios locais e assim são identificadas. |
| R5 e AB-01/02 | Validação de URLs autorizadas para Power BI, teste de montagem do iframe por clique e restauração de foco. Os oito endereços públicos responderam HTTP 200. O conteúdo dos relatórios é mantido pelo Power BI. |
| R6 | Produção no novo endereço, metadados canônicos e redirecionamento 308 com caminho e parâmetros preservados. |

A validação editorial registrou 39 publicações, oito demonstrações Power BI, zero erros de cadastro e 87 pendências editoriais preexistentes. O build, o lint, os 16 testes unitários e os 12 testes Playwright passaram. O Axe não registrou violações graves ou críticas nas páginas e temas verificados. A auditoria de dependências do ambiente de produção não apontou vulnerabilidades depois da atualização do Next.js para 16.5.1.

A auditoria Lighthouse da versão de produção servida localmente registrou 100 em desempenho, acessibilidade e SEO nas cinco páginas avaliadas. A medição é de laboratório e não estima a experiência de todas as conexões.

## Vercel

O endereço canônico é `https://k1-kauantavares.vercel.app`. O projeto existente `kauan-tavares-dev` foi reutilizado. `SITE_URL` aponta para a nova origem em produção. As 84 URLs do sitemap responderam 200, com idioma e URL canônica correspondentes. O domínio legado retorna 308 para a URL correspondente no novo host.

A implantação final é `dpl_DGcL4RZRL5wbQyQBjHrBkj5NYbzP`. A implantação anterior ao redesign é `dpl_27ydqXrpb64AgKxDbZerpuG6HhZu`. Em uma reversão emergencial completa, restaurar essa implantação, limpar o redirecionamento do domínio antigo se ele voltar a ser a origem oficial e ajustar `SITE_URL` para futuros builds. Verificar os dois hosts após a reversão.
