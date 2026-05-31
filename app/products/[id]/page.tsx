import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Card, DemandChart, InsightList, MetricCard, OnboardingNote, PageHeader, RiskScoreCard, TrendMeter } from "@/components/ui";
import { formatCurrency, getProduct, products, salesChange } from "@/lib/data";
import { demandRisk, getInsightsForProduct } from "@/lib/insights";
import { demandSeries, inventoryRiskScore, productProfile, riskLabel, riskTone } from "@/lib/analytics";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const productInsights = getInsightsForProduct(product);
  const stockCoverage = Math.round((product.stock / product.demandForecast) * 30);
  const profile = productProfile(product);

  return (
    <>
      <PageHeader
        title={product.name}
        subtitle={`${product.category} product intelligence: demand forecast, trend signal, pricing position, inventory posture, and recommended actions.`}
        action={
          <Link href="/products" className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Back to products
          </Link>
        }
      />
      <OnboardingNote title="How to demo Product Detail">
        Use this page to prove recommendations are explainable: each action includes ROI, confidence, evidence, and the business reason behind the recommendation.
      </OnboardingNote>
      <div className="grid metric-grid gap-4">
        <MetricCard label="Price" value={formatCurrency(product.price)} detail={`Category avg ${formatCurrency(product.categoryAveragePrice)}`} tone="blue" />
        <MetricCard label="30d sales" value={product.salesLast30.toString()} detail={`${salesChange(product)}% versus previous period`} delta={`${salesChange(product)}%`} tone={salesChange(product) >= 0 ? "green" : "red"} />
        <MetricCard label="Demand forecast" value={product.demandForecast.toString()} detail="Predicted units next 30 days" tone="teal" />
        <MetricCard label="Stock coverage" value={`${stockCoverage} days`} detail={`${product.stock} units on hand`} tone={stockCoverage < 10 ? "red" : "amber"} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_24rem]">
        <Card>
          <h2 className="text-lg font-bold">Demand Prediction</h2>
          <p className="mt-1 text-sm text-muted">Fake weekly demand chart for this product using the mock trend and forecast signals.</p>
          <div className="mt-4">
            <DemandChart data={demandSeries(product)} />
          </div>
        </Card>
        <RiskScoreCard product={product} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_24rem]">
        <Card>
          <h2 className="text-lg font-bold">Product Signals</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-muted">Trend score</p>
              <div className="mt-3">
                <TrendMeter value={product.trendScore} />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted">Inventory risk</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge tone={demandRisk(product) === "Critical" ? "red" : demandRisk(product) === "Watch" ? "amber" : "green"}>
                  {demandRisk(product)}
                </Badge>
                <Badge tone={riskTone(inventoryRiskScore(product))}>{riskLabel(inventoryRiskScore(product))} risk</Badge>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted">Gross margin</p>
              <p className="mt-2 text-2xl font-bold">{product.margin}%</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted">Returns rate</p>
              <p className="mt-2 text-2xl font-bold">{product.returnsRate}%</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted">Rating</p>
              <p className="mt-2 text-2xl font-bold">{product.rating}/5</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted">Supplier lead time</p>
              <p className="mt-2 text-2xl font-bold">{product.supplierLeadDays} days</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted">Primary channel</p>
              <p className="mt-2 text-2xl font-bold">{profile.primaryChannel}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted">Conversion rate</p>
              <p className="mt-2 text-2xl font-bold">{profile.conversionRate}%</p>
            </div>
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold">Recommended Actions</h2>
          <p className="mt-1 text-sm text-muted">Generated by the local rule engine with ROI, confidence, and rationale.</p>
          <div className="mt-4">
            {productInsights.length > 0 ? (
              <InsightList insights={productInsights} />
            ) : (
              <p className="rounded-lg bg-slate-50 p-4 text-sm text-muted">No urgent rules triggered for this product.</p>
            )}
          </div>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card>
          <p className="text-sm font-semibold text-muted">SKU</p>
          <p className="mt-2 text-2xl font-bold">{profile.sku}</p>
          <p className="mt-1 text-sm text-slate-500">{profile.supplier}</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted">Seasonality</p>
          <p className="mt-2 text-2xl font-bold">{profile.seasonality}</p>
          <p className="mt-1 text-sm text-slate-500">Mock merchandising profile</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted">30d ad spend</p>
          <p className="mt-2 text-2xl font-bold">{formatCurrency(profile.adSpend)}</p>
          <p className="mt-1 text-sm text-slate-500">Used for demo ROI context</p>
        </Card>
      </div>
    </>
  );
}
