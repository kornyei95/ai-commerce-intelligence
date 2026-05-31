import { BarChart, Card, OnboardingNote, PageHeader, ProductTable, TrendCard } from "@/components/ui";
import { products, salesChange } from "@/lib/data";

export default function TrendsPage() {
  const rising = [...products].sort((a, b) => b.trendScore - a.trendScore).slice(0, 10);
  const movers = [...products].sort((a, b) => salesChange(b) - salesChange(a)).slice(0, 8);

  return (
    <>
      <PageHeader title="Trends" subtitle="Identify products gaining demand momentum and prioritize promotion windows before competitors catch up." />
      <OnboardingNote title="How to demo Trends">
        Use this page to show the merchandising team which products are accelerating and should be featured before competitors react.
      </OnboardingNote>
      <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {rising.slice(0, 4).map((product) => (
          <TrendCard key={product.id} product={product} />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold">Top Trend Scores</h2>
          <p className="mb-5 mt-1 text-sm text-muted">Products with strongest near-term signal.</p>
          <BarChart data={rising.map((product) => ({ label: product.name, value: product.trendScore }))} />
        </Card>
        <Card>
          <h2 className="text-lg font-bold">Fastest Sales Acceleration</h2>
          <p className="mb-5 mt-1 text-sm text-muted">30-day sales growth versus prior period.</p>
          <BarChart data={movers.map((product) => ({ label: product.name, value: Math.max(salesChange(product), 1) }))} />
        </Card>
      </div>
      <div className="mt-6">
        <ProductTable products={rising} />
      </div>
    </>
  );
}
