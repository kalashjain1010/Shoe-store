import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import wishlistReducer from "./wishlistSlice";

export const STORAGE_KEY = "shoe-store:v1";

export const loadPersistedState = () => {
    try {
        return JSON.parse(window.localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
};

const persist = (store) => {
    let last;
    store.subscribe(() => {
        const { cart, wishlist } = store.getState();
        // Never overwrite saved data with the empty pre-hydration state.
        if (!cart.hydrated || !wishlist.hydrated) return;
        const snapshot = JSON.stringify({
            cart: { items: cart.items },
            wishlist: { slugs: wishlist.slugs },
        });
        if (snapshot === last) return;
        last = snapshot;
        try {
            window.localStorage.setItem(STORAGE_KEY, snapshot);
        } catch {
            // Storage full or disabled: the cart still works for this session.
        }
    });
};

export const makeStore = () => {
    const store = configureStore({
        reducer: {
            cart: cartReducer,
            wishlist: wishlistReducer,
        },
    });
    if (typeof window !== "undefined") persist(store);
    return store;
};
