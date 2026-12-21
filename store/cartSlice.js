import { createSlice } from "@reduxjs/toolkit";

export const MAX_QUANTITY = 10;

// A cart line is one product in one size.
const findLineIndex = (cartItems, { id, selectedSize }) =>
    cartItems.findIndex((p) => p.id === id && p.selectedSize === selectedSize);

export const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cartItems: [],
    },
    reducers: {
        addToCart: (state, action) => {
            const index = findLineIndex(state.cartItems, action.payload);
            if (index !== -1) {
                const item = state.cartItems[index];
                item.quantity = Math.min(item.quantity + 1, MAX_QUANTITY);
            } else {
                state.cartItems.push({ ...action.payload, quantity: 1 });
            }
        },
        updateCart: (state, action) => {
            const { id, selectedSize, key, val } = action.payload;
            const index = findLineIndex(state.cartItems, { id, selectedSize });
            if (index === -1) return;
            const item = state.cartItems[index];

            if (key === "selectedSize") {
                const existingIndex = findLineIndex(state.cartItems, {
                    id,
                    selectedSize: val,
                });
                if (existingIndex !== -1 && existingIndex !== index) {
                    const existing = state.cartItems[existingIndex];
                    existing.quantity = Math.min(
                        existing.quantity + item.quantity,
                        MAX_QUANTITY
                    );
                    state.cartItems.splice(index, 1);
                    return;
                }
            }
            item[key] = val;
        },
        removeFromCart: (state, action) => {
            const index = findLineIndex(state.cartItems, action.payload);
            if (index !== -1) {
                state.cartItems.splice(index, 1);
            }
        },
    },
});

// Action creators are generated for each case reducer function
export const { addToCart, updateCart, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;
