import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { toast } from "sonner";
import { addToCart } from "@/store/cartSlice";
import { toggleWishlist, selectWishlist } from "@/store/wishlistSlice";
import { toCartProduct } from "./product";

export const useAddToBag = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    return useCallback(
        (product, size) => {
            dispatch(addToCart({ product: toCartProduct(product), size }));
            toast.success(`${product.name} added to bag`, {
                description: `Size ${size}`,
                action: { label: "View bag", onClick: () => router.push("/cart") },
            });
        },
        [dispatch, router]
    );
};

export const useWishlistToggle = (product) => {
    const dispatch = useDispatch();
    const wishlisted = useSelector(selectWishlist).includes(product.slug);
    const toggle = useCallback(() => {
        dispatch(toggleWishlist(product.slug));
        toast(wishlisted ? "Removed from wishlist" : "Saved to wishlist", {
            description: product.name,
        });
    }, [dispatch, product.slug, product.name, wishlisted]);
    return [wishlisted, toggle];
};
