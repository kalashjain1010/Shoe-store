import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import clsx from "clsx";
import { LuSearch, LuSlidersHorizontal, LuX, LuSearchX } from "react-icons/lu";
import Container from "./Container";
import Drawer from "./Drawer";
import ProductGrid from "./ProductGrid";
import EmptyState from "./EmptyState";
import {
    PRICE_RANGES,
    SORT_OPTIONS,
    collectSizes,
    countActiveFilters,
    filterProducts,
    parseFilters,
    serializeFilters,
} from "@/lib/filters";

const FilterSection = ({ title, children }) => (
    <fieldset className="border-b border-line pb-6">
        <legend className="mb-3 text-sm font-semibold">{title}</legend>
        {children}
    </fieldset>
);

const FilterPanel = ({ filters, update, sizes, categories, currentCategory, idPrefix }) => {
    const toggleIn = (list, value) =>
        list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

    return (
        <div className="space-y-6">
            {categories && (
                <FilterSection title="Category">
                    {currentCategory ? (
                        <ul className="space-y-1">
                            <li>
                                <Link href="/shop" className="block rounded-lg px-2 py-1.5 text-sm text-muted hover:text-ink">
                                    All shoes
                                </Link>
                            </li>
                            {categories.map((c) => (
                                <li key={c.slug}>
                                    <Link
                                        href={`/category/${c.slug}`}
                                        aria-current={c.slug === currentCategory ? "page" : undefined}
                                        className={clsx(
                                            "flex justify-between rounded-lg px-2 py-1.5 text-sm transition",
                                            c.slug === currentCategory ? "bg-surface font-semibold" : "text-muted hover:text-ink"
                                        )}
                                    >
                                        {c.name}
                                        <span className="text-muted">{c.productCount}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="space-y-2.5">
                            {categories.map((c) => (
                                <label key={c.slug} className="flex cursor-pointer items-center gap-3 text-sm">
                                    <input
                                        type="checkbox"
                                        checked={filters.categories.includes(c.slug)}
                                        onChange={() =>
                                            update({ ...filters, categories: toggleIn(filters.categories, c.slug) })
                                        }
                                        className="h-4 w-4 rounded border-line accent-ink"
                                    />
                                    <span className="flex-1">{c.name}</span>
                                    <span className="text-muted">{c.productCount}</span>
                                </label>
                            ))}
                        </div>
                    )}
                </FilterSection>
            )}

            <FilterSection title="Price">
                <div className="space-y-2.5">
                    {[{ value: "", label: "Any price" }, ...PRICE_RANGES].map((r) => (
                        <label key={r.value || "any"} className="flex cursor-pointer items-center gap-3 text-sm">
                            <input
                                type="radio"
                                name={`${idPrefix}-price`}
                                checked={filters.price === r.value}
                                onChange={() => update({ ...filters, price: r.value })}
                                className="h-4 w-4 accent-ink"
                            />
                            {r.label}
                        </label>
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Size (UK)">
                <div className="grid grid-cols-4 gap-1.5">
                    {sizes.map((size) => {
                        const selected = filters.sizes.includes(size);
                        return (
                            <button
                                key={size}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => update({ ...filters, sizes: toggleIn(filters.sizes, size) })}
                                className={clsx(
                                    "rounded-lg border py-2 text-xs font-medium transition",
                                    selected ? "border-ink bg-ink text-white" : "border-line hover:border-ink"
                                )}
                            >
                                {size.replace("UK ", "")}
                            </button>
                        );
                    })}
                </div>
            </FilterSection>

            <FilterSection title="Offers">
                <label className="flex cursor-pointer items-center gap-3 text-sm">
                    <input
                        type="checkbox"
                        checked={filters.sale}
                        onChange={() => update({ ...filters, sale: !filters.sale })}
                        className="h-4 w-4 rounded accent-ink"
                    />
                    On sale
                </label>
            </FilterSection>
        </div>
    );
};

const ActiveFilterChips = ({ filters, update, categories }) => {
    const chips = [
        ...filters.categories.map((slug) => ({
            label: categories?.find((c) => c.slug === slug)?.name || slug,
            remove: () => update({ ...filters, categories: filters.categories.filter((c) => c !== slug) }),
        })),
        ...(filters.price
            ? [{ label: PRICE_RANGES.find((r) => r.value === filters.price).label, remove: () => update({ ...filters, price: "" }) }]
            : []),
        ...filters.sizes.map((size) => ({
            label: size,
            remove: () => update({ ...filters, sizes: filters.sizes.filter((s) => s !== size) }),
        })),
        ...(filters.sale ? [{ label: "On sale", remove: () => update({ ...filters, sale: false }) }] : []),
    ];
    if (!chips.length) return null;
    return (
        <div className="mb-6 flex flex-wrap items-center gap-2">
            {chips.map((chip) => (
                <button key={chip.label} type="button" onClick={chip.remove} className="chip bg-surface" aria-label={`Remove filter ${chip.label}`}>
                    {chip.label}
                    <LuX className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
            ))}
            <button
                type="button"
                onClick={() => update({ ...filters, sizes: [], price: "", sale: false, categories: [] })}
                className="px-2 text-sm font-medium underline underline-offset-4"
            >
                Clear all
            </button>
        </div>
    );
};

const ProductBrowser = ({ products, title, eyebrow, description, categories, currentCategory, baseQuery = {} }) => {
    const router = useRouter();
    const filters = useMemo(() => parseFilters(router.isReady ? router.query : {}), [router.isReady, router.query]);
    const [search, setSearch] = useState(filters.q);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const closeDrawer = useCallback(() => setDrawerOpen(false), []);

    const sizes = useMemo(() => collectSizes(products), [products]);
    const categoryNames = useMemo(
        () => Object.fromEntries((categories || []).map((c) => [c.slug, c.name])),
        [categories]
    );
    const results = useMemo(() => filterProducts(products, filters, categoryNames), [products, filters, categoryNames]);
    const activeCount = countActiveFilters(filters);

    const update = useCallback(
        (next) => {
            router.replace(
                { pathname: router.pathname, query: { ...baseQuery, ...serializeFilters(next) } },
                undefined,
                { shallow: true, scroll: false }
            );
        },
        [router, baseQuery]
    );

    // Keep the input in sync when the query changes from outside (header search, back button).
    const [prevQuery, setPrevQuery] = useState(filters.q);
    if (filters.q !== prevQuery) {
        setPrevQuery(filters.q);
        setSearch(filters.q);
    }

    useEffect(() => {
        if (search === filters.q) return;
        const t = setTimeout(() => update({ ...filters, q: search }), 250);
        return () => clearTimeout(t);
    }, [search]); // eslint-disable-line react-hooks/exhaustive-deps

    const panelProps = { filters, update, sizes, categories, currentCategory };

    return (
        <Container className="pt-8 md:pt-12">
            <div className="flex flex-col gap-2">
                {eyebrow && <p className="eyebrow">{eyebrow}</p>}
                <h1 className="font-display text-display-lg font-bold uppercase">
                    {filters.q ? <>Results for &ldquo;{filters.q}&rdquo;</> : title}
                </h1>
                {description && !filters.q && <p className="max-w-2xl text-muted">{description}</p>}
            </div>

            <div className="sticky top-16 z-20 -mx-4 mt-6 flex flex-wrap items-center gap-2 border-b border-line bg-white/90 px-4 py-3 backdrop-blur md:top-[72px] sm:-mx-6 sm:flex-nowrap sm:px-6 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
                <div className="relative w-full min-w-0 sm:w-auto sm:flex-1 lg:max-w-sm">
                    <label htmlFor="browse-search" className="sr-only">
                        Search within results
                    </label>
                    <LuSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                    <input
                        id="browse-search"
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name or style"
                        className="h-10 w-full rounded-full border border-line bg-white pl-10 pr-4 text-sm placeholder:text-muted focus:border-ink focus:outline-none"
                    />
                </div>
                <button type="button" onClick={() => setDrawerOpen(true)} className="chip h-10 flex-1 justify-center sm:flex-none lg:hidden" aria-label={`Filters${activeCount ? `, ${activeCount} active` : ""}`}>
                    <LuSlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                    <span>Filters</span>
                    {activeCount > 0 && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[11px] font-bold text-white">{activeCount}</span>
                    )}
                </button>
                <label htmlFor="browse-sort" className="sr-only">
                    Sort by
                </label>
                <select
                    id="browse-sort"
                    value={filters.sort}
                    onChange={(e) => update({ ...filters, sort: e.target.value })}
                    className="h-10 flex-1 cursor-pointer rounded-full border border-line bg-white pl-4 pr-9 text-sm font-medium focus:border-ink focus:outline-none sm:flex-none lg:ml-auto"
                >
                    {SORT_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="mt-6 lg:mt-8 lg:grid lg:grid-cols-[240px_1fr] lg:gap-12">
                <aside aria-label="Filters" className="hidden lg:block">
                    <div className="sticky top-28">
                        <FilterPanel {...panelProps} idPrefix="desktop" />
                    </div>
                </aside>

                <section aria-live="polite" aria-label="Products">
                    <div className="mb-4 flex items-center justify-between">
                        <p className="text-sm text-muted">
                            {results.length} {results.length === 1 ? "style" : "styles"}
                        </p>
                    </div>
                    <ActiveFilterChips filters={filters} update={update} categories={categories} />
                    {results.length ? (
                        <ProductGrid products={results} priorityCount={3} />
                    ) : (
                        <EmptyState
                            icon={LuSearchX}
                            title="No matches"
                            action={
                                <button
                                    type="button"
                                    className="btn-primary"
                                    onClick={() => {
                                        setSearch("");
                                        update(parseFilters({}));
                                    }}
                                >
                                    Clear search and filters
                                </button>
                            }
                        >
                            Nothing fits that combination. Try a different size, a wider price range or a broader search.
                        </EmptyState>
                    )}
                </section>
            </div>

            <Drawer
                id="filters-drawer"
                open={drawerOpen}
                onClose={closeDrawer}
                title="Filters"
                footer={
                    <button type="button" className="btn-primary w-full" onClick={closeDrawer}>
                        Show {results.length} {results.length === 1 ? "result" : "results"}
                    </button>
                }
            >
                <FilterPanel {...panelProps} idPrefix="mobile" />
            </Drawer>
        </Container>
    );
};

export default ProductBrowser;
