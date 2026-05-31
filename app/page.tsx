import Link from "next/link";
import { BarChart, Card, DemandChart, MetricCard, OnboardingNote, ProductTable, RecommendationGrid, SectionHeader, TrendCard } from "@/components/ui";
import { products, formatCurrency, salesChange } from "@/lib/data";
import { insights, operationalAlerts } from "@/lib/insights";
import { businessImpactSummary, categoryRollup, portfolioDemandSeries } from "@/lib/analytics";
import { activeDemoStore, howItWorksSteps, keyBenefits } from "@/lib/demo";

export default function DashboardPage() {
  const impact = businessImpactSummary();
  const revenue = impact.revenue;
  const forecast = products.reduce((sum, product) => sum + product.demandForecast, 0);
  const lowStock = products.filter((product) => product.stock <= product.reorderPoint).length;
  const recommendationRoi = insights.reduce((sum, insight) => sum + insight.roiEstimate, 0);
  const topCategories = categoryRollup()
    .map((item) => ({ label: item.category, value: item.sales }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);
  const topTrends = [...products].sort((a, b) => b.trendScore - a.trendScore).slice(0, 4);
  const avgGrowth = Math.round(products.reduce((sum, product) => sum + salesChange(product), 0) / products.length);

  return (
    <>
      <section className="mb-8 overflow-hidden rounded-lg bg-slate-950 p-6 text-white shadow-soft sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-teal-300">Pitch demo</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">AI Commerce Intelligence</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
              AI Commerce Intelligence helps online stores predict demand, avoid stockouts, optimize pricing, and catch trends before competitors.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/today" className="rounded-lg bg-teal-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-teal-300">
                Start demo
              </Link>
              <Link href="/reports" className="rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15">
                View reports
              </Link>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-xs font-semibold text-slate-300">Demo store</p>
              <p className="mt-2 text-xl font-bold">{activeDemoStore.name}</p>
              <p className="mt-1 text-sm text-slate-300">{activeDemoStore.segment}</p>
            </div>
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-xs font-semibold text-slate-300">Monthly revenue</p>
              <p className="mt-2 text-xl font-bold">{formatCurrency(activeDemoStore.monthlyRevenue)}</p>
              <p className="mt-1 text-sm text-slate-300">{activeDemoStore.orders.toLocaleString()} monthly orders</p>
            </div>
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-xs font-semibold text-slate-300">Conversion rate</p>
              <p className="mt-2 text-xl font-bold">{activeDemoStore.conversionRate}%</p>
              <p className="mt-1 text-sm text-slate-300">{formatCurrency(activeDemoStore.averageOrderValue)} AOV</p>
            </div>
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-xs font-semibold text-slate-300">Stockout rate</p>
              <p className="mt-2 text-xl font-bold">{activeDemoStore.stockoutRate}%</p>
              <p className="mt-1 text-sm text-slate-300">{activeDemoStore.grossMargin}% gross margin</p>
            </div>
          </div>
        </div>
      </section>
      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <SectionHeader title="How it works" subtitle="A static demo of the decision workflow an e-commerce operator would use every morning." />
          <div className="space-y-3">
            {howItWorksSteps.map((step, index) => (
              <div key={step} className="flex gap-3 rounded-lg bg-slate-50 p-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-ink text-xs font-bold text-white">{index + 1}</span>
                <p className="text-sm leading-6 text-slate-700">{step}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionHeader title="Key benefits" subtitle="The demo is designed to make business value obvious in under five minutes." />
          <div className="grid gap-3 sm:grid-cols-2">
            {keyBenefits.map((benefit) => (
              <div key={benefit} className="rounded-lg border border-line bg-white p-3">
                <p className="text-sm font-semibold leading-6 text-ink">{benefit}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <OnboardingNote title="How to demo this dashboard">
        Start with the business value panel, open the recommendation cards to show ROI and confidence, then finish with the daily action queue and report export preview.
      </OnboardingNote>
      <Card className="mb-6 overflow-hidden bg-slate-950 text-white">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-teal-300">Business value</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Prioritize the next {formatCurrency(Math.round(recommendationRoi / 1000) * 1000)} of profit-impact actions.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
              The demo shows which products to restock, discount, raise price on, or promote, with estimated ROI, confidence, and the reason behind each recommendation.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-xs font-semibold text-slate-300">Stockout exposure</p>
              <p className="mt-2 text-2xl font-bold">{formatCurrency(impact.stockoutExposure)}</p>
            </div>
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-xs font-semibold text-slate-300">Trapped cash</p>
              <p className="mt-2 text-2xl font-bold">{formatCurrency(impact.trappedCash)}</p>
            </div>
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-xs font-semibold text-slate-300">Recommendation ROI</p>
              <p className="mt-2 text-2xl font-bold">{formatCurrency(recommendationRoi)}</p>
            </div>
          </div>
        </div>
      </Card>
      <div className="grid metric-grid gap-4">
        <MetricCard label="30d revenue signal" value={formatCurrency(revenue)} detail="Based on mock sales velocity" delta={`+${Math.max(avgGrowth, 1)}%`} tone="teal" />
        <MetricCard label="Forecast units" value={forecast.toLocaleString()} detail="Predicted demand next 30 days" delta="+18%" tone="blue" />
        <MetricCard label="Actionable insights" value={insights.length.toString()} detail="Rule-based recommendations" delta={`${operationalAlerts.length} urgent`} tone="amber" />
        <MetricCard label="Low-stock SKUs" value={lowStock.toString()} detail="At or below reorder point" delta="restock queue" tone="red" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">Demand Prediction</h2>
              <p className="text-sm text-muted">Fake portfolio-level actuals versus predicted demand.</p>
            </div>
          </div>
          <DemandChart data={portfolioDemandSeries()} />
        </Card>
        <Card>
          <h2 className="text-lg font-bold">Operational Alerts</h2>
          <p className="mt-1 text-sm text-muted">Highest-priority inventory and pricing issues.</p>
          <div className="mt-5 space-y-3">
            {operationalAlerts.slice(0, 5).map((alert, index) => (
              <div key={`${alert.product.id}-${index}`} className="rounded-lg border border-line bg-slate-50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-ink">{alert.title}</p>
                  <span className="text-xs font-bold uppercase tracking-wide text-rose-600">{alert.priority}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{alert.product.name}</p>
                <p className="mt-2 text-xs font-semibold text-slate-600">{formatCurrency(alert.roiEstimate)} ROI est. - {alert.confidence}% confidence</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="mt-6">
        <SectionHeader title="Recommendation Engine" subtitle="Explainable rule cards ranked by priority, ROI estimate, and confidence." />
        <RecommendationGrid insights={insights.slice(0, 4)} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <Card>
          <h2 className="text-lg font-bold">Category Demand</h2>
          <p className="mb-5 mt-1 text-sm text-muted">Sales units by category in the last 30 days.</p>
          <BarChart data={topCategories} />
        </Card>
        <div>
          <h2 className="mb-4 text-lg font-bold">Trend Cards</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {topTrends.map((product) => (
              <TrendCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6">
        <div className="mb-4">
          <h2 className="text-xl font-bold">High Momentum Products</h2>
          <p className="mt-1 text-sm text-muted">Products sorted by trend strength for merchandising review.</p>
        </div>
        <ProductTable products={[...products].sort((a, b) => b.trendScore - a.trendScore).slice(0, 8)} />
      </div>
    </>
  );
}
