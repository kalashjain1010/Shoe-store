import { useSyncExternalStore } from "react";

const LAST_ORDER_KEY = "shoe-store:last-order";

export const createOrderId = () =>
    `SS-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 6)
        .toUpperCase()}`;

export const saveLastOrder = (order) => {
    try {
        window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
    } catch {
        // Storage can be unavailable (private mode, quota); the success page degrades gracefully.
    }
};

const subscribe = (onChange) => {
    window.addEventListener("storage", onChange);
    return () => window.removeEventListener("storage", onChange);
};

// Raw JSON of the last order; undefined during server render and hydration.
export const useLastOrderJson = () =>
    useSyncExternalStore(
        subscribe,
        () => {
            try {
                return window.localStorage.getItem(LAST_ORDER_KEY);
            } catch {
                return null;
            }
        },
        () => undefined
    );
