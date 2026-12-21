import Link from "next/link";
import { useSelector } from "react-redux";
import { LuHeart } from "react-icons/lu";
import Container from "@/components/Container";
import EmptyState from "@/components/EmptyState";
import ProductGrid from "@/components/ProductGrid";
import Seo from "@/components/Seo";
import { GridSkeleton } from "@/components/Skeleton";
import { getAllProducts } from "@/lib/catalog";
import { selectWishlist, selectWishlistHydrated } from "@/store/wishlistSlice";

export default function Wishlist({ products }) {
    const slugs = useSelector(selectWishlist);
    const hydrated = useSelector(selectWishlistHydrated);
    const saved = slugs.map((slug) => products.find((p) => p.slug === slug)).filter(Boolean);

    return (
        <>
            <Seo title="Wishlist" noindex />
            <Container className="pt-8 md:pt-12">
                <h1 className="font-display text-display-lg font-bold uppercase">
                    Wishlist
                    {hydrated && saved.length > 0 && (
                        <span className="ml-3 align-middle font-sans text-base font-medium normal-case text-muted">
                            {saved.length} saved
                        </span>
                    )}
                </h1>
                <div className="mt-8">
                    {!hydrated ? (
                        <GridSkeleton />
                    ) : saved.length ? (
                        <ProductGrid products={saved} />
                    ) : (
                        <EmptyState
                            icon={LuHeart}
                            title="No favourites yet"
                            action={
                                <Link href="/shop" className="btn-primary px-8">
                                    Discover shoes
                                </Link>
                            }
                        >
                            Tap the heart on any shoe to save it here for later.
                        </EmptyState>
                    )}
                </div>
            </Container>
        </>
    );
}

export function getStaticProps() {
    return { props: { products: getAllProducts() } };
}
