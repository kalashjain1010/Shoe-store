import { useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import ProductImage from "./ProductImage";

const ProductGallery = ({ images, name }) => {
    const [active, setActive] = useState(0);
    const trackRef = useRef(null);

    const onScroll = () => {
        const track = trackRef.current;
        if (!track) return;
        setActive(Math.round(track.scrollLeft / track.clientWidth));
    };

    const goTo = (index) => {
        setActive(index);
        const track = trackRef.current;
        if (track && track.scrollWidth > track.clientWidth) {
            track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
        }
    };

    return (
        <div className="flex flex-col-reverse gap-3 md:flex-row">
            <div
                role="group"
                aria-label={`${name} images`}
                className="hidden gap-3 md:flex md:w-20 md:shrink-0 md:flex-col"
            >
                {images.map((img, i) => (
                    <button
                        key={img.url}
                        type="button"
                        aria-pressed={active === i}
                        aria-label={`Show image ${i + 1} of ${images.length}`}
                        onClick={() => goTo(i)}
                        onMouseEnter={() => goTo(i)}
                        className={clsx(
                            "relative aspect-square overflow-hidden rounded-xl bg-surface transition",
                            active === i ? "ring-2 ring-ink" : "opacity-70 hover:opacity-100"
                        )}
                    >
                        <Image src={img.url} alt="" fill sizes="80px" className="object-cover" />
                    </button>
                ))}
            </div>

            <div className="relative min-w-0 flex-1">
                {/* Mobile: swipeable scroll-snap track. Desktop: single active image. */}
                <div
                    ref={trackRef}
                    onScroll={onScroll}
                    className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-3xl md:overflow-hidden"
                >
                    {images.map((img, i) => (
                        <div
                            key={img.url}
                            className={clsx(
                                "relative aspect-[4/5] w-full shrink-0 snap-center bg-surface",
                                active !== i && "md:hidden"
                            )}
                        >
                            <ProductImage
                                src={img.url}
                                alt={img.alt}
                                sizes="(min-width: 1024px) 50vw, 100vw"
                                priority={i === 0}
                            />
                        </div>
                    ))}
                </div>

                <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5 md:hidden" aria-hidden="true">
                    {images.map((img, i) => (
                        <span
                            key={img.url}
                            className={clsx(
                                "h-1.5 rounded-full transition-all",
                                active === i ? "w-5 bg-ink" : "w-1.5 bg-ink/30"
                            )}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductGallery;
