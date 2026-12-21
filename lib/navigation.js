import categories from "@/data/categories.json";

// Imports categories.json directly so the header doesn't bundle the whole catalog.
export const NAV_LINKS = [
    { href: "/shop", label: "Shop all" },
    ...categories.map((c) => ({
        href: `/category/${c.slug}`,
        label: c.name,
    })),
];
