import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { LuHeart, LuTrash2 } from "react-icons/lu";
import QuantityStepper from "./QuantityStepper";
import { formatPrice } from "@/lib/format";
import { MAX_QUANTITY, addToCart, changeSize, removeFromCart, updateQuantity } from "@/store/cartSlice";
import { selectWishlist, toggleWishlist } from "@/store/wishlistSlice";

const CartLine = ({ item }) => {
    const dispatch = useDispatch();
    const wishlisted = useSelector(selectWishlist).includes(item.slug);
    const href = `/product/${item.slug}`;
    const sizeId = `size-${item.key.replace(/\W+/g, "-")}`;

    const remove = () => {
        dispatch(removeFromCart({ key: item.key }));
        const { key, selectedSize, quantity, ...product } = item;
        toast(`Removed ${item.name}`, {
            action: {
                label: "Undo",
                onClick: () => dispatch(addToCart({ product, size: selectedSize, quantity })),
            },
        });
    };

    const moveToWishlist = () => {
        if (!wishlisted) dispatch(toggleWishlist(item.slug));
        dispatch(removeFromCart({ key: item.key }));
        toast(`Moved ${item.name} to your wishlist`);
    };

    return (
        <li className="flex gap-4 py-6 sm:gap-6">
            <Link href={href} className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-2xl bg-surface sm:w-36">
                <Image src={item.image.url} alt={item.name} fill sizes="(min-width: 640px) 144px, 96px" className="object-cover" />
            </Link>

            <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        <h3 className="font-semibold leading-snug">
                            <Link href={href} className="rounded hover:underline hover:underline-offset-4">
                                {item.name}
                            </Link>
                        </h3>
                        <p className="text-sm text-muted">{item.subtitle}</p>
                    </div>
                    <div className="shrink-0 text-right">
                        <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                        {item.originalPrice > item.price && (
                            <p className="text-sm text-muted line-through">
                                <span className="sr-only">Original price </span>
                                {formatPrice(item.originalPrice * item.quantity)}
                            </p>
                        )}
                        {item.quantity > 1 && <p className="text-xs text-muted">{formatPrice(item.price)} each</p>}
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                    <div className="relative">
                        <label htmlFor={sizeId} className="sr-only">
                            Size for {item.name}
                        </label>
                        <select
                            id={sizeId}
                            value={item.selectedSize}
                            onChange={(e) => dispatch(changeSize({ key: item.key, size: e.target.value }))}
                            className="h-10 cursor-pointer rounded-full border border-line bg-white pl-4 pr-8 text-sm font-medium focus:border-ink focus:outline-none"
                        >
                            {item.sizes.map((size) => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>
                    </div>
                    <QuantityStepper
                        label={`Quantity for ${item.name}`}
                        value={item.quantity}
                        max={MAX_QUANTITY}
                        onChange={(quantity) => dispatch(updateQuantity({ key: item.key, quantity }))}
                    />
                </div>

                <div className="mt-auto flex gap-1 pt-4">
                    <button
                        type="button"
                        onClick={moveToWishlist}
                        className="-ml-2 inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-sm text-muted transition hover:text-ink"
                    >
                        <LuHeart className="h-4 w-4" aria-hidden="true" />
                        Move to wishlist
                    </button>
                    <button
                        type="button"
                        onClick={remove}
                        aria-label={`Remove ${item.name} (${item.selectedSize}) from bag`}
                        className="inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-sm text-muted transition hover:text-sale"
                    >
                        <LuTrash2 className="h-4 w-4" aria-hidden="true" />
                        Remove
                    </button>
                </div>
            </div>
        </li>
    );
};

export default CartLine;
