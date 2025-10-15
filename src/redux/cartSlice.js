// import { createSlice } from "@reduxjs/toolkit";

// const cartSlice = createSlice({
//   name: "cart",
//   initialState: [],
//   reducers: {
//     AddItem: (state, action) => {
//       state.push(action.payload);
//     },
//     RemoveItem: (state, action) => {
//      return state.filter((item) =>(
//         item.id!== action.payload
//       ));
//     },
//   },
// });

// export const { AddItem,RemoveItem } = cartSlice.actions;
// export default cartSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

// جلب البيانات المحفوظة من localStorage عند تحميل التطبيق
const savedCart = JSON.parse(localStorage.getItem("cart")) || [];

const cartSlice = createSlice({
  name: "cart",
  initialState: savedCart,
  reducers: {
    AddItem: (state, action) => {
      state.push(action.payload);
      localStorage.setItem("cart", JSON.stringify(state)); // حفظ بعد الإضافة
    },
    RemoveItem: (state, action) => {
      const newState = state.filter((item) => item.id !== action.payload);
      localStorage.setItem("cart", JSON.stringify(newState)); // تحديث الحفظ بعد الإزالة
      return newState;
    },
  },
});

export const { AddItem, RemoveItem } = cartSlice.actions;
export default cartSlice.reducer;
