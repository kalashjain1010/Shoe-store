import clsx from "clsx";
import { LuHeart } from "react-icons/lu";
import { useWishlistToggle } from "@/lib/useStoreActions";

const WishlistButton = ({ product, variant = "icon", className }) => {
    const [wishlisted, toggle] = useWishlistToggle(product);

    if (variant === "full") {
        return (
            <button
                type="button"
                onClick={toggle}
                aria-pressed={wishlisted}
                className={clsx("btn-secondary w-full py-4 text-base", className)}
            >
                <LuHeart
                    aria-hidden="true"
                    className={clsx("h-5 w-5 transition", wishlisted && "fill-accent text-accent")}
                />
                {wishlisted ? "Saved to wishlist" : "Save to wishlist"}
            </button>
        );
    }

    return (
        <button
            type="button"
            onClick={toggle}
            aria-pressed={wishlisted}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={clsx(
                "flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur transition hover:scale-105 hover:bg-white",
                className
            )}
        >
            <LuHeart
                aria-hidden="true"
                className={clsx("h-[18px] w-[18px] transition", wishlisted && "fill-accent text-accent")}
            />
        </button>
    );
};

export default WishlistButton;
