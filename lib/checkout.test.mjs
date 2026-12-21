import { test } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import products from "../data/products.json" with { type: "json" };

// Mirror the bundler: "@/" alias, extensionless imports and attribute-free JSON imports.
const root = new URL("../", import.meta.url);
registerHooks({
    resolve(specifier, context, next) {
        const local = specifier.startsWith("@/") || specifier.startsWith(".");
        if (local) {
            const url = specifier.startsWith("@/")
                ? new URL(specifier.slice(2), root)
                : new URL(specifier, context.parentURL);
            if (!/\.\w+$/.test(url.pathname)) url.pathname += ".js";
            specifier = url.href;
        }
        return next(specifier, context);
    },
    load(url, context, next) {
        if (url.endsWith(".json")) return next(url, { ...context, importAttributes: { type: "json" } });
        return next(url, context);
    },
});

const { buildLineItems } = await import("./checkout.js");

const product = products.find((p) => p.sizes.some((s) => !s.enabled));
const size = product.sizes.find((s) => s.enabled).size;
const disabledSize = product.sizes.find((s) => !s.enabled).size;

test("prices come from the catalog, never from the client", () => {
    const [line] = buildLineItems([{ slug: product.slug, size, quantity: 2, price: 1, unitAmount: 1 }]);
    assert.deepEqual(line, {
        name: `${product.name} (${size})`,
        image: product.thumbnail.url,
        unitAmount: product.price * 100,
        quantity: 2,
    });
});

test("rejects unknown products, unavailable sizes and bad quantities", () => {
    const bad = [
        { slug: "not-a-shoe", size, quantity: 1 },
        { slug: product.slug, size: disabledSize, quantity: 1 },
        { slug: product.slug, size: "UK 99", quantity: 1 },
        { slug: product.slug, size, quantity: 0 },
        { slug: product.slug, size, quantity: 11 },
        { slug: product.slug, size, quantity: 1.5 },
        { slug: product.slug, size, quantity: "lots" },
    ];
    for (const item of bad) assert.throws(() => buildLineItems([item]), /Invalid item/, JSON.stringify(item));
});

test("rejects empty, non-array and oversized bags", () => {
    const item = { slug: product.slug, size, quantity: 1 };
    for (const items of [[], undefined, "x", { 0: item }, Array(21).fill(item)]) {
        assert.throws(() => buildLineItems(items), /empty or too large/);
    }
});
