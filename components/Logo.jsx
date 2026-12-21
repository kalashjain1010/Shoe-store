import Link from "next/link";
import clsx from "clsx";

export const Swoosh = ({ className }) => (
    <svg
        viewBox="0 0 215 75"
        aria-hidden="true"
        className={className}
        fill="currentColor"
    >
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M214.505 0L57.6344 66.5427C44.5737 72.0839 33.5865 74.8486 24.7325 74.8486C14.7701 74.8486 7.51288 71.3332 3.05605 64.3143C-2.72353 55.2576 -0.197201 40.6954 9.71747 25.3229C15.6043 16.3378 23.088 8.09142 30.381 0.202586C28.665 2.99109 13.5189 28.1948 30.083 40.0638C33.3601 42.4472 38.0195 43.615 43.7515 43.615C48.3513 43.615 53.6304 42.8643 59.4338 41.3508L214.505 0Z"
        />
    </svg>
);

const Logo = ({ className }) => (
    <Link
        href="/"
        className={clsx("flex items-center gap-2.5 rounded-md", className)}
        aria-label="Shoe Store home"
    >
        <Swoosh className="h-5 w-auto md:h-6" />
        <span className="font-display text-xl font-bold uppercase tracking-wide">
            Shoe Store
        </span>
    </Link>
);

export default Logo;
