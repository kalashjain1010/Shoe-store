import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import clsx from "clsx";
import { LuHeart, LuMenu, LuShoppingBag } from "react-icons/lu";
import Container from "./Container";
import Logo from "./Logo";
import SearchForm from "./SearchForm";
import CountBadge from "./CountBadge";
import MobileMenu from "./MobileMenu";
import { NAV_LINKS } from "@/lib/navigation";
import { selectCartCount, selectCartHydrated } from "@/store/cartSlice";
import { selectWishlist, selectWishlistHydrated } from "@/store/wishlistSlice";

const isActive = (router, href) =>
    href === "/shop"
        ? router.pathname === "/shop"
        : router.asPath.split("?")[0] === href;

const Header = () => {
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const closeMenu = useCallback(() => setMenuOpen(false), []);

    const cartCount = useSelector(selectCartCount);
    const wishlistCount = useSelector(selectWishlist).length;
    const cartHydrated = useSelector(selectCartHydrated);
    const wishlistHydrated = useSelector(selectWishlistHydrated);
    const hydrated = cartHydrated && wishlistHydrated;

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={clsx(
                "sticky top-0 z-40 border-b bg-white/85 backdrop-blur-md transition-shadow supports-[backdrop-filter]:bg-white/75",
                scrolled ? "border-line shadow-[0_1px_12px_rgb(0_0_0/0.06)]" : "border-transparent"
            )}
        >
            <Container className="flex h-16 items-center gap-4 md:h-[72px]">
                <Logo className="shrink-0" />

                <nav aria-label="Main" className="ml-6 hidden flex-1 lg:block">
                    <ul className="flex items-center gap-1">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    aria-current={isActive(router, link.href) ? "page" : undefined}
                                    className={clsx(
                                        "relative rounded-full px-3.5 py-2 text-sm font-medium transition hover:bg-surface",
                                        isActive(router, link.href) && "bg-surface"
                                    )}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="ml-auto flex items-center gap-1 lg:ml-0">
                    <SearchForm className="mr-2 hidden w-56 md:block xl:w-64" />

                    <Link
                        href="/wishlist"
                        className="icon-btn hidden sm:inline-flex"
                        aria-label={`Wishlist${hydrated && wishlistCount ? `, ${wishlistCount} items` : ""}`}
                    >
                        <LuHeart className="h-[22px] w-[22px]" aria-hidden="true" />
                        {hydrated && <CountBadge count={wishlistCount} />}
                    </Link>

                    <Link
                        href="/cart"
                        className="icon-btn"
                        aria-label={`Bag${hydrated && cartCount ? `, ${cartCount} items` : ""}`}
                    >
                        <LuShoppingBag className="h-[22px] w-[22px]" aria-hidden="true" />
                        {hydrated && <CountBadge count={cartCount} />}
                    </Link>

                    <button
                        type="button"
                        className="icon-btn lg:hidden"
                        aria-label="Open menu"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setMenuOpen(true)}
                    >
                        <LuMenu className="h-[22px] w-[22px]" aria-hidden="true" />
                    </button>
                </div>
            </Container>

            <MobileMenu
                open={menuOpen}
                onClose={closeMenu}
                wishlistCount={hydrated ? wishlistCount : 0}
                cartCount={hydrated ? cartCount : 0}
            />
        </header>
    );
};

export default Header;
