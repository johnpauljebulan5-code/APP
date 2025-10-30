// venueSlice.js
import { createSlice } from "@reduxjs/toolkit";

export const venueSlice = createSlice({
  name: "venue",
  initialState: [
    {
      img: "https://www.wework.com/ideas/wp-content/uploads/sites/4/2021/08/20201008-199WaterSt-2_v1-scaled.jpg",
      name: "Conference Room (Capacity:15)",
      cost: 3500,
      quantity: 0,
    },
    {
      img: "https://www.coexcenter.com/wp-content/uploads/2018/11/venue-auditorium-2.jpg",
      name: "Auditorium Hall (Capacity:200)",
      cost: 6500,
      quantity: 0,
    },
    {
      img: "https://img.peerspace.com/image/upload/f_auto,q_auto,dpr_auto,w_3840/uwz3cioldwsrmep1x5he",
      name: "Presentation Room (Capacity:50)",
      cost: 900,
      quantity: 0,
    },
    {
      img: "https://i.pinimg.com/originals/8d/c0/6e/8dc06e02a176fbb2366d50d7f14ddce2.jpg",
      name: "Large Meeting Room (Capacity:10)",
      cost: 1000,
      quantity: 0,
    },
    {
      img: "https://assets.iwgplc.com/image/upload/c_fill,f_auto,h_667,q_auto,w_1000/v1/CentreImagery/817/817_3",
      name: "Small Meeting Room (Capacity:5)",
      cost: 1100,
      quantity: 0,
    },
  
  ],
  reducers: {
   
    incrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index]) {
        if (state[index].name === " Auditorium Hall (Capacity:200)" && state[index].quantity >= 3) {
          return;        }
        state[index].quantity++;
      }
    },
    decrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index] && state[index].quantity > 0) {
        state[index].quantity--;
      }
    },
  },
});

export const { incrementQuantity, decrementQuantity } = venueSlice.actions;
export default venueSlice.reducer;