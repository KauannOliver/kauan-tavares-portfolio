"use client";

import { AudioLines, ArrowRight, Check, CircuitBoard, Gauge, Layers3, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { choose, type Locale } from "./locale";
import { schedule, travelSlugs, transcript } from "./simulation-data";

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
  const rows = schedule(capacity, priority);
  const names = { portal: "Portal", data: local("Dados", "Data"), audit: local("Auditoria", "Audit") };
  const unit = local("sem.", "wk");
  return <>
    <div className="demo-heading"><Layers3 size={18} /><span>{local("Planejamento", "Planning")}</span></div>
    <div className="planner-controls">
      <label>{local("Equipe", "Team size")}<select value={capacity} onChange={event => setCapacity(Number(event.target.value))}><option value={2}>2</option><option value={4}>4</option><option value={6}>6</option></select></label>
      <label>{local("Prioridade", "Priority")}<select value={priority} onChange={event => setPriority(event.target.value as typeof priority)}><option value="portal">Portal</option><option value="data">{names.data}</option></select></label>
    </div>
    <div className="gantt" aria-live="polite">{rows.map(row => <div key={row.id}><span>{names[row.id]}</span><div className="gantt-track"><i className={`gantt-${row.id}`} style={{ marginInlineStart: `${row.start / 12 * 100}%`, width: `${row.duration / 12 * 100}%` }} /></div><span title={local("Semana de conclusão", "Completion week")}>{row.start + row.duration} {unit}</span></div>)}</div>
    <p className="planner-note"><Gauge size={15} />{local("Previsão em semanas, calculada pela capacidade.", "Forecast in weeks, calculated from capacity.")}</p>
  </>;
}

const waveform = Array.from({ length: 43 }, (_, index) => 10 + Math.round(Math.abs(Math.sin(index * 2.1) * Math.sin(index * 0.36 + 1)) * 40));

function Sonora({ locale }: { locale: Locale }) {
  const local = (pt: string, en: string) => choose(locale, pt, en);
  const [segment, setSegment] = useState(0);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const active = useRef(0);
  const lines = transcript[locale];
  function select(index: number, play: boolean) {
    const player = audio.current;
    if (!player) return;
    active.current = index;
    setError(false);
    setSegment(index);
    setProgress(0);
    player.src = `/audio/${locale.toLowerCase()}-${index}.mp3`;
    if (play) void player.play().catch(() => { setPlaying(false); setError(true); });
  }
  useEffect(() => {
    const player = audio.current;
    return () => player?.pause();
  }, []);
  function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) player.pause();
    else if (!player.getAttribute("src")) select(segment, true);
    else void player.play().catch(() => setError(true));
  }
  return <>
    <div className="demo-heading"><AudioLines size={18} /><span>Sonora Scribe</span></div>
    <div className="audio-controls">
      <button type="button" className="audio-play" onClick={toggle} aria-label={playing ? local("Pausar áudio", "Pause audio") : local("Reproduzir áudio", "Play audio")}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
      <div className="waveform" aria-hidden="true">{waveform.map((height, index) => <i key={index} data-active={index / waveform.length < (segment + progress) / lines.length} style={{ height }} />)}</div>
      <audio ref={audio} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={() => { const player = audio.current; if (player?.duration) setProgress(player.currentTime / player.duration); }}
        onEnded={() => { if (active.current < lines.length - 1) select(active.current + 1, true); else setPlaying(false); }}
        onError={() => { setPlaying(false); setError(true); }} />
    </div>
    <ol className="transcript">{lines.map((line, index) => <li key={line}><button type="button" aria-pressed={segment === index} onClick={() => select(index, playing)}><b>{String(index + 1).padStart(2, "0")}</b>{line}</button></li>)}</ol>
    {error && <p role="status" className="planner-note">{local("O áudio está indisponível. A transcrição continua acessível.", "Audio is unavailable. The transcript remains available.")}</p>}
  </>;
}

export function Demo({ slug, locale }: { slug: string; locale: Locale }) {
  if (!travelSlugs.includes(slug)) return null;
  const variant = travelSlugs.indexOf(slug);
  return <div className={`demo demo-${variant}`} aria-label={choose(locale, "Simulação interativa", "Interactive simulation")}>
    {variant === 0 ? <Travel locale={locale} /> : variant === 1 ? <Planner locale={locale} /> : <Sonora locale={locale} />}
    <div className="demo-disclaimer">{choose(locale, "Simulação · dados fictícios", "Simulation · fictional data")}</div>
  </div>;
}
