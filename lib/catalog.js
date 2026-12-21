import products from "@/data/products.json";
import categories from "@/data/categories.json";

export const getAllProducts = () => products;

export const getProductBySlug = (slug) =>
    products.find((p) => p.slug === slug) || null;

export const getCategories = () =>
    categories.map((c) => ({
        ...c,
        productCount: products.filter((p) => p.categories.includes(c.slug))
            .length,
    }));

export const getCategoryBySlug = (slug) =>
    getCategories().find((c) => c.slug === slug) || null;

export const getProductsByCategory = (slug) =>
    products.filter((p) => p.categories.includes(slug));

// Products sharing the most categories first, then everything else.
export const getRelatedProducts = (slug, limit = 6) => {
    const product = getProductBySlug(slug);
    if (!product) return [];
    return products
        .filter((p) => p.slug !== slug)
        .map((p) => ({
            p,
            shared: p.categories.filter((c) => product.categories.includes(c))
                .length,
        }))
        .sort((a, b) => b.shared - a.shared)
        .slice(0, limit)
        .map(({ p }) => p);
};