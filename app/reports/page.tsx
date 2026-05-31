import { BarChart, Card, ExportPanel, OnboardingNote, PageHeader } from "@/components/ui";
import { products, formatCurrency } from "@/lib/data";
import { insights } from "@/lib/insights";
import { categoryRollup } from "@/lib/analytics";

export default function ReportsPage() {
  const categories = categoryRollup();
  const totalRevenue = categories.reduce((sum, item) => sum + item.revenue, 0);

  return (
    <>
      <PageHeader title="Reports" subtitle="Simple executive reporting for merchandising, pricing, inventory, and growth planning." />
      <OnboardingNote title="How to demo Reports">
        Position this as the executive snapshot: category performance, inventory exposure, recommendation mix, and a future export workflow without real PDF generation yet.
      </OnboardingNote>
      <div className="mb-6">
        <ExportPanel />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold">Revenue by Category</h2>
          <p className="mb-5 mt-1 text-sm text-muted">Mock 30-day revenue signal: {formatCurrency(totalRevenue)}.</p>
          <BarChart data={categories.map((item) => ({ label: item.category, value: Math.round(item.revenue / 1000) }))} />
        </Card>
        <Card>
          <h2 className="text-lg font-bold">Inventory by Category</h2>
          <p className="mb-5 mt-1 text-sm text-muted">Units currently on hand across all products.</p>
          <BarChart data={categories.map((item) => ({ label: item.category, value: item.stock }))} />
        </Card>
      </div>
      <Card className="mt-6">
        <h2 className="text-lg font-bold">Insight Mix</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          {[
            { label: "Inventory", value: insights.filter((insight) => insight.type === "inventory").length },
            { label: "Pricing", value: insights.filter((insight) => insight.type === "pricing").length },
            { label: "Trend", value: insights.filter((insight) => insight.type === "trend").length },
            { label: "Operational alerts", value: insights.filter((insight) => insight.priority === "High").length }
          ].map((item) => (
            <div key={item.label} className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-muted">{item.label}</p>
              <p className="mt-2 text-3xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
