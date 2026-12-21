import { useMemo } from "react";
import ProductBrowser from "@/components/ProductBrowser";
import Seo from "@/components/Seo";
import { getCategories, getCategoryBySlug, getProductsByCategory } from "@/lib/catalog";

export default function Category({ category, products, categories }) {
    const baseQuery = useMemo(() => ({ slug: category.slug }), [category.slug]);
    return (
        <>
            <Seo
                title={category.name}
                description={`Shop ${category.productCount} ${category.name.toLowerCase()} styles at Shoe Store.`}
            />
            <ProductBrowser
                products={products}
                categories={categories}
                currentCategory={category.slug}
                baseQuery={baseQuery}
                eyebrow="Category"
                title={category.name}
                description={`${category.productCount} ${category.productCount === 1 ? "style" : "styles"} picked for the way you move.`}
            />
        </>
    );
}

export function getStaticPaths() {
    return {
        paths: getCategories().map((c) => ({ params: { slug: c.slug } })),
        fallback: false,
    };
}

export function getStaticProps({ params: { slug } }) {
    const category = getCategoryBySlug(slug);
    if (!category) return { notFound: true };
    return {
        props: {
            category,
            products: getProductsByCategory(slug),
            categories: getCategories(),
        },
    };
}
