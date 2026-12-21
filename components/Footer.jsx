import Link from "next/link";
import { FaFacebookF, FaGithub, FaInstagram, FaXTwitter } from "react-icons/fa6";
import Container from "./Container";
import { Swoosh } from "./Logo";
import { NAV_LINKS } from "@/lib/navigation";

const HELP_LINKS = [
    { href: "/cart", label: "Your bag" },
    { href: "/wishlist", label: "Wishlist" },
    { href: "/checkout", label: "Checkout" },
];

const SOCIALS = [
    { href: "https://github.com/kalashjain1010/Shoe-store", label: "Source on GitHub", Icon: FaGithub },
    { href: "https://www.instagram.com/kalash.png/", label: "Instagram", Icon: FaInstagram },
    { href: "https://twitter.com/kalash__jain_", label: "X (Twitter)", Icon: FaXTwitter },
    { href: "https://facebook.com/kalash.1010", label: "Facebook", Icon: FaFacebookF },
];

const FooterColumn = ({ title, links }) => (
    <div>
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">{title}</h2>
        <ul className="mt-4 space-y-3">
            {links.map((link) => (
                <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/80 transition hover:text-white">
                        {link.label}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
);

const Footer = () => (
    <footer className="mt-24 bg-ink text-white">
        <Container className="grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div className="max-w-sm">
                <div className="flex items-center gap-2.5">
                    <Swoosh className="h-6 w-auto" />
                    <span className="font-display text-2xl font-bold uppercase tracking-wide">Shoe Store</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                    A demo sneaker storefront built with Next.js, Tailwind CSS and Redux Toolkit. Browse, save
                    favourites and check out. No real payments are ever taken.
                </p>
            </div>
            <FooterColumn title="Shop" links={NAV_LINKS} />
            <FooterColumn title="Your account" links={HELP_LINKS} />
            <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Follow</h2>
                <ul className="mt-4 flex gap-2">
                    {SOCIALS.map(({ href, label, Icon }) => (
                        <li key={href}>
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-ink focus-visible:ring-white focus-visible:ring-offset-ink"
                            >
                                <Icon className="h-4 w-4" aria-hidden="true" />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </Container>
        <Container className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/50 md:flex-row md:justify-between">
            <p>© {new Date().getFullYear()} Kalash Jain. Portfolio project, not affiliated with Nike.</p>
            <p>Product names and images belong to their respective owners.</p>
        </Container>
    </footer>
);

export default Footer;
