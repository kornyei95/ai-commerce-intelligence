import { MetricCard, OnboardingNote, PageHeader, ProductTable } from "@/components/ui";
import { products } from "@/lib/data";
import { inventoryRiskScore } from "@/lib/analytics";

export default function ProductsPage() {
  const critical = products.filter((product) => inventoryRiskScore(product) >= 75).length;
  const avgTrend = Math.round(products.reduce((sum, product) => sum + product.trendScore, 0) / products.length);

  return (
    <>
      <PageHeader title="Products" subtitle="Browse the mock catalog and inspect demand, price, stock, sales velocity, and trend score for each SKU." />
      <OnboardingNote title="How to demo Products">
        Show that every SKU has demand, trend, inventory risk, and sales context in one table. Click any product to open a deeper recommendation story.
      </OnboardingNote>
      <div className="mb-6 grid metric-grid gap-4">
        <MetricCard label="Catalog size" value={products.length.toString()} detail="Mock SKUs under monitoring" tone="blue" />
        <MetricCard label="Average trend" value={avgTrend.toString()} detail="Portfolio momentum score" tone="teal" />
        <MetricCard label="Critical risk" value={critical.toString()} detail="Needs same-day attention" tone="red" />
      </div>
      <ProductTable products={products} />
    </>
  );
}
