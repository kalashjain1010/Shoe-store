import clsx from "clsx";

const Container = ({ as: Tag = "div", className, children, ...props }) => (
    <Tag
        className={clsx("mx-auto w-full max-w-page px-4 sm:px-6 lg:px-10", className)}
        {...props}
    >
        {children}
    </Tag>
);

export default Container;
