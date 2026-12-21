import Header from "./Header";
import Footer from "./Footer";

const Layout = ({ children }) => (
    <div className="flex min-h-screen flex-col">
        <a
            href="#main"
            className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
            Skip to content
        </a>
        <div className="bg-ink py-2 text-center text-xs font-medium text-white">
            Demo store<span className="hidden sm:inline"> · Free delivery on every order</span> · You&apos;ll never be charged
        </div>
        <Header />
        <main id="main" className="flex-1">
            {children}
        </main>
        <Footer />
    </div>
);

export default Layout;
