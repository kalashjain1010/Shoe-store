import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { LuPlus, LuX } from "react-icons/lu";
import ProductImage from "./ProductImage";
import Price from "./Price";
import WishlistButton from "./WishlistButton";
import { discountPercent } from "@/lib/format";
import { getHoverImage } from "@/lib/product";
import { useAddToBag } from "@/lib/useStoreActions";

const GRID_SIZES = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw";

const QuickAdd = ({ product, open, setOpen }) => {
    const addToBag = useAddToBag();
    const panelRef = useRef(null);
    const sizes = product.sizes.filter((s) => s.enabled);

    useEffect(() => {
        if (!open) return;
        panelRef.current?.querySelector("button")?.focus();
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open, setOpen]);

    if (!open) return null;

    return (
        <div
            ref={panelRef}
            role="group"
            aria-label={`Choose a size for ${product.name}`}
            className="absolute inset-x-2 bottom-2 z-10 rounded-2xl bg-white/95 p-3 shadow-pop backdrop-blur animate-slide-up"
        >
            <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">Select size</span>
                <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close size picker"
                    className="-mr-1 flex h-7 w-7 items-center justify-center rounded-full hover:bg-surface"
                >
                    <LuX className="h-4 w-4" aria-hidden="true" />
                </button>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
                {sizes.map(({ size }) => (
                    <button
                        key={size}
                        type="button"
                        onClick={() => {
                            addToBag(product, size);
                            setOpen(false);
                        }}
                        className="rounded-lg border border-line py-1.5 text-xs font-medium transition hover:border-ink hover:bg-ink hover:text-white"
                    >
                        {size.replace("UK ", "")}
                    </button>
                ))}
            </div>
        </div>
    );
};

const ProductCard = ({ product, priority = false }) => {
    const [quickAddOpen, setQuickAddOpen] = useState(false);
    const hoverImage = getHoverImage(product);
    const off = discountPercent(product.originalPrice, product.price);
    const href = `/product/${product.slug}`;

    return (
        <article className="group relative">
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-surface">
                <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
                    <ProductImage
                        src={product.thumbnail.url}
                        alt=""
                        sizes={GRID_SIZES}
                        priority={priority}
                        className="transition duration-500 group-hover:scale-[1.03]"
                    />
                    {hoverImage && (
                        <ProductImage
                            src={hoverImage.url}
                            alt=""
                            sizes={GRID_SIZES}
                            wrapperClassName="opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                    )}
                </Link>

                {off > 0 && (
                    <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-sale shadow-sm">
                        -{off}%
                    </span>
                )}

                <WishlistButton product={product} className="absolute right-3 top-3" />

                {!quickAddOpen && (
                    <button
                        type="button"
                        onClick={() => setQuickAddOpen(true)}
                        aria-label={`Quick add ${product.name} to bag`}
                        className={clsx(
                            "absolute bottom-3 right-3 flex h-10 items-center justify-center gap-1.5 rounded-full bg-white px-3 text-sm font-semibold text-ink shadow-sm transition hover:bg-ink hover:text-white",
                            "md:left-3 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100"
                        )}
                    >
                        <LuPlus className="h-4 w-4" aria-hidden="true" />
                        <span className="hidden md:inline">Quick add</span>
                    </button>
                )}

                <QuickAdd product={product} open={quickAddOpen} setOpen={setQuickAddOpen} />
            </div>

            <div className="mt-3 px-1">
                <h3 className="text-[15px] font-semibold leading-snug">
                    <Link href={href} className="rounded hover:underline hover:underline-offset-4">
                        {product.name}
                    </Link>
                </h3>
                <p className="text-sm text-muted">{product.subtitle}</p>
                <Price price={product.price} originalPrice={product.originalPrice} showBadge={false} className="mt-1.5" />
            </div>
        </article>
    );
};

export default ProductCard;
