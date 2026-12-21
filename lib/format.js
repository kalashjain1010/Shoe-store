const inr = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

export const formatPrice = (value) => inr.format(value);

export const discountPercent = (originalPrice, price) =>
    originalPrice && originalPrice > price
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : 0;

// Splits a product description into paragraphs and trailing "Key: value" specs.
export const parseDescription = (text = "") => {
    const paragraphs = [];
    const specs = [];
    for (const block of text.split(/\n\s*\n/)) {
        const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
        const specLines = lines.filter((l) =>
            /^(Colour Shown|Style):\s*\S/.test(l)
        );
        if (specLines.length === lines.length) {
            for (const line of specLines) {
                const [label, ...rest] = line.split(":");
                specs.push({ label: label.trim(), value: rest.join(":").trim() });
            }
        } else {
            paragraphs.push(lines.join(" "));
        }
    }
    return { paragraphs, specs };
};
