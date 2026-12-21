import clsx from "clsx";

const SizePicker = ({ sizes, value, onChange, error, id = "size" }) => (
    <fieldset aria-describedby={error ? `${id}-error` : undefined}>
        <legend className="mb-3 flex w-full items-center justify-between text-sm font-semibold">
            <span>Select size</span>
            <span className="font-normal text-muted">UK sizing</span>
        </legend>
        <div id={`${id}-grid`} className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {sizes.map(({ size, enabled }) => {
                const inputId = `${id}-${size.replace(/\W+/g, "-")}`;
                return (
                    <div key={size}>
                        <input
                            type="radio"
                            id={inputId}
                            name={id}
                            value={size}
                            checked={value === size}
                            disabled={!enabled}
                            onChange={() => onChange(size)}
                            className="peer sr-only"
                        />
                        <label
                            htmlFor={inputId}
                            className={clsx(
                                "flex h-12 items-center justify-center rounded-xl border text-sm font-medium transition",
                                "peer-focus-visible:ring-2 peer-focus-visible:ring-ink peer-focus-visible:ring-offset-2",
                                enabled
                                    ? "cursor-pointer border-line hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white"
                                    : "cursor-not-allowed border-line bg-surface text-muted/60 line-through",
                                error && enabled && "border-sale/50"
                            )}
                        >
                            {size}
                            {!enabled && <span className="sr-only"> (sold out)</span>}
                        </label>
                    </div>
                );
            })}
        </div>
        {error && (
            <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-medium text-sale">
                {error}
            </p>
        )}
    </fieldset>
);

export default SizePicker;
