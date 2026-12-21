import { useState } from "react";
import { LuRotateCcw, LuShoppingBag, LuTruck } from "react-icons/lu";
import Breadcrumbs from "@/components/Breadcrumbs";
import Container from "@/components/Container";
import Price from "@/components/Price";
import ProductGallery from "@/components/ProductGallery";
import ProductGrid from "@/components/ProductGrid";
import Seo from "@/components/Seo";
import SizePicker from "@/components/SizePicker";
import WishlistButton from "@/components/WishlistButton";
import { getAllProducts, getCategoryBySlug, getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { parseDescription } from "@/lib/format";
import { useAddToBag } from "@/lib/useStoreActions";

// Keyed by slug so size selection resets when navigating between products.
export default function ProductRoute(props) {
    return <ProductPage key={props.product.slug} {...props} />;
}

function ProductPage({ product, category, related }) {
    const [size, setSize] = useState(null);
    const [error, setError] = useState("");
    const addToBag = useAddToBag();
    const { paragraphs, specs } = parseDescription(product.description);
    const soldOut = !product.sizes.some((s) => s.enabled);

    const onAdd = () => {
        if (!size) {
            setError("Please select a size.");
            document.getElementById("size-grid")?.scrollIntoView({ block: "center", behavior: "smooth" });
            return;
        }
        addToBag(product, size);
    };

    return (
        <>
            <Seo title={product.name} description={`${product.subtitle}. ${paragraphs[0]?.slice(0, 140) || ""}`} image={product.thumbnail.url} />

            <Container className="pt-6 md:pt-8">
                <Breadcrumbs
                    items={[
                        { href: "/", label: "Home" },
                        ...(category ? [{ href: `/category/${category.slug}`, label: category.name }] : [{ href: "/shop", label: "Shop" }]),
                        { label: product.name },
                    ]}
                />

                <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
                    <ProductGallery images={product.images} name={product.name} />

                    <div className="lg:sticky lg:top-28 lg:self-start">
                        <p className="eyebrow">{product.subtitle}</p>
                        <h1 className="mt-2 font-display text-display-lg font-bold uppercase">{product.name}</h1>
                        <Price price={product.price} originalPrice={product.originalPrice} size="lg" className="mt-4" />
                        <p className="mt-1 text-sm text-muted">Inclusive of all taxes</p>

                        <div className="mt-8">
                            <SizePicker
                                sizes={product.sizes}
                                value={size}
                                onChange={(s) => {
                                    setSize(s);
                                    setError("");
                                }}
                                error={error}
                            />
                        </div>

                        <div className="mt-8 grid gap-3">
                            <button type="button" onClick={onAdd} disabled={soldOut} className="btn-primary w-full py-4 text-base">
                                <LuShoppingBag className="h-5 w-5" aria-hidden="true" />
                                {soldOut ? "Sold out" : "Add to bag"}
                            </button>
                            <WishlistButton product={product} variant="full" />
                        </div>

                        <ul className="mt-8 space-y-3 rounded-2xl bg-surface p-5 text-sm">
                            <li className="flex items-center gap-3">
                                <LuTruck className="h-5 w-5 shrink-0" aria-hidden="true" />
                                Free delivery on every order
                            </li>
                            <li className="flex items-center gap-3">
                                <LuRotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
                                Free 30-day returns
                            </li>
                        </ul>

                        <div className="mt-8 divide-y divide-line border-y border-line">
                            <details open className="group py-5">
                                <summary className="flex cursor-pointer list-none items-center justify-between rounded font-semibold [&::-webkit-details-marker]:hidden">
                                    Product details
                                    <span className="text-xl leading-none transition group-open:rotate-45" aria-hidden="true">
                                        +
                                    </span>
                                </summary>
                                <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink/80">
                                    {paragraphs.map((p) => (
                                        <p key={p.slice(0, 40)}>{p}</p>
                                    ))}
                                    {specs.length > 0 && (
                                        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                                            {specs.map((s) => (
                                                <div key={s.label} className="contents">
                                                    <dt className="text-muted">{s.label}</dt>
                                                    <dd>{s.value}</dd>
                                                </div>
                                            ))}
                                        </dl>
                                    )}
                                </div>
                            </details>
                            <details className="group py-5">
                                <summary className="flex cursor-pointer list-none items-center justify-between rounded font-semibold [&::-webkit-details-marker]:hidden">
                                    Delivery &amp; returns
                                    <span className="text-xl leading-none transition group-open:rotate-45" aria-hidden="true">
                                        +
                                    </span>
                                </summary>
                                <p className="mt-4 text-[15px] leading-relaxed text-ink/80">
                                    This is a demo store, so nothing will actually ship. In a real deployment, orders would
                                    arrive in 3–5 working days with free returns within 30 days.
                                </p>
                            </details>
                        </div>
                    </div>
                </div>
            </Container>

            {related.length > 0 && (
                <Container as="section" className="mt-20 md:mt-28" aria-labelledby="related-title">
                    <h2 id="related-title" className="mb-8 font-display text-display-md font-bold uppercase">
                        You might also like
                    </h2>
                    <ProductGrid products={related.slice(0, 3)} />
                </Container>
            )}
        </>
    );
}

export function getStaticPaths() {
    return {
        paths: getAllProducts().map((p) => ({ params: { slug: p.slug } })),
        fallback: false,
    };
}

export function getStaticProps({ params: { slug } }) {
    const product = getProductBySlug(slug);
    if (!product) return { notFound: true };
    return {
        props: {
            product,
            category: getCategoryBySlug(product.categories[0]),
            related: getRelatedProducts(slug, 3),
        },
    };
}
