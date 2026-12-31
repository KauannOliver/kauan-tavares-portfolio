# Adding a project

1. Copy `src/content/projetos/_TEMPLATE.ts` to a file named after the intended public slug.
2. Fill the required identification, publication, context, categories, summary, participation (`participacao`), workflow (`pipeline`) and technology fields using verified information. Keep unconfirmed dates, metrics and production state absent.
3. Add one named re-export in `src/content/projetos/index.ts`. For published projects, add an entry in `src/content/projects-en.ts` with the same slug, translated title, summary and populated case fields, workflow steps and examples. Add an overview and three specific capabilities in both languages to `src/content/project-details.ts`.
4. Set `automacao: true` when the project automates a process; it is independent of technology or category. `ordemDestaque` controls the featured order.
5. Use `relatorioReservado: true` for corporate Power BI studies in the dedicated collection. Describe the objective and general capabilities, using illustrations created for the portfolio. Keep report URLs, screenshots, original layouts, files and proprietary business rules out of the published content.
6. Add only verified public URLs to `links.github` and `links.demo`. Check each destination without authentication and update the allowlist test. Choose a cover and project type in `src/k1/cover.tsx`. Featured cases also need entries in `features` and `simulations` keyed by slug.
7. Run `npm run validar -- --sync-pendencias`, `npm test`, `npm run lint`, `npm run build` and `npm run test:e2e`.

`status: "rascunho"` excludes a draft from public pages, metrics, navigation and sitemap. Unknown technologies generate a warning. Categories and technologies are registered in their corresponding content modules. The first category sets the cover style.

Use stable `// PENDENTE:` identifiers for missing editorial information. The validator synchronizes `PENDENCIAS.md` and checks that English content covers the published Portuguese fields.

No deployment is performed by these commands. `SITE_URL` is required when explicitly running publication validation, and Git-driven Vercel deployment stays disabled in this repository.
