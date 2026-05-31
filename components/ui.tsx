import Link from "next/link";
import { Product, formatCurrency, salesChange } from "@/lib/data";
import { Insight, InsightPriority } from "@/lib/insights";
import { DemandPoint, inventoryRiskScore, riskLabel, riskTone } from "@/lib/analytics";
import { activeDemoStore, demoStores } from "@/lib/demo";

export function PageHeader({ title, subtitle, action, eyebrow = "AI Commerce Intelligence" }: { title: string; subtitle: string; action?: React.ReactNode; eyebrow?: string }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-teal-600">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-white/70 bg-white/90 p-5 shadow-soft ring-1 ring-slate-900/[0.03] backdrop-blur ${className}`}>{children}</section>;
}

export function DemoModeBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
      Demo Mode
    </span>
  );
}

export function StoreSelector() {
  return (
    <div className="rounded-lg border border-line bg-white p-3 shadow-sm">
      <label className="block text-xs font-bold uppercase tracking-[0.16em] text-slate-500" htmlFor="demo-store">
        Demo store
      </label>
      <select id="demo-store" className="mt-2 w-full rounded-md border border-line bg-slate-50 px-3 py-2 text-sm font-semibold text-ink" defaultValue={activeDemoStore.name}>
        {demoStores.map((store) => (
          <option key={store.name}>{store.name}</option>
        ))}
      </select>
      <p className="mt-2 text-xs leading-5 text-muted">{activeDemoStore.segment}</p>
    </div>
  );
}

export function OnboardingNote({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 rounded-lg border border-blue-100 bg-blue-50/80 p-4">
      <p className="text-sm font-bold text-blue-900">{title}</p>
      <p className="mt-1 text-sm leading-6 text-blue-800">{children}</p>
    </div>
  );
}

