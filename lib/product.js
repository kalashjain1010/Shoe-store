// Client-safe product helpers (no catalog import, so nothing extra is bundled).

// The card's hover image: first gallery shot that isn't the thumbnail.
export const getHoverImage = (product) =>
    product.images.find((img) => img.url !== product.thumbnail.url) || null;

export const toCartProduct = (product) => ({
    id: product.id,
    slug: product.slug,
    name: product.name,
    subtitle: product.subtitle,
    price: product.price,
    originalPrice: product.originalPrice,
    image: product.thumbnail,
    sizes: product.sizes.filter((s) => s.enabled).map((s) => s.size),
});
