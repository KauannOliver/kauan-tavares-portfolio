# Kauan Tavares — Portfolio

A content-driven portfolio for automation, software development and data projects.

**Next.js, React, TypeScript, and Three.js**

## What it does

- Portfólio K1 em português na raiz e em inglês em `/en`.
- Catálogo de 47 projetos com filtros por acesso, contexto, categoria e tecnologia em `/projetos` e `/en/projects`.
- Quatro simulações com dados fictícios e oito estudos de Power BI com relatórios reservados.
- Tema claro opcional, preferência de movimento, navegação por teclado e metadados por idioma.

## Workflow

```mermaid
flowchart LR
  N0["Typed content"] --> N1
  N1["Validated catalog"] --> N2
  N2["Filters and case pages"] --> N3
  N3["Optional interactive previews"]
```

## Local setup and use

```powershell
npm ci
npm run dev
```
Use a maintained Node.js LTS release. `npm run build` produces the local production build; it does not publish it.
Run `npm run validar`, `npm test` and `npm run lint`. `SITE_URL` is required for publication validation. See [content authoring](docs/ADDING-PROJECTS.md).

## Configuration

Environment names declared by the included examples (values must be supplied locally):

`AUDIT_URL`, `SITE_URL`.

## Boundaries and limitations

The published demonstrations use fictitious data, as confirmed by the author. The Power BI collection presents editorial case studies with locally rendered illustrations. Editorial pending fields are tracked by the validator. Publishing is a separate step from pushing to GitHub.

O conteúdo público usa os dados editoriais confirmados e identifica as demonstrações fictícias. As pendências editoriais continuam em [PENDENCIAS.md](PENDENCIAS.md).

## License

Original application code is available under the [MIT license](LICENSE). Third-party libraries, models, fonts and bundled assets retain their own licenses.

## Verification record

A [segunda entrega](docs/specs/0002-estudos-de-caso/spec.md) inclui [evidências de verificação](docs/specs/0002-estudos-de-caso/verification.md). Veja também os [requisitos da entrega K1](docs/specs/0001-portfolio-k1/spec.md), as [verificações da publicação](docs/specs/0001-portfolio-k1/verification.md) e o [registro do snapshot anterior](docs/VERIFICATION.md).
