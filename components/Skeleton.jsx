import clsx from "clsx";

const Skeleton = ({ className }) => (
    <div aria-hidden="true" className={clsx("skeleton rounded-xl", className)} />
);

export const LineItemsSkeleton = ({ rows = 2 }) => (
    <div role="status" aria-label="Loading" className="space-y-6">
        {Array.from({ length: rows }, (_, i) => (
            <div key={i} className="flex gap-4">
                <Skeleton className="h-28 w-28 shrink-0 rounded-2xl" />
                <div className="flex-1 space-y-3 py-1">
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-8 w-1/2" />
                </div>
            </div>
        ))}
    </div>
);

export const GridSkeleton = ({ count = 3 }) => (
    <div role="status" aria-label="Loading" className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3">
        {Array.from({ length: count }, (_, i) => (
            <div key={i}>
                <Skeleton className="aspect-square rounded-3xl" />
                <Skeleton className="mt-3 h-4 w-3/4" />
                <Skeleton className="mt-2 h-4 w-1/3" />
            </div>
        ))}
    </div>
);

export default Skeleton;
