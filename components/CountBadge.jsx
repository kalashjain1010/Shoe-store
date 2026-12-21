const CountBadge = ({ count }) =>
    count > 0 ? (
        <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold leading-none text-white animate-fade-in"
        >
            {count > 99 ? "99+" : count}
        </span>
    ) : null;

export default CountBadge;
