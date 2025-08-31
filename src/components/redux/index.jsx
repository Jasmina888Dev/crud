import { configureStore } from "@reduxjs/toolkit";
import TodoSlice from "./userSlice";

export const store = configureStore({
  reducer: {
    todoRed: TodoSlice,
  },
});
