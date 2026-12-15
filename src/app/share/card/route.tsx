import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getProjeto } from "@/lib/catalogo";
import { localizeProject, profileCopy } from "@/k1/content";
import { choose } from "@/k1/locale";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const locale = params.get("lang") === "en" ? "en" : "pt-BR";
  const kind = params.get("kind");
  const copy = profileCopy(locale);
  const source = kind === "case" ? getProjeto(params.get("slug") ?? "") : undefined;
  if (kind === "case" && !source) return new Response(null, { status: 404 });
  const project = source && localizeProject(source, locale);
  const title = project?.nome ?? (kind === "catalog" ? choose(locale, "Projetos", "Projects") : kind === "lab" ? choose(locale, "Laboratório de dados", "Data lab") : copy.role);
  const description = (project?.resumo ?? copy.pitch).slice(0, 205);
  const brand = await readFile(join(process.cwd(), "src", "app", "icon.png"));
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "66px 76px", color: "#f3f7ff", backgroundColor: "#071730", borderBottom: "9px solid #8db9ff" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders this element to an image */}
        <img src={`data:image/png;base64,${brand.toString("base64")}`} width={72} height={72} alt="" />Kauan Tavares
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: title.length > 65 ? 58 : 78, fontWeight: 700, lineHeight: 1.03, letterSpacing: -3 }}>{title}</div>
        <div style={{ fontSize: 27, lineHeight: 1.4, color: "#b7c7e4" }}>{description}</div>
      </div>
      <div style={{ color: "#8db9ff", fontSize: 20, letterSpacing: 2 }}>{choose(locale, "AUTOMAÇÃO · DESENVOLVIMENTO · DADOS", "AUTOMATION · DEVELOPMENT · DATA")}</div>
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" } },
  );
}
