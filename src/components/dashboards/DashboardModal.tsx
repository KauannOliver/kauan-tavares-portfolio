"use client";
import { useEffect, useRef, useState, useId, type RefObject } from "react";
import { ExternalLink, Maximize2, X } from "lucide-react";
import { powerBiUrlValida } from "@/lib/validacao";
import { choose, type Locale } from "@/k1/locale";
export default function DashboardModal({
  nome,
  url,
  locale,
  onClose,
  returnFocusRef,
}: {
  nome: string;
  url: string;
  locale: Locale;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const local = (pt: string, en: string) => choose(locale, pt, en);
  const [loading, setLoading] = useState(true);
  const [slow, setSlow] = useState(false);
  const [fullscreenError, setFullscreenError] = useState("");
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    const previous = returnFocusRef.current;
    dialog?.showModal();
    closeRef.current?.focus();
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = original;
      previous?.focus();
    };
  }, [returnFocusRef]);
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 15000);
    return () => clearTimeout(timer);
  }, []);
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (ref.current?.requestFullscreen)
        await ref.current.requestFullscreen();
      else setFullscreenError(local("Use a opção de tela cheia do seu navegador.", "Use your browser’s fullscreen option."));
    } catch {
      setFullscreenError(local("A tela cheia não está disponível neste navegador.", "Fullscreen is unavailable in this browser."));
    }
  }
  return (
    <dialog
      ref={ref}
      className="dashboard-dialog"
      aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      data-lenis-prevent
    >
      <div className="dashboard-dialog-content">
        <header>
          <div>
            <span className="fiction-badge">{local("Dados fictícios", "Fictional data")}</span>
            <h2 id={id}>{nome}</h2>
          </div>
          <div className="dialog-actions">
            <button
              className="tool"
              onClick={fullscreen}
              aria-label={local("Alternar tela cheia", "Toggle fullscreen")}
            >
              <Maximize2 size={19} />
            </button>
            <button
              className="tool"
              ref={closeRef}
              onClick={onClose}
              aria-label={local("Fechar dashboard", "Close dashboard")}
            >
              <X size={21} />
            </button>
          </div>
        </header>
        <div className="dashboard-frame">
          {loading ? (
            <div className="dashboard-skeleton" role="status">
              <span className="skeleton-icon" />
              <p>
                {slow
                  ? local("O relatório está demorando para responder. Você pode abri-lo em outra aba.", "The report is taking a while. You can open it in another tab.")
                  : local("Carregando dashboard…", "Loading dashboard…")}
              </p>
            </div>
          ) : null}
          {powerBiUrlValida(url) ? (
            <iframe
              title={`${nome} — ${local("dados fictícios", "fictional data")}`}
              src={url}
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setLoading(false)}
            />
          ) : (
            <p>{local("Endereço do relatório indisponível.", "Report address unavailable.")}</p>
          )}
        </div>
        <footer>
          <p role="status">
            {fullscreenError ||
              local("Demonstração com dados fictícios. Relatório hospedado no Power BI.", "Fictional demonstration data. The report is hosted by Power BI.")}
          </p>
          <a href={url} target="_blank" rel="noopener noreferrer">
            {local("Abrir no Power BI", "Open in Power BI")} <ExternalLink size={14} />
          </a>
        </footer>
      </div>
    </dialog>
  );
}
