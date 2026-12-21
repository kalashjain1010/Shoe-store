import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";

// next/image with a shimmer placeholder until the image has loaded.
const ProductImage = ({ alt, className, wrapperClassName, onLoad, ...props }) => {
    const [loaded, setLoaded] = useState(false);
    return (
        <span className={clsx("absolute inset-0 block", !loaded && "skeleton", wrapperClassName)}>
            <Image
                fill
                alt={alt}
                {...props}
                onLoad={(e) => {
                    setLoaded(true);
                    onLoad?.(e);
                }}
                className={clsx(
                    "object-cover transition-opacity duration-500",
                    loaded ? "opacity-100" : "opacity-0",
                    className
                )}
            />
        </span>
    );
};

export default ProductImage;
