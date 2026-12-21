import clsx from "clsx";
import { discountPercent, formatPrice } from "@/lib/format";

const Price = ({ price, originalPrice, size = "md", showBadge = true, className }) => {
    const off = discountPercent(originalPrice, price);
    return (
        <div className={clsx("flex flex-wrap items-baseline gap-x-2 gap-y-1", className)}>
            <span
                className={clsx(
                    "font-semibold text-ink",
                    size === "lg" ? "text-2xl" : "text-[15px]"
                )}
            >
                {formatPrice(price)}
            </span>
            {off > 0 && (
                <>
                    <span className={clsx("text-muted line-through", size === "lg" ? "text-base" : "text-sm")}>
                        <span className="sr-only">Original price </span>
                        {formatPrice(originalPrice)}
                    </span>
                    {showBadge && (
                        <span className={clsx("font-semibold text-success", size === "lg" ? "text-base" : "text-sm")}>
                            {off}% off
                        </span>
                    )}
                </>
            )}
        </div>
    );
};

export default Price;
