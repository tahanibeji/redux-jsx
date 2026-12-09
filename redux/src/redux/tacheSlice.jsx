// src/Redux/tacheSlice.jsx
import { createSlice } from "@reduxjs/toolkit";

const tacheSlice = createSlice({
  name: "tasks",
  initialState: [],
  reducers: {
    addTache: (state, action) => {
      state.push({
        id: action.payload.id,
        title: action.payload.title,
        completed: false,
      });
    },
    removeTache: (state, action) =>
      state.filter((task) => task.id !== action.payload),
    toggleTache: (state, action) => {
      const task = state.find((item) => item.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    modifierTache: (state, action) => {
      const task = state.find((item) => item.id === action.payload.id);
      if (task) task.title = action.payload.title;
    },
  },
});

export const {
  addTache,
  removeTache,
  toggleTache,
  modifierTache,
} = tacheSlice.actions;

export default tacheSlice.reducer;