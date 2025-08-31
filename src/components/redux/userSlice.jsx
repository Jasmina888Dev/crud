import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || [],
};

export const TodoSlice = createSlice({
  name: "CREATE_USER",
  initialState,
  reducers: {
    addTask(state, action) {
      let result = [...state.user, action.payload];
      localStorage.setItem("user", JSON.stringify(result));
      state.user = result;
    },
    delUser(state, action) {
      const filter = state.user.filter((el) => el.id !== action.payload);
      localStorage.setItem("user", JSON.stringify(filter));
      state.user = filter;
    },
    addRename: (state, action) => {
      state.user = state.user.map((el) =>
        el.id === action.payload.id ? { ...el, ...action.payload } : el
      );
      localStorage.setItem("user", JSON.stringify(state.user));
    },
  },
});

export const { addTask, delUser, addRename } = TodoSlice.actions;
export default TodoSlice.reducer;
