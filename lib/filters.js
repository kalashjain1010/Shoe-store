export const SORT_OPTIONS = [
    { value: "featured", label: "Featured" },
    { value: "newest", label: "Newest" },
    { value: "price-asc", label: "Price: low to high" },
    { value: "price-desc", label: "Price: high to low" },
    { value: "discount", label: "Biggest discount" },
];

export const PRICE_RANGES = [
    { value: "under-12500", label: "Under ₹12,500", min: 0, max: 12499 },
    { value: "12500-15000", label: "₹12,500 – ₹15,000", min: 12500, max: 15000 },
    { value: "over-15000", label: "Over ₹15,000", min: 15001, max: Infinity },
];

const first = (v) => (Array.isArray(v) ? v[0] : v);
const list = (v) =>
    (first(v) || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

export const parseFilters = (query = {}) => ({
    q: first(query.q) || "",
    sort: SORT_OPTIONS.some((o) => o.value === first(query.sort))
        ? first(query.sort)
        : "featured",
    sizes: list(query.size),
    price: PRICE_RANGES.some((r) => r.value === first(query.price))
        ? first(query.price)
        : "",
    sale: first(query.sale) === "1",
    categories: list(query.category),
});

export const serializeFilters = (filters) => {
    const query = {};
    if (filters.q.trim()) query.q = filters.q.trim();
    if (filters.sort !== "featured") query.sort = filters.sort;
    if (filters.sizes.length) query.size = filters.sizes.join(",");
    if (filters.price) query.price = filters.price;
    if (filters.sale) query.sale = "1";
    if (filters.categories.length) query.category = filters.categories.join(",");
    return query;
};

export const countActiveFilters = (filters) =>
    filters.sizes.length +
    (filters.price ? 1 : 0) +
    (filters.sale ? 1 : 0) +
    filters.categories.length;

const matchesQuery = (product, q, categoryNames) => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return true;
    const haystack = [
        product.name,
        product.subtitle,
        ...product.categories.map((slug) => categoryNames[slug] || slug),
    ]
        .join(" ")
        .toLowerCase();
    return terms.every((t) => haystack.includes(t));
};

export const filterProducts = (products, filters, categoryNames = {}) => {
    const range = PRICE_RANGES.find((r) => r.value === filters.price);
    const result = products.filter(
        (p) =>
            matchesQuery(p, filters.q, categoryNames) &&
            (!filters.sizes.length ||
                p.sizes.some(
                    (s) => s.enabled && filters.sizes.includes(s.size)
                )) &&
            (!range || (p.price >= range.min && p.price <= range.max)) &&
            (!filters.sale || (p.originalPrice && p.originalPrice > p.price)) &&
            (!filters.categories.length ||
                p.categories.some((c) => filters.categories.includes(c)))
    );

    const discount = (p) =>
        p.originalPrice ? (p.originalPrice - p.price) / p.originalPrice : 0;
    const sorters = {
        newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        "price-asc": (a, b) => a.price - b.price,
        "price-desc": (a, b) => b.price - a.price,
        discount: (a, b) => discount(b) - discount(a),
    };
    return sorters[filters.sort] ? [...result].sort(sorters[filters.sort]) : result;
};

// Sizes in shoe order (UK 6, UK 6.5, ...) across a set of products.
export const collectSizes = (products) => {
    const sizes = new Set();
    products.forEach((p) =>
        p.sizes.forEach((s) => s.enabled && sizes.add(s.size))
    );
    const num = (s) => parseFloat(s.replace(/[^\d.]/g, "")) || 0;
    return [...sizes].sort((a, b) => num(a) - num(b));
};
