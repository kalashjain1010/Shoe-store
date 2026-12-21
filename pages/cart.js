import Link from "next/link";
import { useSelector } from "react-redux";
import { LuArrowRight, LuShoppingBag } from "react-icons/lu";
import CartLine from "@/components/CartLine";
import Container from "@/components/Container";
import EmptyState from "@/components/EmptyState";
import OrderSummary from "@/components/OrderSummary";
import ProductGrid from "@/components/ProductGrid";
import Seo from "@/components/Seo";
import { LineItemsSkeleton } from "@/components/Skeleton";
import { getAllProducts } from "@/lib/catalog";
import {
    selectCartCount,
    selectCartHydrated,
    selectCartItems,
    selectCartSavings,
    selectCartSubtotal,
} from "@/store/cartSlice";

export default function Cart({ suggestions }) {
    const items = useSelector(selectCartItems);
    const hydrated = useSelector(selectCartHydrated);
    const count = useSelector(selectCartCount);
    const subtotal = useSelector(selectCartSubtotal);
    const savings = useSelector(selectCartSavings);

    return (
        <>
            <Seo title="Your bag" noindex />
            <Container className="pt-8 md:pt-12">
                <h1 className="font-display text-display-lg font-bold uppercase">
                    Bag
                    {hydrated && count > 0 && (
                        <span className="ml-3 align-middle font-sans text-base font-medium normal-case text-muted">
                            {count} {count === 1 ? "item" : "items"}
                        </span>
                    )}
                </h1>

                {!hydrated ? (
                    <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
                        <LineItemsSkeleton />
                    </div>
                ) : items.length === 0 ? (
                    <>
                        <EmptyState
                            icon={LuShoppingBag}
                            title="Your bag is empty"
                            className="mt-8"
                            action={
                                <Link href="/shop" className="btn-primary px-8">
                                    Start shopping
                                    <LuArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            }
                        >
                            Nothing here yet. Find something you love and it&apos;ll wait for you here, even if you
                            close the tab.
                        </EmptyState>
                        <section className="mt-20" aria-labelledby="suggestions-title">
                            <h2 id="suggestions-title" className="mb-8 font-display text-display-md font-bold uppercase">
                                Popular right now
                            </h2>
                            <ProductGrid products={suggestions} />
                        </section>
                    </>
                ) : (
                    <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
                        <ul className="divide-y divide-line border-y border-line">
                            {items.map((item) => (
                                <CartLine key={item.key} item={item} />
                            ))}
                        </ul>
                        <OrderSummary subtotal={subtotal} savings={savings} className="lg:sticky lg:top-28">
                            <Link href="/checkout" className="btn-primary w-full py-4 text-base">
                                Checkout
                                <LuArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                            <Link href="/shop" className="mt-3 block text-center text-sm font-medium underline-offset-4 hover:underline">
                                Continue shopping
                            </Link>
                        </OrderSummary>
                    </div>
                )}
            </Container>
        </>
    );
}

export function getStaticProps() {
    const suggestions = [...getAllProducts()]
        .sort((a, b) => (b.originalPrice ? 1 : 0) - (a.originalPrice ? 1 : 0))
        .slice(0, 3);
    return { props: { suggestions } };
}
