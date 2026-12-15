import type { CategoriaId } from "@/content/tipos";

const bars = [23, 37, 30, 59, 52, 72, 63, 90, 78, 100];

export function ProjectVisual({ category, variant = 0 }: { category: CategoriaId; variant?: number }) {
  if (category === "power-bi") return <div className="project-visual chart-visual" aria-hidden="true">
    <div className="chart-grid" /><div className="chart-bars">{bars.map((height, index) => <i key={index} style={{ height: `${(height + variant * 13) % 77 + 22}%` }} />)}</div>
    <div className="chart-orbit" />
  </div>;
  if (category === "power-automate" || category === "power-apps") return <div className="project-visual flow-visual" data-category={category} aria-hidden="true">
    <div className="flow-wire" />{[0, 1, 2, 3].map(index => <i key={index} style={{ "--i": index } as React.CSSProperties}><b /></i>)}
  </div>;
  return <div className="project-visual panel-visual" data-category={category} aria-hidden="true">
    <div className="mock-window"><div className="mock-top"><i /><i /><i /></div><div className="mock-layout"><i /><div>{[0, 1, 2, 3].map(index => <b key={index} style={{ width: `${44 + (variant * 9 + index * 17) % 52}%` }} />)}</div></div></div>
    <div className="mock-glow" />
  </div>;
}
