import clsx from "clsx";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products, className, priorityCount = 0 }) => (
    <ul
        className={clsx(
            "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 md:gap-y-12",
            className
        )}
    >
        {products.map((product, i) => (
            <li key={product.slug}>
                <ProductCard product={product} priority={i < priorityCount} />
            </li>
        ))}
    </ul>
);

export default ProductGrid;
