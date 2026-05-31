import { Card, InsightList, OnboardingNote, PageHeader, RecommendationGrid } from "@/components/ui";
import { insights } from "@/lib/insights";
import { formatCurrency } from "@/lib/data";

export default function TodayPage() {
  const topActions = insights.slice(0, 12);
  const highPriority = insights.filter((insight) => insight.priority === "High");
  const pricing = insights.filter((insight) => insight.type === "pricing");
  const promotion = insights.filter((insight) => insight.type === "trend");
  const todayRoi = topActions.reduce((sum, insight) => sum + insight.roiEstimate, 0);

  return (
    <>
      <PageHeader
        title="What Should I Do Today?"
        subtitle="A prioritized daily action queue generated from stock, trend, sales, and pricing rules, designed for a morning e-commerce operating review."
      />
      <OnboardingNote title="How to demo the daily queue">
        This is the operator workflow: start here every morning, review the top ROI actions, then route restock, pricing, and promotion tasks to the right team.
      </OnboardingNote>
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm font-semibold text-muted">1. Protect revenue</p>
          <p className="mt-2 text-3xl font-bold">{highPriority.length}</p>
          <p className="mt-1 text-sm text-slate-500">High-priority actions first.</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted">2. Tune pricing</p>
          <p className="mt-2 text-3xl font-bold">{pricing.length}</p>
          <p className="mt-1 text-sm text-slate-500">Discount or increase price.</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted">3. Push winners</p>
          <p className="mt-2 text-3xl font-bold">{promotion.length}</p>
          <p className="mt-1 text-sm text-slate-500">Promote rising trends.</p>
        </Card>
      </div>
      <Card className="mb-6 border-teal-100 bg-teal-50/80">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-teal-800">Today&apos;s estimated upside</p>
            <p className="mt-1 text-sm text-teal-700">Complete the top action queue to capture forecasted profit impact from restocks, pricing changes, and promotions.</p>
          </div>
          <p className="text-3xl font-bold text-teal-950">{formatCurrency(todayRoi)}</p>
        </div>
      </Card>
      <RecommendationGrid insights={topActions.slice(0, 4)} />
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_22rem]">
        <InsightList insights={topActions} />
        <Card>
          <h2 className="text-lg font-bold">Operating Rhythm</h2>
          <div className="mt-4 space-y-4 text-sm leading-6 text-slate-600">
            <p>Start with critical restocks, then apply high-confidence pricing actions, then move rising products into campaign slots.</p>
            <p>The MVP uses deterministic rules only, which keeps recommendations explainable while the product data model matures.</p>
          </div>
        </Card>
      </div>
    </>
  );
}
