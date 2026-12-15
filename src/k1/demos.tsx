"use client";

import { AudioLines, ArrowRight, Check, CircuitBoard, ScanText, Gauge, Layers3, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { choose, type Locale } from "./locale";
import { schedule, type features, transcript } from "./simulation-data";

import { clips } from "./audio-data";

function Travel({ locale }: { locale: Locale }) {
  const local = (pt: string, en: string) => choose(locale, pt, en);
  const [step, setStep] = useState(0);
  const steps = choose(locale, ["Coletar", "Validar", "Protheus", "Emitir"], ["Collect", "Validate", "Protheus", "Issue"]);
  const status = choose(locale, ["3 registros de exemplo recebidos", "3 registros conferidos", "Viagem fictícia criada no ERP", "CT-e e MDF-e simulados"], ["3 sample records received", "3 records checked", "Sample trip created in the ERP", "Sample CT-e and MDF-e issued"]);
  return <>
    <div className="demo-heading"><CircuitBoard size={18} /><span>TR-0184</span></div>
    <ol className="travel-steps">
      {steps.map((label, index) => <li key={label}><button type="button" aria-pressed={step === index} onClick={() => setStep(index)}><span>{index < step ? <Check size={15} /> : String(index + 1).padStart(2, "0")}</span>{label}</button></li>)}
    </ol>
    <div className="demo-bottom"><span role="status">{status[step]}</span><button type="button" className="demo-action" onClick={() => setStep((step + 1) % steps.length)}>{step === steps.length - 1 ? <><RotateCcw size={15} />{local("Reiniciar", "Restart")}</> : <>{local("Próxima etapa", "Next step")}<ArrowRight size={16} /></>}</button></div>
  </>;
}

function Planner({ locale }: { locale: Locale }) {
  const local = (pt: string, en: string) => choose(locale, pt, en);
  const [capacity, setCapacity] = useState(4);
  const [priority, setPriority] = useState<"portal" | "data">("portal");
  const original = schedule(4, "portal");
  const rows = schedule(capacity, priority);
  const names = { portal: "Portal", data: local("Dados", "Data"), audit: local("Auditoria", "Audit") };
  const unit = local("sem.", "wk");
  return <>
    <div className="demo-heading"><Layers3 size={18} /><span>{local("Planejamento", "Planning")}</span></div>
    <div className="planner-controls">
      <label>{local("Equipe", "Team size")}<select value={capacity} onChange={event => setCapacity(Number(event.target.value))}><option value={2}>2</option><option value={4}>4</option><option value={6}>6</option></select></label>
      <label>{local("Prioridade", "Priority")}<select value={priority} onChange={event => setPriority(event.target.value as typeof priority)}><option value="portal">Portal</option><option value="data">{names.data}</option></select></label>
    </div>
    <p className="planner-note"><Gauge size={15} />{local("Fim previsto · original → cenário", "Completion · original → scenario")}</p>
    <div className="gantt" aria-live="polite">{rows.map(row => {
      const base = original.find(item => item.id === row.id)!;
      const bar = ({ start, duration }: typeof row) => ({ marginInlineStart: start / 12 * 100 + "%", width: duration / 12 * 100 + "%" });
      return <div key={row.id}>
        <span>{names[row.id]}</span>
        <div className="gantt-track" aria-hidden="true"><i className="baseline" style={bar(base)} /><i className={`gantt-${row.id}`} style={bar(row)} /></div>
        <span>{base.start + base.duration} → {row.start + row.duration} {unit}</span>
      </div>;
    })}</div>
    <button type="button" className="demo-action" onClick={() => { setCapacity(4); setPriority("portal"); }}><RotateCcw size={14} />{local("Restaurar plano", "Restore plan")}</button>
  </>;
}

function DocumentDesk({ locale }: { locale: Locale }) {
  const local = (pt: string, en: string) => choose(locale, pt, en);
  const [desk, setDesk] = useState(false);
  const [step, setStep] = useState(0);
  const states = choose(locale,
    ["Rascunho", "Na fila da central", "Notas conferidas", "Documentos disponíveis"],
    ["Draft", "In the queue", "Invoices checked", "Documents available"]);
  const buttons = choose(locale,
    ["Enviar solicitação", "Conferir notas", "Confirmar emissão no ERP", "Nova viagem"],
    ["Submit request", "Check invoices", "Confirm ERP issuance", "New trip"]);
  const driverTurn = step === 0 || step === 3;
  function advance() {
    if (desk === driverTurn) return;
    setStep((step + 1) % states.length);
  }
  return <>
    <div className="demo-heading"><ScanText size={18} />{local("Viagem", "Trip")} TR-042</div>
    <div className="perspectives" role="group" aria-label={local("Perspectiva", "Perspective")}>
      <button type="button" aria-pressed={!desk} onClick={() => setDesk(false)}>{local("Motorista", "Driver")}</button>
      <button type="button" aria-pressed={desk} onClick={() => setDesk(true)}>{local("Central de emissão", "Document desk")}</button>
    </div>
    <div className="request-detail">
      <strong role="status">{desk && step === 0 ? local("Fila vazia", "Queue empty") : states[step]}</strong>
      {(!desk || step > 0) && <p>{step === 3 ? local("CT-e e MDF-e confirmados pela central.", "CT-e and MDF-e confirmed by the desk.") : local("1 imagem · 2 notas reconhecidas por OCR", "1 image · 2 invoices recognized by OCR")}</p>}
      {step === 1 && desk && <p>NF-e 001 · NF-e 002</p>}
      {step === 2 && <p>{local("A central emite os documentos no ERP e confirma aqui.", "The desk issues documents in the ERP and confirms here.")}</p>}
    </div>
    <div className="demo-bottom">
      {desk === driverTurn ?
        <button type="button" className="demo-action" onClick={() => setDesk(!desk)}>{desk ? local("Ver como motorista", "View as driver") : local("Ir para a central", "Go to desk")}<ArrowRight size={15} /></button> :
        <button type="button" className="demo-action" onClick={advance}>{buttons[step]}<ArrowRight size={15} /></button>}
    </div>
  </>;
}

function clock(seconds: number) {
  return "0:" + String(Math.floor(seconds)).padStart(2, "0");
}

function Sonora({ locale }: { locale: Locale }) {
  const local = (pt: string, en: string) => choose(locale, pt, en);
  const [segment, setSegment] = useState(0);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const active = useRef(0);
  const lines = transcript[locale];
  const tracks = lines.map((_, i) => clips[`${locale.toLowerCase()}-${i}`]);
  const duration = tracks.reduce((sum, track) => sum + track.duration, 0);
  const elapsed = tracks.slice(0, segment).reduce((sum, track) => sum + track.duration, 0) + progress * tracks[segment].duration;
  function start(player: HTMLAudioElement) {
    void player.play().catch(cause => {
      if (cause.name !== "AbortError") { setPlaying(false); setError(true); }
    });
  }
  function select(index: number, play: boolean, offset = 0) {
    const player = audio.current;
    if (!player) return;
    active.current = index;
    setError(false);
    setSegment(index);
    setProgress(offset / tracks[index].duration);
    const src = `/audio/${locale.toLowerCase()}-${index}.mp3`;
    if (player.getAttribute("src") !== src || player.error) player.src = src;
    player.currentTime = offset;
    if (play) start(player);
  }
  function seek(value: number) {
    for (const [index, track] of tracks.entries()) {
      if (value < track.duration || index === tracks.length - 1) {
        select(index, playing, Math.min(value, track.duration));
        return;
      }
      value -= track.duration;
    }
  }
  useEffect(() => {
    const player = audio.current;
    return () => player?.pause();
  }, []);
  function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) player.pause();
    else if (player.ended) select(0, true);
    else if (error || !player.getAttribute("src")) select(segment, true);
    else start(player);
  }
  return <>
    <div className="demo-heading"><AudioLines size={18} /><span>Sonora Scribe</span></div>
    <div className="audio-controls">
      <button type="button" className="audio-play" onClick={toggle} aria-label={playing ? local("Pausar áudio", "Pause audio") : local("Reproduzir áudio", "Play audio")}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
      <div className="sound-track">
        <div className="waveform" aria-hidden="true">{tracks.map((track, i) =>
          <div key={i} style={{ flex: track.duration }}>{track.peaks.map((height, j) => <i key={j} data-active={i < segment || (i === segment && j / track.peaks.length < progress)} style={{ height: Math.max(3, height * 0.42) }} />)}</div>
        )}</div>
        <input aria-label={local("Posição do áudio", "Playback position")} aria-valuetext={clock(elapsed) + " / " + clock(duration)} type="range" min={0} max={duration} step="0.01" value={elapsed} onChange={event => seek(Number(event.target.value))} />
      </div>
      <span className="audio-time">{clock(elapsed)} / {clock(duration)}</span>
      <audio ref={audio} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={() => { const player = audio.current; if (player?.duration) setProgress(player.currentTime / player.duration); }}
        onEnded={() => { if (active.current < lines.length - 1) select(active.current + 1, true); else setPlaying(false); }}
        onError={() => { setPlaying(false); setError(true); }} />
    </div>
    <span className="demo-disclaimer">Sonora Voice · Bella</span>
    <ol className="transcript">{lines.map((line, index) => <li key={line}><button type="button" aria-pressed={segment === index} onClick={() => select(index, playing)}><b>{String(index + 1).padStart(2, "0")}</b>{line}</button></li>)}</ol>
    {error && <p role="status" className="planner-note">{local("O áudio está indisponível. A transcrição continua acessível.", "Audio is unavailable. The transcript remains available.")}</p>}
  </>;
}

const simulations = {
  "viagem-automatizada": Travel,
  "gestao-projetos-ia": Planner,
  "sonora-inteligencia-vocal": Sonora,
  "central-emissao-documentos": DocumentDesk,
} satisfies Record<keyof typeof features, typeof Travel>;

export function Demo({ slug, locale }: { slug: string; locale: Locale }) {
  if (!Object.hasOwn(simulations, slug)) return null;
  const Simulation = simulations[slug as keyof typeof simulations];
  return <div className={`demo demo-${slug}`} role="group" aria-label={choose(locale, "Simulação interativa", "Interactive simulation")}>
    <Simulation locale={locale} key={locale} />
    <div className="demo-disclaimer">{choose(locale, "Simulação · dados fictícios", "Simulation · fictional data")}</div>
  </div>;
}
