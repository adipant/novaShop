import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCart: (state, action) => {
      const product = action.payload;
      // Check if the product is already in the cart
      const existingItem = state.cartItems.find((item) => item.id === product.id);
      if (existingItem) {
        // If found, increment the quantity
        existingItem.quantity += 1;
      } else {
        // If not found, add the product with quantity = 1
        state.cartItems.push({ ...product, quantity: 1 });
      }
    },
    removeCart: (state, action) => {
      const product = action.payload;

      const existingItem = state.cartItems.find((item) => item.id === product.id);

      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
        } else {
          state.cartItems = state.cartItems.filter((item) => item.id !== product.id);
        }
      }
    },
    removeAllCart: (state, action) => {
      const product = action.payload;
      state.cartItems = state.cartItems.filter((item) => item.id !== product.id);
    },
    clearCart: (state) => {
      state.cartItems = [];
    },
  },
});

export const { addCart, removeCart, removeAllCart, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
