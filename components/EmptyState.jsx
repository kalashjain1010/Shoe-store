import clsx from "clsx";

const EmptyState = ({ icon: Icon, title, children, action, className }) => (
    <div className={clsx("flex flex-col items-center rounded-3xl bg-surface px-6 py-16 text-center", className)}>
        {Icon && (
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-card">
                <Icon className="h-7 w-7" aria-hidden="true" />
            </span>
        )}
        <h2 className="mt-6 font-display text-display-md font-bold uppercase">{title}</h2>
        {children && <div className="mt-3 max-w-md text-muted">{children}</div>}
        {action && <div className="mt-8">{action}</div>}
    </div>
);

export default EmptyState;
