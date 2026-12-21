import { getProductBySlug } from "./catalog";
import { MAX_QUANTITY } from "@/store/cartSlice";

const MAX_LINES = 20;

// Builds Stripe line items from the server-side catalog; client-sent prices are never trusted.
export const buildLineItems = (items) => {
    if (!Array.isArray(items) || items.length === 0 || items.length > MAX_LINES) {
        throw new Error("Your bag is empty or too large.");
    }
    return items.map(({ slug, size, quantity }) => {
        const product = getProductBySlug(slug);
        const sizeOk = product?.sizes.some((s) => s.size === size && s.enabled);
        const qty = Number(quantity);
        if (!product || !sizeOk || !Number.isInteger(qty) || qty < 1 || qty > MAX_QUANTITY) {
            throw new Error(`Invalid item in bag: ${slug} (${size}).`);
        }
        return {
            name: `${product.name} (${size})`,
            image: product.thumbnail.url,
            unitAmount: product.price * 100,
            quantity: qty,
        };
    });
};
