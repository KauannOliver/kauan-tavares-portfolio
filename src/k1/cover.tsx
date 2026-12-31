import {
  ScanText,
  WalletCards,
  Clapperboard,
  Route,
  PanelTop,
  Printer,
  GraduationCap,
  MapPin,
  Truck,
  MailCheck,
  QrCode,
  ChartNoAxesCombined,
  MessagesSquare,
  PackageCheck,
  Mountain,
  UserRoundSearch,
  ListChecks,
  Wrench,
  CalendarRange,
  ChartCandlestick,
  Dumbbell,
  Trophy,
  Tags,
  BellRing,
  BadgeCheck,
  Clock3,
  Container,
  FileSpreadsheet,
  Kanban,
  UsersRound,
  Gauge,
  UserRoundMinus,
  PanelsTopLeft,
  Bot,
  BookOpenCheck,
  Sheet,
  FolderOpen,
  Files,
  Milestone,
  MonitorCog,
  SearchCheck,
  ReceiptText,
  FileStack,
  FileInput,
  Pizza,
  Eye,
  AudioLines,
  type LucideIcon,
} from "lucide-react";
import type { ProjetoCard } from "@/content/tipos";
import { choose, type Locale } from "./locale";
import { ProjectVisual } from "./visuals";

const icons: Record<string, LucideIcon> = {
  "central-emissao-documentos": ScanText,
  "gestao-provisoes-estornos": WalletCards,
  "k1-cinema": Clapperboard,
  "gerador-rotas-mapas": Route,
  "portal-relatorios-gerenciais": PanelTop,
  "danfe-form": Printer,
  "portal-estudante": GraduationCap,
  "geolocalizacao-navegador": MapPin,
  "viagem-automatizada": Truck,
  "desvios-orcamento-relatorio-gestor": MailCheck,
  "automacao-emissoes-qrcode-veiculos": QrCode,
  "bi-executivo-orcamento-desvios": ChartNoAxesCombined,
  "app-integrado-teamculture": MessagesSquare,
  "controle-viagem-celulose": PackageCheck,
  "controle-viagem-mineracao": Mountain,
  "recrutamento-inteligente": UserRoundSearch,
  "gestao-pessoal-projetos-tarefas": ListChecks,
  "painel-manutencao-frota": Wrench,
  "gestao-projetos-ia": CalendarRange,
  "plataforma-investimentos": ChartCandlestick,
  "treino-ia": Dumbbell,
  "bolao-copa-2026": Trophy,
  "bot-ofertas-telegram": Tags,
  "bot-alertas-manutencao": BellRing,
  "demo-aderencia-cargo": BadgeCheck,
  "demo-banco-horas": Clock3,
  "demo-frota-terceiro-rodoviario": Container,
  "demo-gestao-nfe": FileSpreadsheet,
  "demo-gestao-projetos": Kanban,
  "demo-headcount": UsersRound,
  "demo-modelo-gestao": Gauge,
  "demo-turnover": UserRoundMinus,
  "central-solicitacoes": PanelsTopLeft,
  "assistente-orcamentario-telegram": Bot,
  "assistente-estudos-ia": BookOpenCheck,
  "integracao-orcamento-protheus": Sheet,
  "extracao-documentacao-operacional": FolderOpen,
  "consolidacao-payroll-provisoes": Files,
  "coleta-pracas-pedagio": Milestone,
  "portal-indicadores": MonitorCog,
  "consulta-fipe-caminhoes": SearchCheck,
  "consulta-automatizada-faturas": ReceiptText,
  "automacao-faturamento": FileStack,
  "importador-notas-fiscais": FileInput,
  "gestao-pizzaria": Pizza,
  "visao-computacional-motorista": Eye,
  "sonora-inteligencia-vocal": AudioLines,
};

const prototypes = new Set(["portal-relatorios-gerenciais", "danfe-form", "portal-estudante"]);
const demos = new Set(["geolocalizacao-navegador", "visao-computacional-motorista"]);

export function projectKind(project: ProjetoCard, locale: Locale) {
  if (prototypes.has(project.slug)) return choose(locale, "Protótipo", "Prototype");
  if (project.relatorioReservado) return choose(locale, "Estudo de caso", "Case study");
  if (demos.has(project.slug)) return choose(locale, "Demonstração", "Demo");
  if (project.automacao) return choose(locale, "Automação", "Automation");
  if (project.categorias[0] === "power-bi" || project.slug === "painel-manutencao-frota") return "Dashboard";
  return choose(locale, "Produto", "Product");
}

export function Cover({ project, variant }: { project: ProjetoCard; variant: number }) {
  const Icon = icons[project.slug] ?? PanelsTopLeft;
  const number = Object.keys(icons).indexOf(project.slug);
  return <div className="cover" aria-hidden="true">
    {project.relatorioReservado ? <div className="project-visual report-cover" />
      : <ProjectVisual category={project.categorias[0]} variant={number < 0 ? variant : number} />}
    <div className="cover-symbol"><Icon size={50} strokeWidth={1.45} /></div>
  </div>;
}
