import { LuMinus, LuPlus } from "react-icons/lu";

const QuantityStepper = ({ value, min = 1, max, onChange, label }) => (
    <div className="inline-flex h-10 items-center rounded-full border border-line" role="group" aria-label={label}>
        <button
            type="button"
            onClick={() => onChange(value - 1)}
            disabled={value <= min}
            aria-label="Decrease quantity"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-surface disabled:opacity-30"
        >
            <LuMinus className="h-4 w-4" aria-hidden="true" />
        </button>
        <output aria-live="polite" className="w-6 text-center text-sm font-semibold tabular-nums">
            {value}
        </output>
        <button
            type="button"
            onClick={() => onChange(value + 1)}
            disabled={value >= max}
            aria-label="Increase quantity"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-surface disabled:opacity-30"
        >
            <LuPlus className="h-4 w-4" aria-hidden="true" />
        </button>
    </div>
);

export default QuantityStepper;
