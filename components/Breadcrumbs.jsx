import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";

const Breadcrumbs = ({ items }) => (
    <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
            {items.map((item, i) => {
                const last = i === items.length - 1;
                return (
                    <li key={item.label} className="flex items-center gap-1">
                        {last ? (
                            <span aria-current="page" className="text-ink">
                                {item.label}
                            </span>
                        ) : (
                            <>
                                <Link href={item.href} className="rounded hover:text-ink">
                                    {item.label}
                                </Link>
                                <LuChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </>
                        )}
                    </li>
                );
            })}
        </ol>
    </nav>
);

export default Breadcrumbs;
