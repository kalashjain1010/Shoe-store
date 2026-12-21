import { useState } from "react";
import { useRouter } from "next/router";
import clsx from "clsx";
import { LuSearch } from "react-icons/lu";

const SearchForm = ({ className, onSubmitted, autoFocus = false, id = "site-search" }) => {
    const router = useRouter();
    const urlQuery = router.pathname === "/shop" && typeof router.query.q === "string" ? router.query.q : null;
    const [value, setValue] = useState(urlQuery || "");
    const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);

    // Mirror the /shop?q= value into the field when it changes (e.g. back button).
    if (urlQuery !== prevUrlQuery) {
        setPrevUrlQuery(urlQuery);
        if (urlQuery !== null) setValue(urlQuery);
    }

    const onSubmit = (e) => {
        e.preventDefault();
        const q = value.trim();
        router.push(q ? { pathname: "/shop", query: { q } } : "/shop");
        onSubmitted?.();
    };

    return (
        <form role="search" onSubmit={onSubmit} className={clsx("relative", className)}>
            <label htmlFor={id} className="sr-only">
                Search products
            </label>
            <LuSearch
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted"
            />
            <input
                id={id}
                type="search"
                value={value}
                autoFocus={autoFocus}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search shoes"
                className="h-10 w-full rounded-full border border-transparent bg-surface pl-10 pr-4 text-sm text-ink placeholder:text-muted transition hover:bg-surface-strong focus:border-ink focus:bg-white focus:outline-none"
            />
        </form>
    );
};

export default SearchForm;
