import { fmt } from "@/data/catalog";

export function getOrderTotals(
  subtotal: number,
  couponRate: number,
  couponCode: string
) {
  const discount = Math.round(subtotal * couponRate);
  const shipping = subtotal - discount >= 999 ? 0 : 99;
  const amounts = [
    ["Subtotal", fmt(subtotal)],
    ...(discount ? [[`Discount (${couponCode})`, `−${fmt(discount)}`]] : []),
    ["Standard shipping", shipping ? fmt(shipping) : "Free"],
  ];
  return { amounts, total: subtotal - discount + shipping };
}

export function WhatsAppOrderSummary({ amounts, total }: ReturnType<typeof getOrderTotals>) {
  return (
    <dl className="space-y-2.5 border-t border-line pt-4 text-sm text-ink-soft">
      {amounts.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4">
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
      <div className="mt-4 flex justify-between gap-4 border-t border-line pt-4 text-lg font-medium text-ink">
        <dt>Total</dt>
        <dd>{fmt(total)}</dd>
      </div>
    </dl>
  );
}
