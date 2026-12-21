import ProductBrowser from "@/components/ProductBrowser";
import Seo from "@/components/Seo";
import { getAllProducts, getCategories } from "@/lib/catalog";

export default function Shop({ products, categories }) {
    return (
        <>
            <Seo title="Shop all shoes" description="Browse every style: Jordans, sneakers, running and football shoes." />
            <ProductBrowser
                products={products}
                categories={categories}
                eyebrow="All shoes"
                title="Shop all"
                description="Every style in the store. Search, filter by size or price, and sort to find your next pair."
            />
        </>
    );
}

export function getStaticProps() {
    return {
        props: {
            products: getAllProducts(),
            categories: getCategories(),
        },
    };
}