export function ExportPanel() {
  return (
    <Card className="border-slate-200">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold">Report Export</h2>
          <p className="mt-1 text-sm leading-6 text-muted">Preview the export workflow for investor or operator demos. PDF and CSV generation are intentionally mocked for now.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white opacity-80" type="button">
            Export PDF soon
          </button>
          <button className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-slate-700" type="button">
            Schedule weekly report
          </button>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {["Executive summary", "Pricing actions", "Inventory risk"].map((item) => (
          <div key={item} className="rounded-lg bg-slate-50 p-3">
            <p className="text-sm font-semibold text-ink">{item}</p>
            <p className="mt-1 text-xs leading-5 text-muted">Included in demo export preview.</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function SectionHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-ink">{title}</h2>
        {subtitle ? <p className="mt-1 text-sm leading-6 text-muted">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function MetricCard({ label, value, detail, delta, tone = "teal" }: { label: string; value: string; detail: string; delta?: string; tone?: "teal" | "blue" | "amber" | "red" | "green" }) {
  const accents = {
    teal: "from-teal-500 to-cyan-500",
    blue: "from-blue-500 to-indigo-500",
    amber: "from-amber-500 to-orange-500",
    red: "from-rose-500 to-red-500",
    green: "from-emerald-500 to-teal-500"
  };
  return (
    <Card className="relative overflow-hidden">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accents[tone]}`} />
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-muted">{label}</p>
        {delta ? <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">{delta}</span> : null}
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-ink">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{detail}</p>
    </Card>
  );
}

export function Badge({ children, tone = "slate" }: { children: React.ReactNode; tone?: "slate" | "green" | "amber" | "red" | "blue" | "teal" }) {
  const tones = {
    slate: "bg-slate-100 text-slate-700",
    green: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-800",
    red: "bg-rose-100 text-rose-700",
    blue: "bg-blue-100 text-blue-700",
    teal: "bg-teal-100 text-teal-700"
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

export function PriorityBadge({ priority }: { priority: InsightPriority }) {
  const tone = priority === "High" ? "red" : priority === "Medium" ? "amber" : "blue";
  return <Badge tone={tone}>{priority}</Badge>;
}

export function InsightList({ insights: rows }: { insights: Insight[] }) {
  if (rows.length === 0) {
    return <EmptyState title="No recommendations yet" description="The current filters did not trigger any rule-based actions." />;
  }

  return (
    <div className="space-y-3">
      {rows.map((insight, index) => (
        <Link
          href={`/products/${insight.product.id}`}
          key={`${insight.product.id}-${insight.title}-${index}`}
          className="block rounded-lg border border-line bg-white p-4 transition hover:border-teal-300 hover:shadow-soft"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-ink">{insight.title}</p>
              <p className="mt-1 text-sm text-muted">{insight.product.name}</p>
            </div>
            <PriorityBadge priority={insight.priority} />
          </div>
          <p className="mt-3 text-sm text-slate-600">{insight.explanation}</p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
            <div className="rounded-md bg-slate-50 p-2">
              <p className="font-semibold text-muted">ROI est.</p>
              <p className="mt-1 font-bold text-ink">{formatCurrency(insight.roiEstimate)}</p>
            </div>
            <div className="rounded-md bg-slate-50 p-2">
              <p className="font-semibold text-muted">Confidence</p>
              <p className="mt-1 font-bold text-ink">{insight.confidence}%</p>
            </div>
            <div className="rounded-md bg-slate-50 p-2">
              <p className="font-semibold text-muted">Impact</p>
              <p className="mt-1 font-bold text-ink">{insight.impactMetric}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function RecommendationGrid({ insights: rows }: { insights: Insight[] }) {
  if (rows.length === 0) {
    return <EmptyState title="No recommendation cards" description="Once a product crosses a rule threshold, recommendations will appear here." />;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {rows.map((insight, index) => (
        <Link
          href={`/products/${insight.product.id}`}
          key={`${insight.product.id}-${insight.title}-${index}`}
          className="group rounded-lg border border-line bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-soft"
        >
          <div className="flex items-center justify-between gap-3">
            <Badge tone={insight.type === "inventory" ? "red" : insight.type === "pricing" ? "amber" : "teal"}>{insight.type}</Badge>
            <PriorityBadge priority={insight.priority} />
          </div>
          <p className="mt-4 text-lg font-bold text-ink group-hover:text-teal-700">{insight.title}</p>
          <p className="mt-1 text-sm font-medium text-slate-500">{insight.product.name}</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">{insight.description}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-md bg-slate-50 p-2">
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted">ROI</p>
              <p className="mt-1 text-sm font-bold text-ink">{formatCurrency(insight.roiEstimate)}</p>
            </div>
            <div className="rounded-md bg-slate-50 p-2">
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Confidence</p>
              <p className="mt-1 text-sm font-bold text-ink">{insight.confidence}%</p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500">{insight.explanation}</p>
        </Link>
      ))}
    </div>
  );
}

export function ProductTable({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <EmptyState title="No products to show" description="Try a broader filter or add products to the mock catalog." />;
  }

  return (
    <div className="table-scroll overflow-x-auto rounded-lg border border-line bg-white shadow-soft">
      <table className="min-w-full divide-y divide-line text-sm">
        <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3">Product</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Price</th>
            <th className="px-4 py-3">Stock</th>
            <th className="px-4 py-3">Risk</th>
            <th className="px-4 py-3">30d Sales</th>
            <th className="px-4 py-3">Trend</th>
            <th className="px-4 py-3">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-ink">
                <Link href={`/products/${product.id}`} className="hover:text-teal-700">
                  {product.name}
                </Link>
              </td>
              <td className="px-4 py-3 text-muted">{product.category}</td>
              <td className="px-4 py-3">{formatCurrency(product.price)}</td>
              <td className="px-4 py-3">
                <span className={product.stock <= product.reorderPoint ? "font-semibold text-rose-700" : ""}>{product.stock}</span>
              </td>
              <td className="px-4 py-3">
                <Badge tone={riskTone(inventoryRiskScore(product))}>{inventoryRiskScore(product)} {riskLabel(inventoryRiskScore(product))}</Badge>
              </td>
              <td className="px-4 py-3">
                {product.salesLast30} <span className={salesChange(product) >= 0 ? "text-emerald-600" : "text-rose-600"}>({salesChange(product)}%)</span>
              </td>
              <td className="px-4 py-3">
                <TrendMeter value={product.trendScore} />
              </td>
              <td className="px-4 py-3">
                <Link href={`/products/${product.id}`} className="font-semibold text-teal-700 hover:text-teal-900">
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TrendMeter({ value }: { value: number }) {
  return (
    <div className="flex min-w-32 items-center gap-2">
      <div className="h-2 flex-1 rounded-full bg-slate-100">
        <div className="h-2 rounded-full bg-teal-500" style={{ width: `${value}%` }} />
      </div>
      <span className="w-8 text-right text-xs font-semibold text-slate-600">{value}</span>
    </div>
  );
}

export function TrendCard({ product }: { product: Product }) {
  const change = salesChange(product);
  return (
    <Link href={`/products/${product.id}`} className="rounded-lg border border-line bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-bold text-ink">{product.name}</p>
          <p className="mt-1 text-sm text-muted">{product.category}</p>
        </div>
        <Badge tone={change >= 0 ? "green" : "red"}>{change >= 0 ? "+" : ""}{change}%</Badge>
      </div>
      <div className="mt-5">
        <TrendMeter value={product.trendScore} />
      </div>
      <p className="mt-4 text-sm text-slate-600">{product.demandForecast} predicted units, {product.stock} in stock.</p>
    </Link>
  );
}

export function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((item) => item.value), 1);
  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item.label} className="grid grid-cols-[7rem_1fr_3rem] items-center gap-3 text-sm">
          <span className="truncate text-muted">{item.label}</span>
          <div className="h-3 rounded-full bg-slate-100">
            <div className="h-3 rounded-full bg-ink" style={{ width: `${(item.value / max) * 100}%` }} />
          </div>
          <span className="text-right font-semibold">{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export function DemandChart({ data }: { data: DemandPoint[] }) {
  if (data.length === 0) {
    return <EmptyState title="No demand data" description="Demand predictions will render here when time-series data is available." />;
  }

  const width = 640;
  const height = 230;
  const padding = 28;
  const max = Math.max(...data.flatMap((item) => [item.actual, item.predicted]), 1);
  const points = (key: "actual" | "predicted") =>
    data
      .map((item, index) => {
        const x = padding + (index / Math.max(data.length - 1, 1)) * (width - padding * 2);
        const y = height - padding - (item[key] / max) * (height - padding * 2);
        return `${x},${y}`;
      })
      .join(" ");
  const areaPoints = `${padding},${height - padding} ${points("predicted")} ${width - padding},${height - padding}`;

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-64 w-full overflow-visible" role="img" aria-label="Demand prediction chart">
        <defs>
          <linearGradient id="predictionFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((line) => {
          const y = padding + line * ((height - padding * 2) / 3);
          return <line key={line} x1={padding} x2={width - padding} y1={y} y2={y} stroke="#e2e8f0" strokeDasharray="4 6" />;
        })}
        <polygon points={areaPoints} fill="url(#predictionFill)" />
        <polyline points={points("actual")} fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={points("predicted")} fill="none" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((item, index) => {
          const x = padding + (index / Math.max(data.length - 1, 1)) * (width - padding * 2);
          return (
            <text key={item.label} x={x} y={height - 5} textAnchor="middle" className="fill-slate-500 text-[11px] font-semibold">
              {item.label}
            </text>
          );
        })}
      </svg>
      <div className="mt-2 flex gap-5 text-xs font-semibold text-slate-500">
        <span className="inline-flex items-center gap-2"><span className="h-2 w-5 rounded-full bg-teal-700" /> Predicted demand</span>
        <span className="inline-flex items-center gap-2"><span className="h-2 w-5 rounded-full bg-slate-400" /> Actual trend</span>
      </div>
    </div>
  );
}

export function RiskScoreCard({ product }: { product: Product }) {
  const score = inventoryRiskScore(product);
  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Inventory Risk Score</h2>
          <p className="mt-1 text-sm text-muted">Combines stock coverage, trend velocity, reorder point, and lead time.</p>
        </div>
        <Badge tone={riskTone(score)}>{riskLabel(score)}</Badge>
      </div>
      <div className="mt-6 flex items-end gap-4">
        <p className="text-5xl font-bold tracking-tight">{score}</p>
        <p className="pb-2 text-sm font-semibold text-muted">/ 100</p>
      </div>
      <div className="mt-5 h-3 rounded-full bg-slate-100">
        <div className="h-3 rounded-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500" style={{ width: `${score}%` }} />
      </div>
    </Card>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white/70 p-6 text-center">
      <p className="font-semibold text-ink">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{description}</p>
    </div>
  );
}

export function LoadingState({ title = "Loading intelligence", description = "Preparing demand signals and recommendations." }: { title?: string; description?: string }) {
  return (
    <Card>
      <div className="animate-pulse space-y-4">
        <div className="h-4 w-44 rounded bg-slate-200" />
        <div className="h-8 w-64 rounded bg-slate-200" />
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="h-20 rounded bg-slate-100" />
          <div className="h-20 rounded bg-slate-100" />
          <div className="h-20 rounded bg-slate-100" />
        </div>
      </div>
      <p className="mt-5 font-semibold text-ink">{title}</p>
      <p className="mt-1 text-sm text-muted">{description}</p>
    </Card>
  );
}

export function ErrorState({ title = "Something needs attention", description = "The intelligence view could not be prepared. This demo uses local mock data, so retrying should recover quickly." }: { title?: string; description?: string }) {
  return (
    <div className="rounded-lg border border-rose-200 bg-rose-50 p-5">
      <p className="font-semibold text-rose-800">{title}</p>
      <p className="mt-2 text-sm leading-6 text-rose-700">{description}</p>
    </div>
  );
}
