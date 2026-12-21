#!/usr/bin/env node
// Regenerates data/products.json and data/categories.json from Strapi v4.
//
//   node scripts/import-catalog.mjs https://my-strapi.example.com   (live Strapi, uses STRAPI_API_TOKEN if set)
//   node scripts/import-catalog.mjs ./strapi-export.json            ({ products, categories } Strapi responses)
import fs from "node:fs/promises";
import path from "node:path";

const source = process.argv[2];
if (!source) {
    console.error("Usage: node scripts/import-catalog.mjs <strapi-url | strapi-export.json>");
    process.exit(1);
}

const dataDir = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "data");

async function fetchJson(url) {
    const headers = process.env.STRAPI_API_TOKEN
        ? { Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}` }
        : {};
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`GET ${url} failed with status ${res.status}`);
    return res.json();
}

async function load() {
    if (/^https?:\/\//.test(source)) {
        const base = source.replace(/\/$/, "");
        const [products, categories] = await Promise.all([
            fetchJson(`${base}/api/products?populate=*&pagination[pageSize]=100`),
            fetchJson(`${base}/api/categories?pagination[pageSize]=100`),
        ]);
        return { products, categories };
    }
    return JSON.parse(await fs.readFile(source, "utf8"));
}

// Strapi's CSV import wrapped descriptions in quotes and doubled inner quotes.
const cleanDescription = (text = "") =>
    text.trim().replace(/^"([\s\S]*)"$/, "$1").replace(/""/g, '"').trim();

const toImage = (media, alt) => ({
    url: media.attributes.url,
    width: media.attributes.width,
    height: media.attributes.height,
    alt,
});

const normalizeProduct = ({ id, attributes: a }) => ({
    id,
    slug: a.slug,
    name: a.name,
    subtitle: a.subtitle,
    price: a.price,
    originalPrice: a.original_price || null,
    description: cleanDescription(a.description),
    sizes: (a.size?.data || []).map(({ size, enabled }) => ({ size, enabled })),
    categories: (a.categories?.data || []).map((c) => c.attributes.slug),
    thumbnail: toImage(a.thumbnail.data, a.name),
    images: (a.image?.data || []).map((img, i) =>
        toImage(img, `${a.name}, view ${i + 1}`)
    ),
    createdAt: a.createdAt,
});

const normalizeCategory = ({ id, attributes: a }) => ({
    id,
    slug: a.slug,
    name: a.name,
});

const { products, categories } = await load();
const normalizedProducts = products.data.map(normalizeProduct);
const normalizedCategories = categories.data
    .map(normalizeCategory)
    .sort((a, b) => a.id - b.id);

await fs.mkdir(dataDir, { recursive: true });
await fs.writeFile(
    path.join(dataDir, "products.json"),
    JSON.stringify(normalizedProducts, null, 2) + "\n"
);
await fs.writeFile(
    path.join(dataDir, "categories.json"),
    JSON.stringify(normalizedCategories, null, 2) + "\n"
);
console.log(
    `Wrote ${normalizedProducts.length} products and ${normalizedCategories.length} categories to ${dataDir}`
);
