import { calculateInventoryValue } from "../utils/inventoryValue";

interface SummaryComic {
  price: number;
  stock?: number;
}

interface SummaryCardsProps {
  comics: SummaryComic[];
  customerCount: number;
  orderCount: number;
}

const currency = new Intl.NumberFormat("fi-FI", {
  style: "currency",
  currency: "EUR",
});

export default function SummaryCards({
  comics,
  customerCount,
  orderCount,
}: SummaryCardsProps) {
  const inventoryValue = calculateInventoryValue(comics);

  const metrics = [
    { label: "Comic titles", value: comics.length.toString() },
    { label: "Customers", value: customerCount.toString() },
    { label: "Orders", value: orderCount.toString() },
    { label: "Inventory value", value: currency.format(inventoryValue) },
  ];

  return (
    <section className="summary-section" aria-label="Store summary">
      <div className="summary-grid">
        {metrics.map((metric) => (
          <article className="summary-card" key={metric.label}>
            <h2>{metric.label}</h2>
            <p>{metric.value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
