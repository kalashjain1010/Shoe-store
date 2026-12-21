import Image from "next/image";
import clsx from "clsx";
import { formatPrice } from "@/lib/format";

const Row = ({ label, value, className }) => (
    <div className={clsx("flex justify-between gap-4", className)}>
        <dt>{label}</dt>
        <dd className="tabular-nums">{value}</dd>
    </div>
);

const OrderSummary = ({ subtotal, savings = 0, items, title = "Summary", children, className }) => (
    <section aria-labelledby="summary-title" className={clsx("rounded-3xl bg-surface p-6 sm:p-8", className)}>
        <h2 id="summary-title" className="font-display text-2xl font-bold uppercase">
            {title}
        </h2>

        {items && (
            <ul className="mt-6 space-y-4 border-b border-line pb-6">
                {items.map((item) => (
                    <li key={item.key} className="flex items-center gap-3">
                        <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
                            <Image src={item.image.url} alt="" fill sizes="64px" className="object-cover" />
                            <span className="absolute -right-0 -top-0 flex h-5 min-w-5 items-center justify-center rounded-bl-lg bg-ink px-1 text-[11px] font-bold text-white">
                                {item.quantity}
                            </span>
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold">{item.name}</span>
                            <span className="block text-xs text-muted">{item.selectedSize}</span>
                        </span>
                        <span className="text-sm font-medium tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                    </li>
                ))}
            </ul>
        )}

        <dl className="mt-6 space-y-3 text-sm">
            <Row label="Subtotal" value={formatPrice(subtotal)} />
            {savings > 0 && <Row label="You save" value={`−${formatPrice(savings)}`} className="text-success" />}
            <Row label="Delivery" value="Free" />
            <Row label="Total" value={formatPrice(subtotal)} className="border-t border-line pt-4 text-base font-semibold" />
        </dl>
        <p className="mt-2 text-xs text-muted">Prices include all taxes.</p>

        {children && <div className="mt-6">{children}</div>}
    </section>
);

export default OrderSummary;
