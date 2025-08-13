import { createSlice } from '@reduxjs/toolkit';
const initialState = {
 items: [],
 username:null,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setuser: (state, action) => {
        state.username = action.payload
    },
    cartto: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...newItem, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
  },
});

export const { cartto,removeFromCart,setuser } = cartSlice.actions;
export default cartSlice.reducer;
