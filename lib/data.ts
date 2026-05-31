export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  categoryAveragePrice: number;
  stock: number;
  reorderPoint: number;
  salesLast30: number;
  salesPrevious30: number;
  demandForecast: number;
  trendScore: number;
  margin: number;
  rating: number;
  supplierLeadDays: number;
  returnsRate: number;
};

export const products: Product[] = [
  { id: "aurora-sneaker", name: "Aurora Knit Sneaker", category: "Footwear", price: 89, categoryAveragePrice: 103, stock: 22, reorderPoint: 45, salesLast30: 138, salesPrevious30: 92, demandForecast: 172, trendScore: 91, margin: 58, rating: 4.7, supplierLeadDays: 12, returnsRate: 3.2 },
  { id: "summit-jacket", name: "Summit Shell Jacket", category: "Outerwear", price: 149, categoryAveragePrice: 132, stock: 118, reorderPoint: 35, salesLast30: 64, salesPrevious30: 87, demandForecast: 58, trendScore: 42, margin: 52, rating: 4.4, supplierLeadDays: 18, returnsRate: 5.1 },
  { id: "pulse-water-bottle", name: "Pulse Steel Bottle", category: "Accessories", price: 28, categoryAveragePrice: 34, stock: 31, reorderPoint: 60, salesLast30: 210, salesPrevious30: 146, demandForecast: 248, trendScore: 88, margin: 64, rating: 4.8, supplierLeadDays: 9, returnsRate: 1.1 },
  { id: "lumen-desk-lamp", name: "Lumen Desk Lamp", category: "Home", price: 54, categoryAveragePrice: 62, stock: 79, reorderPoint: 40, salesLast30: 102, salesPrevious30: 69, demandForecast: 124, trendScore: 83, margin: 46, rating: 4.6, supplierLeadDays: 14, returnsRate: 2.7 },
  { id: "terrain-backpack", name: "Terrain Day Backpack", category: "Bags", price: 76, categoryAveragePrice: 81, stock: 16, reorderPoint: 38, salesLast30: 119, salesPrevious30: 93, demandForecast: 143, trendScore: 79, margin: 55, rating: 4.5, supplierLeadDays: 16, returnsRate: 4.2 },
  { id: "nova-yoga-mat", name: "Nova Grip Yoga Mat", category: "Fitness", price: 41, categoryAveragePrice: 46, stock: 88, reorderPoint: 44, salesLast30: 97, salesPrevious30: 71, demandForecast: 116, trendScore: 76, margin: 61, rating: 4.7, supplierLeadDays: 10, returnsRate: 1.8 },
  { id: "echo-earbuds", name: "Echo Mini Earbuds", category: "Electronics", price: 59, categoryAveragePrice: 78, stock: 35, reorderPoint: 50, salesLast30: 184, salesPrevious30: 129, demandForecast: 226, trendScore: 94, margin: 49, rating: 4.3, supplierLeadDays: 21, returnsRate: 6.3 },
  { id: "linen-sheet-set", name: "Cloud Linen Sheet Set", category: "Home", price: 112, categoryAveragePrice: 98, stock: 141, reorderPoint: 52, salesLast30: 45, salesPrevious30: 81, demandForecast: 39, trendScore: 31, margin: 44, rating: 4.2, supplierLeadDays: 20, returnsRate: 3.8 },
  { id: "tempo-smartwatch", name: "Tempo Smartwatch", category: "Electronics", price: 129, categoryAveragePrice: 151, stock: 19, reorderPoint: 42, salesLast30: 156, salesPrevious30: 121, demandForecast: 188, trendScore: 86, margin: 43, rating: 4.4, supplierLeadDays: 25, returnsRate: 7.4 },
  { id: "daily-crew-socks", name: "Daily Crew Socks 6-Pack", category: "Apparel", price: 18, categoryAveragePrice: 22, stock: 64, reorderPoint: 85, salesLast30: 260, salesPrevious30: 198, demandForecast: 294, trendScore: 73, margin: 68, rating: 4.6, supplierLeadDays: 8, returnsRate: 0.9 },
  { id: "ember-candle", name: "Ember Soy Candle", category: "Home", price: 24, categoryAveragePrice: 27, stock: 211, reorderPoint: 70, salesLast30: 72, salesPrevious30: 109, demandForecast: 66, trendScore: 38, margin: 71, rating: 4.5, supplierLeadDays: 7, returnsRate: 1.6 },
  { id: "halo-ring-light", name: "Halo Creator Ring Light", category: "Electronics", price: 67, categoryAveragePrice: 72, stock: 27, reorderPoint: 48, salesLast30: 133, salesPrevious30: 95, demandForecast: 169, trendScore: 82, margin: 48, rating: 4.1, supplierLeadDays: 17, returnsRate: 5.8 },
  { id: "harbor-tote", name: "Harbor Canvas Tote", category: "Bags", price: 38, categoryAveragePrice: 44, stock: 93, reorderPoint: 55, salesLast30: 84, salesPrevious30: 63, demandForecast: 101, trendScore: 69, margin: 57, rating: 4.6, supplierLeadDays: 11, returnsRate: 2.5 },
  { id: "cascade-rain-boot", name: "Cascade Rain Boot", category: "Footwear", price: 72, categoryAveragePrice: 68, stock: 126, reorderPoint: 36, salesLast30: 43, salesPrevious30: 77, demandForecast: 41, trendScore: 29, margin: 50, rating: 4.0, supplierLeadDays: 15, returnsRate: 6.8 },
  { id: "core-training-short", name: "Core Training Short", category: "Fitness", price: 36, categoryAveragePrice: 39, stock: 58, reorderPoint: 62, salesLast30: 151, salesPrevious30: 112, demandForecast: 177, trendScore: 81, margin: 63, rating: 4.5, supplierLeadDays: 12, returnsRate: 2.9 },
  { id: "mesa-planter", name: "Mesa Ceramic Planter", category: "Home", price: 32, categoryAveragePrice: 35, stock: 37, reorderPoint: 50, salesLast30: 121, salesPrevious30: 88, demandForecast: 148, trendScore: 77, margin: 59, rating: 4.8, supplierLeadDays: 13, returnsRate: 2.0 },
  { id: "orbit-charger", name: "Orbit Wireless Charger", category: "Electronics", price: 45, categoryAveragePrice: 53, stock: 188, reorderPoint: 70, salesLast30: 78, salesPrevious30: 122, demandForecast: 71, trendScore: 34, margin: 47, rating: 4.0, supplierLeadDays: 19, returnsRate: 4.9 },
  { id: "breeze-linen-shirt", name: "Breeze Linen Shirt", category: "Apparel", price: 64, categoryAveragePrice: 58, stock: 49, reorderPoint: 45, salesLast30: 112, salesPrevious30: 78, demandForecast: 136, trendScore: 75, margin: 54, rating: 4.4, supplierLeadDays: 14, returnsRate: 4.5 },
  { id: "atlas-duffel", name: "Atlas Weekender Duffel", category: "Bags", price: 118, categoryAveragePrice: 126, stock: 24, reorderPoint: 32, salesLast30: 82, salesPrevious30: 56, demandForecast: 103, trendScore: 84, margin: 51, rating: 4.7, supplierLeadDays: 20, returnsRate: 3.7 },
  { id: "zen-tea-kettle", name: "Zen Pour-Over Kettle", category: "Home", price: 69, categoryAveragePrice: 74, stock: 107, reorderPoint: 38, salesLast30: 51, salesPrevious30: 84, demandForecast: 46, trendScore: 27, margin: 45, rating: 4.3, supplierLeadDays: 16, returnsRate: 2.4 },
  { id: "glide-running-tee", name: "Glide Running Tee", category: "Fitness", price: 29, categoryAveragePrice: 34, stock: 43, reorderPoint: 66, salesLast30: 198, salesPrevious30: 144, demandForecast: 231, trendScore: 87, margin: 66, rating: 4.6, supplierLeadDays: 9, returnsRate: 2.1 },
  { id: "pixel-webcam", name: "Pixel Pro Webcam", category: "Electronics", price: 92, categoryAveragePrice: 101, stock: 74, reorderPoint: 40, salesLast30: 68, salesPrevious30: 61, demandForecast: 75, trendScore: 57, margin: 42, rating: 4.2, supplierLeadDays: 18, returnsRate: 5.6 },
  { id: "terra-sandals", name: "Terra Trail Sandals", category: "Footwear", price: 61, categoryAveragePrice: 70, stock: 29, reorderPoint: 44, salesLast30: 147, salesPrevious30: 101, demandForecast: 178, trendScore: 89, margin: 53, rating: 4.5, supplierLeadDays: 15, returnsRate: 4.8 },
  { id: "muse-notebook", name: "Muse Hardcover Notebook", category: "Accessories", price: 16, categoryAveragePrice: 19, stock: 154, reorderPoint: 90, salesLast30: 94, salesPrevious30: 138, demandForecast: 86, trendScore: 33, margin: 72, rating: 4.9, supplierLeadDays: 6, returnsRate: 0.7 },
  { id: "solace-robe", name: "Solace Waffle Robe", category: "Apparel", price: 88, categoryAveragePrice: 82, stock: 132, reorderPoint: 34, salesLast30: 36, salesPrevious30: 72, demandForecast: 32, trendScore: 25, margin: 56, rating: 4.1, supplierLeadDays: 17, returnsRate: 6.1 },
  { id: "apex-massage-gun", name: "Apex Massage Gun", category: "Fitness", price: 119, categoryAveragePrice: 137, stock: 21, reorderPoint: 28, salesLast30: 76, salesPrevious30: 48, demandForecast: 98, trendScore: 90, margin: 41, rating: 4.3, supplierLeadDays: 24, returnsRate: 7.8 },
  { id: "brio-cutlery-set", name: "Brio Cutlery Set", category: "Home", price: 58, categoryAveragePrice: 63, stock: 68, reorderPoint: 42, salesLast30: 90, salesPrevious30: 66, demandForecast: 109, trendScore: 71, margin: 49, rating: 4.6, supplierLeadDays: 13, returnsRate: 2.8 },
  { id: "flare-sunglasses", name: "Flare Polarized Sunglasses", category: "Accessories", price: 52, categoryAveragePrice: 61, stock: 33, reorderPoint: 58, salesLast30: 176, salesPrevious30: 117, demandForecast: 216, trendScore: 92, margin: 62, rating: 4.4, supplierLeadDays: 12, returnsRate: 3.4 },
  { id: "north-fleece", name: "Northline Fleece", category: "Outerwear", price: 96, categoryAveragePrice: 91, stock: 173, reorderPoint: 40, salesLast30: 54, salesPrevious30: 96, demandForecast: 49, trendScore: 28, margin: 55, rating: 4.2, supplierLeadDays: 21, returnsRate: 5.3 },
  { id: "clear-storage-bin", name: "ClearStack Storage Bin", category: "Home", price: 22, categoryAveragePrice: 26, stock: 46, reorderPoint: 80, salesLast30: 234, salesPrevious30: 169, demandForecast: 271, trendScore: 80, margin: 60, rating: 4.7, supplierLeadDays: 10, returnsRate: 1.3 }
];

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function salesChange(product: Product) {
  return Math.round(((product.salesLast30 - product.salesPrevious30) / product.salesPrevious30) * 100);
}

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}
