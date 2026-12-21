import { createSlice } from "@reduxjs/toolkit";
import { hydrate } from "./actions";

export const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: {
        slugs: [],
        hydrated: false,
    },
    reducers: {
        toggleWishlist: (state, action) => {
            const slug = action.payload;
            state.slugs = state.slugs.includes(slug)
                ? state.slugs.filter((s) => s !== slug)
                : [...state.slugs, slug];
        },
        removeFromWishlist: (state, action) => {
            state.slugs = state.slugs.filter((s) => s !== action.payload);
        },
    },
    extraReducers: (builder) => {
        builder.addCase(hydrate, (state, action) => {
            const slugs = action.payload?.wishlist?.slugs;
            if (Array.isArray(slugs)) {
                state.slugs = [
                    ...new Set(slugs.filter((s) => typeof s === "string")),
                ];
            }
            state.hydrated = true;
        });
    },
});

export const { toggleWishlist, removeFromWishlist } = wishlistSlice.actions;

export const selectWishlist = (state) => state.wishlist.slugs;
export const selectWishlistHydrated = (state) => state.wishlist.hydrated;
export const selectIsWishlisted = (slug) => (state) =>
    state.wishlist.slugs.includes(slug);

export default wishlistSlice.reducer;
