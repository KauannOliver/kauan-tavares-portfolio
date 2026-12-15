import Image from "next/image";
import { specialty } from "./simulation-data";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesCombined, Code2, Mail, Workflow } from "lucide-react";
import { getDestaques, metricasCatalogo, tecnologiaContagens } from "@/lib/catalogo";
import { perfil } from "@/content/perfil";
import { choose, pagePath, type Locale } from "./locale";
import { localizeProject, profileCopy } from "./content";
import { Brand } from "./shell";
import { CopyAction } from "./actions";
import { Demo } from "./demos";
import { Ribbon } from "./ribbon";
import { metadataFor } from "./seo";
import { siteUrl } from "@/lib/seo";

export function homeMetadata(locale: Locale) {
  const copy = profileCopy(locale);
  return metadataFor(locale, "home", copy.role, copy.pitch);
}

export function Home({ locale }: { locale: Locale }) {
  const local = (pt: string, en: string) => choose(locale, pt, en);
  const copy = profileCopy(locale);
  const catalog = pagePath(locale, "catalog");
  const metrics = metricasCatalogo();
  const featured = getDestaques().map(project => localizeProject(project, locale));
  const tech = tecnologiaContagens().sort((a, b) => b.count - a.count || a.nome.localeCompare(b.nome)).slice(0, 10);
  const interests = [
    { Icon: Workflow, title: local("Automação", "Automation"), href: `${catalog}?category=power-automate` },
    { Icon: Code2, title: local("Desenvolvimento", "Development"), href: `${catalog}?category=web` },
    { Icon: ChartNoAxesCombined, title: local("Dados", "Data"), href: `${catalog}?category=power-bi` },
  ];
  const person = { "@context": "https://schema.org", "@type": "Person", name: perfil.nome, jobTitle: copy.role, url: siteUrl, sameAs: [perfil.github, perfil.linkedin] };
  return <main id="main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-disciplines">{interests.map(({ Icon, title, href }) => <Link href={href} key={href}><Icon size={15} />{title}</Link>)}</div>
        <h1 id="hero-title">Kauan<br /><span>Tavares</span><b>.</b></h1>
        <p>{copy.pitch}</p>
        <div className="hero-actions">
          <a className="button primary" href="#destaques">{local("Explorar projetos", "Explore projects")}<ArrowDown size={17} /></a>
          <a className="button secondary" href="#contato">{local("Vamos conversar", "Get in touch")}<ArrowUpRight size={17} /></a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-visual-grid" />
        <div className="hero-visual-line" />
        <Brand large />
        <Ribbon />
      </div>
    </section>
    <div className="metrics-wrap wrap" aria-label={local("Projetos em números", "Portfolio totals")}>
      {[
        [metrics.projetos, local("Projetos publicados", "Published projects")],
        [metrics.automacoes, local("Automações", "Automations")],
        [metrics.dashboards, local("Demos de Power BI", "Power BI demos")],
        [metrics.tecnologias, local("Tecnologias", "Technologies")],
      ].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
    </div>
    <section className="section wrap" id="destaques">
      <div id="projetos" />
      <div className="section-heading">
        <div><p className="kicker">{local("Amostras interativas", "Interactive samples")}</p><h2>{local("Projetos em destaque", "Selected work")}</h2></div>
        <Link className="text-link" href={catalog}>{local("Ver todos os projetos", "See all projects")}<ArrowUpRight size={18} /></Link>
      </div>
      <div className="featured-list">
        {featured.map((project) => <article className="feature" key={project.slug}>
          <Demo slug={project.slug} locale={locale} />
          <div className="feature-copy">
            <p className="kicker">{specialty(project.slug, locale)}</p>
            <h3>{project.nome}</h3>
            <p>{project.resumo}</p>
            <div className="tags">{project.tecnologias.slice(0, 4).map(technology => <span key={technology}>{technology}</span>)}</div>
            <Link className="text-link" href={pagePath(locale, "case", project.slug)}>{local("Ler estudo de caso", "Read the case study")}<ArrowUpRight size={17} /></Link>
          </div>
        </article>)}
      </div>
    </section>
    <section className="section wrap lab-cta" id="dashboards">
      <div><p className="kicker">Power BI</p><h2>{local("Laboratório de dados", "Data lab")}</h2>
        <p>{local("Explore oito painéis interativos, de operações e projetos a indicadores de pessoas. Os relatórios usam dados fictícios.", "Explore eight interactive dashboards, from operations and projects to workforce reporting. The reports use fictional data.")}</p>
        <Link className="button secondary" href={pagePath(locale, "lab")}>{local("Explorar painéis", "Explore dashboards")}<ArrowUpRight size={18} /></Link>
      </div>
      <div className="lab-art" aria-hidden="true"><div /><div /><div /><div /><div /><div /><div /></div>
    </section>
    <section className="section wrap stack" id="stack">
      <div className="section-heading"><h2>{local("Tecnologias em prática", "Technologies in practice")}</h2><Link href={catalog} className="text-link">{local("Explorar todas", "Explore all")}<ArrowRight size={18} /></Link></div>
      <div className="tech-grid">{tech.map(({ nome, count }) => <Link href={`${catalog}?tech=${encodeURIComponent(nome)}`} key={nome}><span>{nome}</span><small>{count} {count === 1 ? local("projeto", "project") : local("projetos", "projects")}</small><ArrowUpRight size={15} /></Link>)}</div>
    </section>
    <section className="section wrap about" id="sobre">
      <div>
        <p className="kicker">{local("Sobre mim", "About me")}</p>
        <div className="profile">
          <Image src="/kauan.webp" alt={local("Retrato de Kauan Tavares", "Portrait of Kauan Tavares")} width={750} height={1001} sizes="(max-width: 520px) 48vw, 190px" />
          <div>
            <h2>Kauan Tavares</h2>
            <p>{copy.role}</p>
            <div className="tile-links">
              <a href={perfil.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a>
              <a href={perfil.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
        {copy.bio.map(text => <p key={text}>{text}</p>)}
      </div>
      <ol className="timeline">{copy.history.toReversed().map(item => <li key={item.year}><time>{item.year}</time><div><h3>{item.title}</h3><p>{item.detail}</p></div></li>)}</ol>
    </section>
    <section className="section wrap contact" id="contato">
      <div><p className="kicker">{local("Contato", "Contact")}</p><h2>{local("Vamos conversar?", "Let’s talk.")}</h2><p>{local("Tem um processo para melhorar, uma oportunidade ou uma ideia de projeto?", "Have a process to improve, an opportunity or a project idea?")}</p></div>
      <div className="contact-links">
        <a className="button primary" href={`mailto:${perfil.email}`}><Mail size={18} />{local("Enviar e-mail", "Send an email")}</a>
        <CopyAction email={perfil.email} locale={locale} />
      </div>
    </section>
  </main>;
}
