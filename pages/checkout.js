import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { LuArrowRight, LuInfo, LuLock, LuShoppingBag } from "react-icons/lu";
import Container from "@/components/Container";
import EmptyState from "@/components/EmptyState";
import OrderSummary from "@/components/OrderSummary";
import Seo from "@/components/Seo";
import { LineItemsSkeleton } from "@/components/Skeleton";
import { createOrderId, saveLastOrder } from "@/lib/orders";
import {
    clearCart,
    selectCartHydrated,
    selectCartItems,
    selectCartSavings,
    selectCartSubtotal,
} from "@/store/cartSlice";

const Field = ({ label, id, className, ...props }) => (
    <div className={className}>
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
            {label}
        </label>
        <input id={id} name={id} className="input" {...props} />
    </div>
);

export default function Checkout({ stripeEnabled }) {
    const router = useRouter();
    const dispatch = useDispatch();
    const items = useSelector(selectCartItems);
    const hydrated = useSelector(selectCartHydrated);
    const subtotal = useSelector(selectCartSubtotal);
    const savings = useSelector(selectCartSavings);
    const [submitting, setSubmitting] = useState(false);

    const placeDemoOrder = (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        setSubmitting(true);
        const order = {
            id: createOrderId(),
            createdAt: new Date().toISOString(),
            items,
            subtotal,
            savings,
            customer: {
                name: form.get("name"),
                email: form.get("email"),
                city: form.get("city"),
            },
        };
        saveLastOrder(order);
        router.push({ pathname: "/success", query: { order: order.id } }).then(() => dispatch(clearCart()));
    };

    const payWithStripe = async () => {
        setSubmitting(true);
        try {
            const res = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    items: items.map((i) => ({ slug: i.slug, size: i.selectedSize, quantity: i.quantity })),
                }),
            });
            const data = await res.json();
            if (!res.ok || !data.url) throw new Error(data.error || "Checkout failed");
            window.location.assign(data.url);
        } catch (error) {
            toast.error(error.message);
            setSubmitting(false);
        }
    };

    return (
        <>
            <Seo title="Checkout" noindex />
            <Container className="pt-8 md:pt-12">
                <h1 className="font-display text-display-lg font-bold uppercase">Checkout</h1>

                {!hydrated ? (
                    <div className="mt-8">
                        <LineItemsSkeleton />
                    </div>
                ) : items.length === 0 ? (
                    <EmptyState
                        icon={LuShoppingBag}
                        title="Nothing to check out"
                        className="mt-8"
                        action={
                            <Link href="/shop" className="btn-primary px-8">
                                Browse shoes
                            </Link>
                        }
                    >
                        Your bag is empty. Add a pair first.
                    </EmptyState>
                ) : (
                    <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14">
                        {stripeEnabled ? (
                            <div className="rounded-3xl border border-line p-6 sm:p-8">
                                <h2 className="font-display text-2xl font-bold uppercase">Secure payment</h2>
                                <p className="mt-2 text-muted">
                                    You&apos;ll enter your delivery and card details on Stripe&apos;s secure checkout page,
                                    then come back here.
                                </p>
                                <button type="button" onClick={payWithStripe} disabled={submitting} className="btn-primary mt-6 w-full py-4 text-base">
                                    <LuLock className="h-4 w-4" aria-hidden="true" />
                                    {submitting ? "Redirecting…" : "Continue to payment"}
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={placeDemoOrder} className="space-y-8">
                                <div role="note" className="flex gap-3 rounded-2xl border border-accent/30 bg-accent-soft p-4 text-sm">
                                    <LuInfo className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                                    <p>
                                        <strong className="font-semibold">Demo checkout.</strong> Payments aren&apos;t set up
                                        on this site, so no card is needed and nothing is charged or shipped. Placing the
                                        order just shows you the confirmation flow.
                                    </p>
                                </div>

                                <fieldset className="space-y-4">
                                    <legend className="mb-4 font-display text-2xl font-bold uppercase">Contact</legend>
                                    <Field id="email" label="Email" type="email" autoComplete="email" required placeholder="you@example.com" />
                                </fieldset>

                                <fieldset className="grid gap-4 sm:grid-cols-2">
                                    <legend className="mb-4 font-display text-2xl font-bold uppercase">Delivery</legend>
                                    <Field id="name" label="Full name" autoComplete="name" required className="sm:col-span-2" />
                                    <Field id="address" label="Address" autoComplete="street-address" required className="sm:col-span-2" />
                                    <Field id="city" label="City" autoComplete="address-level2" required />
                                    <Field
                                        id="pincode"
                                        label="PIN code"
                                        autoComplete="postal-code"
                                        inputMode="numeric"
                                        pattern="[0-9]{6}"
                                        title="6-digit PIN code"
                                        required
                                    />
                                </fieldset>

                                <button type="submit" disabled={submitting} className="btn-primary w-full py-4 text-base">
                                    {submitting ? "Placing order…" : "Place demo order"}
                                    <LuArrowRight className="h-4 w-4" aria-hidden="true" />
                                </button>
                            </form>
                        )}

                        <OrderSummary title="Your order" items={items} subtotal={subtotal} savings={savings} className="lg:sticky lg:top-28">
                            <Link href="/cart" className="block text-center text-sm font-medium underline-offset-4 hover:underline">
                                Edit bag
                            </Link>
                        </OrderSummary>
                    </div>
                )}
            </Container>
        </>
    );
}

export function getStaticProps() {
    return { props: { stripeEnabled: Boolean(process.env.STRIPE_SECRET_KEY) } };
}
