import { createSlice } from "@reduxjs/toolkit";
import { hydrate } from "./actions";

export const MAX_QUANTITY = 10;

export const lineKey = (slug, size) => `${slug}::${size}`;

const clampQuantity = (q) =>
    Math.min(Math.max(1, Math.floor(Number(q)) || 1), MAX_QUANTITY);

const isValidLine = (item) =>
    item &&
    typeof item.slug === "string" &&
    typeof item.selectedSize === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.quantity);

export const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: [],
        hydrated: false,
    },
    reducers: {
        // payload: { product: toCartProduct(product), size, quantity? }
        addToCart: (state, action) => {
            const { product, size, quantity = 1 } = action.payload;
            const key = lineKey(product.slug, size);
            const existing = state.items.find((i) => i.key === key);
            if (existing) {
                existing.quantity = clampQuantity(existing.quantity + quantity);
            } else {
                state.items.push({
                    ...product,
                    key,
                    selectedSize: size,
                    quantity: clampQuantity(quantity),
                });
            }
        },
        updateQuantity: (state, action) => {
            const item = state.items.find((i) => i.key === action.payload.key);
            if (item) item.quantity = clampQuantity(action.payload.quantity);
        },
        changeSize: (state, action) => {
            const { key, size } = action.payload;
            const index = state.items.findIndex((i) => i.key === key);
            if (index === -1) return;
            const item = state.items[index];
            const newKey = lineKey(item.slug, size);
            if (newKey === key) return;

            const existing = state.items.find((i) => i.key === newKey);
            if (existing) {
                existing.quantity = clampQuantity(
                    existing.quantity + item.quantity
                );
                state.items.splice(index, 1);
            } else {
                item.selectedSize = size;
                item.key = newKey;
            }
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter(
                (i) => i.key !== action.payload.key
            );
        },
        clearCart: (state) => {
            state.items = [];
        },
    },
    extraReducers: (builder) => {
        builder.addCase(hydrate, (state, action) => {
            const items = action.payload?.cart?.items;
            if (Array.isArray(items)) {
                state.items = items.filter(isValidLine).map((i) => ({
                    ...i,
                    key: lineKey(i.slug, i.selectedSize),
                    quantity: clampQuantity(i.quantity),
                }));
            }
            state.hydrated = true;
        });
    },
});

export const {
    addToCart,
    updateQuantity,
    changeSize,
    removeFromCart,
    clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartHydrated = (state) => state.cart.hydrated;
export const selectCartCount = (state) =>
    state.cart.items.reduce((n, i) => n + i.quantity, 0);
export const selectCartSubtotal = (state) =>
    state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
export const selectCartSavings = (state) =>
    state.cart.items.reduce(
        (sum, i) =>
            sum +
            (i.originalPrice && i.originalPrice > i.price
                ? (i.originalPrice - i.price) * i.quantity
                : 0),
        0
    );

export default cartSlice.reducer;
