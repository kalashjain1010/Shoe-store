import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { LuArrowRight, LuHeart, LuShoppingBag } from "react-icons/lu";
import Drawer from "./Drawer";
import SearchForm from "./SearchForm";
import { NAV_LINKS } from "@/lib/navigation";

const MobileMenu = ({ open, onClose, wishlistCount, cartCount }) => {
    const router = useRouter();

    useEffect(() => {
        router.events.on("routeChangeStart", onClose);
        return () => router.events.off("routeChangeStart", onClose);
    }, [router.events, onClose]);

    return (
        <Drawer
            id="mobile-menu"
            open={open}
            onClose={onClose}
            title="Menu"
            footer={
                <div className="grid grid-cols-2 gap-3">
                    <Link href="/wishlist" className="btn-secondary">
                        <LuHeart className="h-[18px] w-[18px]" aria-hidden="true" />
                        Wishlist{wishlistCount ? ` (${wishlistCount})` : ""}
                    </Link>
                    <Link href="/cart" className="btn-primary">
                        <LuShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
                        Bag{cartCount ? ` (${cartCount})` : ""}
                    </Link>
                </div>
            }
        >
            <SearchForm id="mobile-search" onSubmitted={onClose} />
            <nav aria-label="Mobile" className="mt-6">
                <ul className="divide-y divide-line">
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className="flex items-center justify-between py-4 font-display text-2xl font-semibold uppercase tracking-wide"
                            >
                                {link.label}
                                <LuArrowRight className="h-5 w-5 text-muted" aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </Drawer>
    );
};

export default MobileMenu;
