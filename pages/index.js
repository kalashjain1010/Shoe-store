import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuArrowUpRight, LuRotateCcw, LuShieldCheck, LuTruck } from "react-icons/lu";
import Container from "@/components/Container";
import ProductGrid from "@/components/ProductGrid";
import Seo from "@/components/Seo";
import { getAllProducts, getCategories, getProductsByCategory } from "@/lib/catalog";
import { discountPercent } from "@/lib/format";
import heroImage from "@/public/images/hero-jordan.png";
import voltImage from "@/public/images/promo-volt.png";
import runnerImage from "@/public/images/promo-runner.png";

const PERKS = [
    { Icon: LuTruck, title: "Free delivery", text: "On every order, no minimum spend." },
    { Icon: LuRotateCcw, title: "30-day returns", text: "Changed your mind? Send it back." },
    { Icon: LuShieldCheck, title: "Safe checkout", text: "Demo mode: you are never charged." },
];

const SectionHeading = ({ eyebrow, title, href, linkLabel }) => (
    <div className="mb-8 flex items-end justify-between gap-4">
        <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 className="mt-2 font-display text-display-md font-bold uppercase">{title}</h2>
        </div>
        {href && (
            <Link href={href} className="group inline-flex shrink-0 items-center gap-1.5 rounded-full text-sm font-semibold">
                {linkLabel}
                <LuArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
        )}
    </div>
);

export default function Home({ featured, categories, maxDiscount }) {
    return (
        <>
            <Seo />

            <Container className="pt-4 md:pt-6">
                <section className="relative isolate overflow-hidden rounded-4xl bg-[#e8262b] text-white">
                    <Image
                        src={heroImage}
                        alt="A pair of black and infrared Air Jordan 6 sneakers on a red background"
                        priority
                        placeholder="blur"
                        sizes="(min-width: 1440px) 1360px, 100vw"
                        className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center] md:object-center"
                    />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/60 via-black/10 to-transparent md:bg-gradient-to-r md:from-black/55 md:via-black/15" />
                    <div className="flex min-h-[520px] flex-col justify-end p-6 sm:p-10 md:min-h-[600px] md:max-w-2xl md:justify-center md:p-14">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">New season · Jordan</p>
                        <h1 className="mt-3 font-display text-display-xl font-extrabold uppercase">
                            <span className="block">Fly your</span> <span className="block">own way</span>
                        </h1>
                        <p className="mt-4 max-w-md text-base text-white/85 md:text-lg">
                            Court-ready classics and fresh drops built for speed, comfort and everyday style.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link href="/shop" className="btn-light px-7">
                                Shop all shoes
                            </Link>
                            <Link
                                href="/category/jordan"
                                className="btn border border-white/60 px-7 text-white hover:bg-white/10"
                            >
                                Explore Jordan
                            </Link>
                        </div>
                    </div>
                </section>
            </Container>

            <Container as="section" className="mt-20 md:mt-28" aria-labelledby="categories-title">
                <div className="mb-8">
                    <p className="eyebrow">Find your fit</p>
                    <h2 id="categories-title" className="mt-2 font-display text-display-md font-bold uppercase">
                        Shop by category
                    </h2>
                </div>
                <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                    {categories.map((c) => (
                        <li key={c.slug}>
                            <Link
                                href={`/category/${c.slug}`}
                                className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-surface"
                            >
                                <Image
                                    src={c.image.url}
                                    alt=""
                                    fill
                                    sizes="(min-width: 1024px) 25vw, 50vw"
                                    className="object-cover transition duration-500 group-hover:scale-105"
                                />
                                <span className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-white/90 px-4 py-3 backdrop-blur">
                                    <span>
                                        <span className="block font-display text-xl font-bold uppercase leading-none">{c.name}</span>
                                        <span className="mt-1 block text-xs text-muted">{c.productCount} styles</span>
                                    </span>
                                    <LuArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Container>

            <Container as="section" className="mt-20 md:mt-28" aria-label="Trending now">
                <SectionHeading eyebrow="Trending now" title="Fresh on court" href="/shop" linkLabel="Shop all" />
                <ProductGrid products={featured} />
            </Container>

            <Container as="section" className="mt-20 grid gap-3 sm:gap-5 md:mt-28 md:grid-cols-2" aria-label="Featured collections">
                {[
                    {
                        href: "/shop?sale=1",
                        image: voltImage,
                        alt: "A volt green training shoe",
                        eyebrow: "Limited time",
                        title: `Up to ${maxDiscount}% off`,
                        text: "Selected styles at their best prices.",
                        dark: true,
                    },
                    {
                        href: "/category/running-shoes",
                        image: runnerImage,
                        alt: "A white and orange running shoe",
                        eyebrow: "Running",
                        title: "Built for miles",
                        text: "Cushioned, lightweight and ready to go.",
                    },
                ].map((promo) => (
                    <Link key={promo.href} href={promo.href} className="group relative block aspect-[4/3] overflow-hidden rounded-4xl md:aspect-[16/11]">
                        <Image
                            src={promo.image}
                            alt={promo.alt}
                            placeholder="blur"
                            fill
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">{promo.eyebrow}</p>
                            <h3 className="mt-2 font-display text-display-md font-bold uppercase">{promo.title}</h3>
                            <p className="mt-1 text-white/85">{promo.text}</p>
                            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 group-hover:underline">
                                Shop now <LuArrowRight className="h-4 w-4" aria-hidden="true" />
                            </span>
                        </div>
                    </Link>
                ))}
            </Container>

            <Container as="section" className="mt-20 md:mt-28" aria-label="Why shop with us">
                <ul className="grid gap-4 rounded-4xl border border-line p-6 sm:grid-cols-3 sm:p-10">
                    {PERKS.map(({ Icon, title, text }) => (
                        <li key={title} className="flex items-start gap-4">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface">
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span>
                                <span className="block font-semibold">{title}</span>
                                <span className="block text-sm text-muted">{text}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </Container>
        </>
    );
}

export function getStaticProps() {
    const products = getAllProducts();
    const used = new Set();
    // Give each category tile a different product shot where possible.
    const categories = getCategories().map((c) => {
        const inCategory = getProductsByCategory(c.slug);
        const pick = inCategory.find((p) => !used.has(p.slug)) || inCategory[0];
        used.add(pick.slug);
        return { ...c, image: pick.thumbnail };
    });
    const maxDiscount = Math.max(...products.map((p) => discountPercent(p.originalPrice, p.price)));
    return {
        props: {
            featured: products,
            categories,
            maxDiscount,
        },
    };
}
