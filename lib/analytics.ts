import { Product, products, salesChange } from "./data";

export type DemandPoint = {
  label: string;
  actual: number;
  predicted: number;
};

export function inventoryRiskScore(product: Product) {
  const coverageRisk = Math.max(0, 1 - product.stock / Math.max(product.demandForecast, 1)) * 45;
  const reorderRisk = product.stock <= product.reorderPoint ? 25 : Math.max(0, 1 - product.reorderPoint / product.stock) * 10;
  const trendRisk = (product.trendScore / 100) * 20;
  const leadRisk = Math.min(product.supplierLeadDays / 30, 1) * 10;
  return Math.min(100, Math.round(coverageRisk + reorderRisk + trendRisk + leadRisk));
}

export function riskLabel(score: number) {
  if (score >= 75) return "Critical";
  if (score >= 55) return "High";
  if (score >= 35) return "Watch";
  return "Stable";
}

export function riskTone(score: number): "red" | "amber" | "blue" | "green" {
  if (score >= 75) return "red";
  if (score >= 55) return "amber";
  if (score >= 35) return "blue";
  return "green";
}

export function demandSeries(product: Product): DemandPoint[] {
  const momentum = salesChange(product) / 100;
  const base = product.salesPrevious30 / 4;
  return ["W-3", "W-2", "W-1", "Now", "W+1", "W+2", "W+3", "W+4"].map((label, index) => {
    const actualFactor = 0.86 + index * 0.04 + Math.sin(index + product.trendScore / 20) * 0.05;
    const predictedFactor = 1 + momentum * 0.55 + (product.trendScore - 50) / 420 + index * 0.035;
    return {
      label,
      actual: Math.max(8, Math.round(base * actualFactor)),
      predicted: Math.max(10, Math.round((product.demandForecast / 4) * predictedFactor))
    };
  });
}

export function portfolioDemandSeries(): DemandPoint[] {
  const totals = products.reduce(
    (acc, product) => {
      acc.actual += product.salesLast30;
      acc.predicted += product.demandForecast;
      return acc;
    },
    { actual: 0, predicted: 0 }
  );

  return ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"].map((label, index) => ({
    label,
    actual: Math.round((totals.actual / 8) * (0.82 + index * 0.045 + Math.sin(index) * 0.04)),
    predicted: Math.round((totals.predicted / 8) * (0.92 + index * 0.035 + Math.cos(index) * 0.035))
  }));
}

export function categoryRollup() {
  return Object.entries(
    products.reduce<Record<string, { sales: number; revenue: number; stock: number; trend: number; count: number }>>((acc, product) => {
      acc[product.category] ??= { sales: 0, revenue: 0, stock: 0, trend: 0, count: 0 };
      acc[product.category].sales += product.salesLast30;
      acc[product.category].revenue += product.salesLast30 * product.price;
      acc[product.category].stock += product.stock;
      acc[product.category].trend += product.trendScore;
      acc[product.category].count += 1;
      return acc;
    }, {})
  ).map(([category, item]) => ({
    category,
    sales: item.sales,
    revenue: item.revenue,
    stock: item.stock,
    trend: Math.round(item.trend / item.count)
  }));
}

export function productProfile(product: Product) {
  const channels = ["Shopify", "Amazon", "TikTok Shop", "Wholesale", "Retail marketplace"];
  const suppliers = ["Northstar Supply", "Urban Merch Co.", "Atlas Imports", "Brightline Goods", "Harbor & Co."];
  const seasons = ["Evergreen", "Spring lift", "Summer peak", "Holiday peak", "Back-to-school"];
  const index = product.id.length + product.category.length;

  return {
    sku: `${product.category.slice(0, 3).toUpperCase()}-${String(index * 37).slice(0, 4)}`,
    primaryChannel: channels[index % channels.length],
    supplier: suppliers[index % suppliers.length],
    seasonality: seasons[index % seasons.length],
    conversionRate: Number((2.1 + (product.trendScore % 28) / 10).toFixed(1)),
    adSpend: Math.round(product.salesLast30 * product.price * (product.trendScore > 75 ? 0.08 : 0.04))
  };
}

export function businessImpactSummary() {
  const revenue = products.reduce((sum, product) => sum + product.price * product.salesLast30, 0);
  const predictedRevenue = products.reduce((sum, product) => sum + product.price * product.demandForecast, 0);
  const stockoutExposure = products.reduce((sum, product) => {
    const missingUnits = Math.max(product.demandForecast - product.stock, 0);
    return sum + missingUnits * product.price * (product.margin / 100);
  }, 0);
  const trappedCash = products.reduce((sum, product) => {
    const excessUnits = Math.max(product.stock - product.reorderPoint * 2, 0);
    return sum + excessUnits * product.price * (1 - product.margin / 100);
  }, 0);

  return {
    revenue,
    predictedRevenue,
    growthOpportunity: Math.max(predictedRevenue - revenue, 0),
    stockoutExposure: Math.round(stockoutExposure),
    trappedCash: Math.round(trappedCash)
  };
}
