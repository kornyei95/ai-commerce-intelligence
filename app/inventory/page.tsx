import { Badge, Card, OnboardingNote, PageHeader, ProductTable } from "@/components/ui";
import { products } from "@/lib/data";
import { demandRisk } from "@/lib/insights";
import { inventoryRiskScore, riskLabel, riskTone } from "@/lib/analytics";

export default function InventoryPage() {
  const lowStock = products.filter((product) => product.stock <= product.reorderPoint);
  const overstocked = products.filter((product) => product.stock >= product.reorderPoint * 2.5);
  const riskiest = [...products].sort((a, b) => inventoryRiskScore(b) - inventoryRiskScore(a)).slice(0, 7);

  return (
    <>
      <PageHeader title="Inventory" subtitle="Monitor stock risk, reorder needs, overstock exposure, and supplier lead-time pressure using mock operations data." />
      <OnboardingNote title="How to demo Inventory">
        Explain that risk scoring combines stock coverage, demand forecast, trend score, reorder point, and lead time to prevent expensive stockouts.
      </OnboardingNote>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-muted">Critical or watch SKUs</p>
          <p className="mt-2 text-3xl font-bold">{products.filter((product) => inventoryRiskScore(product) >= 35).length}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Below reorder point</p>
          <p className="mt-2 text-3xl font-bold">{lowStock.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Overstock candidates</p>
          <p className="mt-2 text-3xl font-bold">{overstocked.length}</p>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_22rem]">
        <ProductTable products={lowStock} />
        <Card>
          <h2 className="text-lg font-bold">Stock Risk Notes</h2>
          <div className="mt-4 space-y-3">
            {riskiest.map((product) => (
              <div key={product.id} className="rounded-lg border border-line p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold">{product.name}</p>
                  <Badge tone={riskTone(inventoryRiskScore(product))}>{inventoryRiskScore(product)} {riskLabel(inventoryRiskScore(product))}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {product.stock} on hand, {product.supplierLeadDays} day lead time, {demandRisk(product).toLowerCase()} coverage.
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
