import { useEffect, useId, useRef } from "react";
import { LuX } from "react-icons/lu";

const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

// Accessible side drawer: focus trap, Escape to close, scroll lock, focus restore.
const Drawer = ({ open, onClose, title, id, children, footer }) => {
    const panelRef = useRef(null);
    const titleId = useId();

    useEffect(() => {
        if (!open) return;
        const previouslyFocused = document.activeElement;
        const panel = panelRef.current;
        panel?.querySelector("[data-autofocus]")?.focus();
        document.body.style.overflow = "hidden";

        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                onClose();
                return;
            }
            if (e.key !== "Tab" || !panel) return;
            const focusable = [...panel.querySelectorAll(FOCUSABLE)];
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = "";
            previouslyFocused?.focus?.();
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={onClose} aria-hidden="true" />
            <div
                id={id}
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-pop animate-slide-in-right"
            >
                <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
                    <h2 id={titleId} className="font-display text-xl font-bold uppercase tracking-wide">
                        {title}
                    </h2>
                    <button
                        type="button"
                        className="icon-btn -mr-2"
                        aria-label="Close"
                        onClick={onClose}
                        data-autofocus
                    >
                        <LuX className="h-6 w-6" aria-hidden="true" />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto px-5 py-6">{children}</div>
                {footer && <div className="shrink-0 border-t border-line p-5">{footer}</div>}
            </div>
        </div>
    );
};

export default Drawer;
