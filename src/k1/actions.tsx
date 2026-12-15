"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { choose, type Locale } from "./locale";

export function CopyAction({ locale, email }: { locale: Locale; email?: string }) {
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const local = (pt: string, en: string) => choose(locale, pt, en);
  async function copy() {
    setMessage("");
    setSuccess(false);
    setShowFallback(false);
    try {
      const url = new URL(location.href);
      url.search = "";
      url.hash = "";
      if (!email && navigator.share) {
        await navigator.share({ title: document.title, url: url.href });
        return;
      }
      await navigator.clipboard.writeText(email ?? url.href);
      setSuccess(true);
      setMessage(email ? local("E-mail copiado.", "Email copied.") : local("Link copiado.", "Link copied."));
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setShowFallback(true);
      setMessage(local("Selecione e copie o endereço.", "Select and copy the address."));
    }
  }
  const Icon = success ? Check : email ? Copy : Share2;
  return <div className="copy-action">
    <button className="button secondary" type="button" onClick={copy}><Icon size={17} />{email ? local("Copiar e-mail", "Copy email") : local("Compartilhar projeto", "Share project")}</button>
    <span role="status">{message}</span>
    {showFallback && <input className="copy-input" readOnly aria-label={email ? "Email" : local("Link do projeto", "Project link")} value={email ?? location.origin + location.pathname} onFocus={event => event.currentTarget.select()} />}
  </div>;
}
