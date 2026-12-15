# Plano e decisões

- [x] P1 Definir rotas, conteúdo tipado e metadados (R2, R3).
- [x] P2 Construir a interface K1, o catálogo e o laboratório (R1 a R5).
- [x] P3 Rodar verificações de conteúdo, interface e desempenho (R1 a R5, AB-01 a AB-03).
- [x] P4 Publicar prévia, validar produção, redirecionar o domínio antigo e registrar reversão (R6).

## Decisão sobre arquitetura

Status: aceita.

Manter Next.js e renderização estática. Usar dois grupos de rotas com layouts de raiz próprios para que o idioma do documento seja correto desde o HTML inicial. Usar uma única fonte para slugs, categorias, links e métricas. O conteúdo traduzido cobre os campos públicos do mesmo catálogo.

O principal limite de confiança é o iframe externo do Power BI. A hospedagem e o conteúdo do relatório são de terceiros. O site mantém lista de origem permitida e não encaminha dados de contato ou de demonstração ao relatório. Controles da aplicação são testados com interceptação do recurso externo.
