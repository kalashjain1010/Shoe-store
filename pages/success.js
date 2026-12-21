import { useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { LuCircleCheck } from "react-icons/lu";
import Container from "@/components/Container";
import Seo from "@/components/Seo";
import Skeleton from "@/components/Skeleton";
import { formatPrice } from "@/lib/format";
import { useLastOrderJson } from "@/lib/orders";
import { clearCart } from "@/store/cartSlice";

export default function Success() {
    const router = useRouter();
    const dispatch = useDispatch();
    const paidWithStripe = Boolean(router.query.session_id);
    const lastOrderJson = useLastOrderJson();

    // undefined while loading, null when there is no matching demo order.
    const order = useMemo(() => {
        if (!router.isReady || lastOrderJson === undefined) return undefined;
        if (paidWithStripe) return null;
        try {
            const last = JSON.parse(lastOrderJson);
            return last && last.id === router.query.order ? last : null;
        } catch {
            return null;
        }
    }, [router.isReady, router.query.order, paidWithStripe, lastOrderJson]);

    useEffect(() => {
        if (paidWithStripe) dispatch(clearCart());
    }, [paidWithStripe, dispatch]);

    return (
        <>
            <Seo title="Order confirmed" noindex />
            <Container className="pt-12 md:pt-20">
                <div className="mx-auto max-w-3xl">
                <div className="text-center">
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                        <LuCircleCheck className="h-8 w-8" aria-hidden="true" />
                    </span>
                    <h1 className="mt-6 font-display text-display-lg font-bold uppercase">Thanks for your order</h1>
                    {order === undefined ? (
                        <Skeleton className="mx-auto mt-4 h-5 w-64" />
                    ) : order ? (
                        <p className="mt-3 text-muted">
                            Order <span className="font-semibold text-ink">{order.id}</span> is confirmed. We&apos;d
                            normally email {order.customer.email} now.
                        </p>
                    ) : (
                        <p className="mt-3 text-muted">
                            {paidWithStripe ? "Your payment went through and your order is confirmed." : "Your order is confirmed."}
                        </p>
                    )}
                </div>

                {order && (
                    <section aria-labelledby="recap-title" className="mt-10 rounded-3xl bg-surface p-6 sm:p-8">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h2 id="recap-title" className="font-display text-2xl font-bold uppercase">
                                Order summary
                            </h2>
                            <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                                Demo order · nothing charged
                            </span>
                        </div>
                        <ul className="mt-6 divide-y divide-line">
                            {order.items.map((item) => (
                                <li key={item.key} className="flex items-center gap-4 py-4">
                                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
                                        <Image src={item.image.url} alt="" fill sizes="64px" className="object-cover" />
                                    </span>
                                    <span className="flex-1">
                                        <span className="block font-semibold">{item.name}</span>
                                        <span className="block text-sm text-muted">
                                            {item.selectedSize} · Qty {item.quantity}
                                        </span>
                                    </span>
                                    <span className="font-medium tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                                </li>
                            ))}
                        </ul>
                        <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
                            {order.savings > 0 && (
                                <div className="flex justify-between text-success">
                                    <dt>You saved</dt>
                                    <dd>{formatPrice(order.savings)}</dd>
                                </div>
                            )}
                            <div className="flex justify-between">
                                <dt>Delivery to</dt>
                                <dd>
                                    {order.customer.name}, {order.customer.city}
                                </dd>
                            </div>
                            <div className="flex justify-between text-base font-semibold">
                                <dt>Total</dt>
                                <dd>{formatPrice(order.subtotal)}</dd>
                            </div>
                        </dl>
                    </section>
                )}

                <div className="mt-10 flex justify-center">
                    <Link href="/shop" className="btn-primary px-8">
                        Continue shopping
                    </Link>
                </div>
                </div>
            </Container>
        </>
    );
}
