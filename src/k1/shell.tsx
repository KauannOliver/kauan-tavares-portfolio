"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDownRight, ArrowUpRight, Command, Globe2, Menu, Moon, Pause, Play, Search, Sun, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Github, Linkedin } from "@/components/ui/SocialIcons";
import { perfil } from "@/content/perfil";
import { choose, otherLocale, pageInfo, pagePath, type Locale } from "./locale";

export function Brand({ large = false }: { large?: boolean }) {
  const size = large ? 640 : 96;
  const prefix = large ? "k1" : "k1-mark";
  return <span className={large ? "brand-art" : "brand-icon"} aria-hidden="true">
    <Image className="logo-dark" src={`/brand/${prefix}-dark.webp`} width={size} height={size} alt="" unoptimized fetchPriority={large ? "high" : undefined} />
    <Image className="logo-light" src={`/brand/${prefix}-light.webp`} width={size} height={size} alt="" unoptimized />
  </span>;
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [kind, slug] = pageInfo(pathname);
  const other = otherLocale(locale);
  const local = (pt: string, en: string) => choose(locale, pt, en);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const palette = useRef<HTMLDialogElement>(null);
  const commandsButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [preferences, setPreferences] = useState({ light: false, paused: false });
  const home = pagePath(locale, "home");
  const catalog = pagePath(locale, "catalog");
  const items = [
    { href: catalog, title: local("Projetos", "Projects"), arrow: ArrowUpRight },
    { href: pagePath(locale, "lab"), title: local("Laboratório", "Lab"), arrow: ArrowUpRight },
    { href: `${home}#sobre`, title: local("Sobre", "About"), arrow: ArrowDownRight },
    { href: `${home}#contato`, title: local("Contato", "Contact"), arrow: ArrowDownRight },
  ];
  const options = [
    ...items,
    { href: home, title: local("Início", "Home"), arrow: ArrowUpRight },
    { href: perfil.github, title: "GitHub", arrow: ArrowUpRight },
    { href: perfil.linkedin, title: "LinkedIn", arrow: ArrowUpRight },
  ];
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setPreferences({ light: root.dataset.theme === "light", paused: root.dataset.motion === "off" });
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributeFilter: ["data-theme", "data-motion"] });
    return () => observer.disconnect();
  }, []);
  function toggle(key: "theme" | "motion") {
    const root = document.documentElement;
    const next = key === "theme" ? (preferences.light ? "dark" : "light") : (preferences.paused ? "on" : "off");
    root.dataset[key] = next;
    try { localStorage.setItem(`k1-${key}`, next); } catch {}
  }
  function showPalette() {
    if (palette.current?.open) return;
    lastFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    palette.current?.showModal();
  }
  useEffect(() => {
    const onKeyboard = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        showPalette();
      }
      if (event.key === "Escape" && open && !palette.current?.open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyboard);
    return () => window.removeEventListener("keydown", onKeyboard);
  }, [open]);
  const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const matched = options.filter(({ title }) => normalize(title).includes(normalize(query.trim())));
  return <header className="site-header">
    <div className="wrap nav-shell">
      <Link className="wordmark" href={home} aria-label="Kauan Tavares"><Brand /><span>Kauan Tavares</span></Link>
      <nav id={menuId} className={`main-nav${open ? " is-open" : ""}`} aria-label={local("Navegação principal", "Main navigation")}>
        {items.map(({ href, title }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{title}</Link>)}
      </nav>
      <div className="nav-tools">
        <a className="tool locale-link" href={pagePath(other, kind, slug)} lang={other} hrefLang={other}
          onClick={(event) => { if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return; event.preventDefault(); window.location.assign(pagePath(other, kind, slug) + window.location.search + window.location.hash); }}
          aria-label={local("EN English", "PT Português do Brasil")}><Globe2 size={15} /><span>{other === "en" ? "EN" : "PT"}</span></a>
        <button className="tool" type="button" aria-label={local("Tema claro", "Light theme")} aria-pressed={preferences.light} onClick={() => toggle("theme")}>{preferences.light ? <Moon size={17} /> : <Sun size={17} />}</button>
        <button className="tool motion-toggle" type="button" aria-label={local("Pausar animações", "Pause animations")} aria-pressed={preferences.paused} onClick={() => toggle("motion")}>{preferences.paused ? <Play size={16} /> : <Pause size={16} />}</button>
        <button className="tool command-toggle" ref={commandsButton} type="button" aria-label={local("Abrir comandos", "Open commands")} aria-keyshortcuts="Control+k Meta+k" onClick={showPalette}><Command size={16} /></button>
        <button className="tool menu-toggle" ref={menuButton} type="button" aria-expanded={open} aria-controls={menuId} aria-label={local("Menu principal", "Main menu")} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </div>
    <dialog ref={palette} className="command-dialog" aria-label={local("Comandos", "Commands")}
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        event.stopPropagation();
        palette.current?.close();
      }}
      onClose={() => { (lastFocus.current?.isConnected ? lastFocus.current : commandsButton.current)?.focus(); }}>
      <div className="command-search">
        <Search size={19} />
        <input autoFocus type="search" aria-label={local("Buscar destino", "Search destinations")} placeholder={local("Para onde você quer ir?", "Where would you like to go?")} value={query} onChange={event => setQuery(event.target.value)} />
        <button className="tool" type="button" aria-label={local("Fechar comandos", "Close commands")} onClick={() => palette.current?.close()}><X size={18} /></button>
      </div>
      <div className="command-results">
        {matched.map(({ href, title, arrow: Icon }) => <a href={href} key={href} onClick={() => palette.current?.close()}>{title}<Icon size={16} /></a>)}
        {!matched.length && <a href={`${catalog}?q=${encodeURIComponent(query.trim())}`} onClick={() => palette.current?.close()}>{local("Buscar no catálogo", "Search the project catalog")}<ArrowUpRight size={16} /></a>}
      </div>
    </dialog>
  </header>;
}

export function SiteFooter({ locale }: { locale: Locale }) {
  return <footer className="site-footer wrap">
    <Link href={pagePath(locale, "home")} className="wordmark"><Brand /><span>Kauan Tavares</span></Link>
    <p>{choose(locale, "Automação, desenvolvimento e dados", "Automation, development and data")}</p>
    <div className="social-links">
      <a className="tool" href={perfil.github} aria-label="GitHub"><Github size={19} /></a>
      <a className="tool" href={perfil.linkedin} aria-label="LinkedIn"><Linkedin size={19} /></a>
    </div>
  </footer>;
}
