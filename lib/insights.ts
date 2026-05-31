import { Product, products, salesChange } from "./data";

export type InsightType = "inventory" | "pricing" | "trend" | "alert";
export type InsightPriority = "High" | "Medium" | "Low";

export type Insight = {
  product: Product;
  title: string;
  description: string;
  explanation: string;
  evidence: string[];
  type: InsightType;
  priority: InsightPriority;
  confidence: number;
  roiEstimate: number;
  impactMetric: string;
};

function grossProfit(product: Product, units: number) {
  return product.price * units * (product.margin / 100);
}

function confidenceFrom(product: Product, base: number) {
  const trendSignal = product.trendScore >= 75 ? 8 : product.trendScore >= 55 ? 4 : 0;
  const volatilityPenalty = Math.abs(salesChange(product)) > 45 ? 4 : 0;
  const returnPenalty = product.returnsRate > 6 ? 3 : 0;
  return Math.max(62, Math.min(96, Math.round(base + trendSignal - volatilityPenalty - returnPenalty)));
}

export function getInsightsForProduct(product: Product): Insight[] {
  const insights: Insight[] = [];
  const change = salesChange(product);
  const stockGap = Math.max(product.reorderPoint - product.stock, 0);
  const unmetDemand = Math.max(product.demandForecast - product.stock, 0);

  if (product.stock <= product.reorderPoint && product.trendScore >= 75) {
    insights.push({
      product,
      title: "Restock immediately",
      description: "Low stock and strong trend score indicate near-term demand risk.",
      explanation: "The SKU is below its reorder point while predicted demand is higher than available stock, so delaying replenishment may create avoidable stockouts.",
      evidence: [
        `${product.stock} units on hand vs ${product.reorderPoint} reorder point`,
        `${product.demandForecast} units forecast for the next 30 days`,
        `${product.trendScore}/100 trend score`
      ],
      type: "inventory",
      priority: "High",
      confidence: confidenceFrom(product, 82),
      roiEstimate: Math.round(grossProfit(product, Math.min(unmetDemand || stockGap, product.demandForecast * 0.35))),
      impactMetric: `${Math.max(unmetDemand, stockGap)} units at risk`
    });
  }

  if (change < -15 && product.stock >= product.reorderPoint * 2) {
    const markdownRate = 0.12;
    const expectedLiftUnits = Math.round(product.stock * 0.18);
    insights.push({
      product,
      title: "Discount recommended",
      description: "Sales are falling while stock is high. Use a markdown or bundle.",
      explanation: "Sales velocity has slowed while inventory remains well above the reorder point, so a controlled promotion can release cash without over-discounting the full position.",
      evidence: [
        `${change}% sales change vs previous 30 days`,
        `${product.stock} units on hand`,
        `${Math.round(product.stock / product.reorderPoint)}x reorder-point coverage`
      ],
      type: "pricing",
      priority: "High",
      confidence: confidenceFrom(product, 78),
      roiEstimate: Math.round(product.price * expectedLiftUnits * (product.margin / 100 - markdownRate)),
      impactMetric: `${expectedLiftUnits} units expected sell-through`
    });
  }

  if (product.trendScore >= 75 && product.price < product.categoryAveragePrice * 0.9) {
    const priceGap = product.categoryAveragePrice - product.price;
    const lift = Math.min(priceGap * 0.45, product.price * 0.12);
    insights.push({
      product,
      title: "Increase price",
      description: "Demand momentum is high and the product is priced below category average.",
      explanation: "The product has strong demand momentum and is priced materially below comparable products, creating room to improve margin while demand is still strong.",
      evidence: [
        `${product.trendScore}/100 trend score`,
        `${Math.round((1 - product.price / product.categoryAveragePrice) * 100)}% below category average price`,
        `${product.margin}% gross margin`
      ],
      type: "pricing",
      priority: "High",
      confidence: confidenceFrom(product, 76),
      roiEstimate: Math.round(lift * Math.min(product.demandForecast, product.stock + product.demandForecast * 0.25)),
      impactMetric: `+${Math.round((lift / product.price) * 100)}% price test`
    });
  }

  if (change >= 25 || product.trendScore >= 70) {
    const promotedUnits = Math.round(product.demandForecast * 0.16);
    insights.push({
      product,
      title: "Promote now",
      description: "Rising trend signals a good window for merchandising and ad spend.",
      explanation: "Momentum is strong enough to justify homepage placement, email inclusion, or a small paid campaign while conversion intent is likely elevated.",
      evidence: [
        `${change >= 0 ? "+" : ""}${change}% sales change`,
        `${product.trendScore}/100 trend score`,
        `${product.rating}/5 customer rating`
      ],
      type: "trend",
      priority: change >= 35 || product.trendScore >= 85 ? "High" : product.trendScore >= 75 ? "Medium" : "Low",
      confidence: confidenceFrom(product, change >= 35 ? 80 : 70),
      roiEstimate: Math.round(grossProfit(product, promotedUnits) * 0.72),
      impactMetric: `${promotedUnits} incremental units`
    });
  }

  return insights;
}

export const insights = products.flatMap(getInsightsForProduct).sort((a, b) => {
  const order: Record<InsightPriority, number> = { High: 0, Medium: 1, Low: 2 };
  return order[a.priority] - order[b.priority] || b.roiEstimate - a.roiEstimate || b.confidence - a.confidence;
});

export const operationalAlerts = insights.filter((insight) => insight.priority === "High").slice(0, 10);

export function demandRisk(product: Product) {
  const coverage = product.stock / Math.max(product.demandForecast, 1);
  if (coverage < 0.25) return "Critical";
  if (coverage < 0.5) return "Watch";
  return "Healthy";
}
