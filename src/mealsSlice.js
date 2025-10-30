import { createSlice } from '@reduxjs/toolkit';
export const mealsSlice = createSlice({
  name: 'meals',
  initialState: [
   { name: 'Breakfast', cost: 100, selected: false },
{ name: 'High Tea', cost: 50, selected: false },
{ name: 'Lunch', cost: 200, selected: false },
{ name: 'Dinner', cost: 150, selected: false },
   
  ],
  reducers: {
    toggleMealSelection: (state, action) => {
        state[action.payload].selected = !state[action.payload].selected;
  },
  },
});

export const { toggleMealSelection } = mealsSlice.actions;
export default mealsSlice.reducer;