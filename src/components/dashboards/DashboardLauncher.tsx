"use client";
import dynamic from "next/dynamic";
import { useState, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { choose, type Locale } from "@/k1/locale";
import { powerBiUrlValida } from "@/lib/validacao";
const DashboardModal = dynamic(() => import("./DashboardModal"));
export function DashboardLauncher({
  nome,
  url,
  locale,
}: {
  nome: string;
  url: string;
  locale: Locale;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  if (!powerBiUrlValida(url)) return <p role="status">{choose(locale, "Relatório indisponível.", "Report unavailable.")}</p>;
  return (
    <>
      <button
        ref={trigger}
        className="button button-secondary dashboard-launch"
        onClick={() => setOpen(true)}
      >
        {choose(locale, "Abrir dashboard", "Open dashboard")} <ArrowUpRight size={16} />
        <span className="sr-only">: {nome}</span>
      </button>
      {open ? (
        <DashboardModal
          nome={nome}
          url={url}
          locale={locale}
          returnFocusRef={trigger}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </>
  );
}
