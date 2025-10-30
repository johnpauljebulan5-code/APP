    import { createSlice } from "@reduxjs/toolkit";

export const avSlice = createSlice({
  name: "av",
  initialState: [
        {
        img: "https://www.experienceaudiovideo.com/wp-content/uploads/2023/08/shutterstock_2077105333-scaled.jpg",
        name: "Projectors",
        cost: 200,
        quantity: 0,
    },
    {
        img: "https://purepng.com/public/uploads/thumbnail/purepng.com-speakermusic-electronics-box-object-audio-sound-speaker-concert-woofer-stereo-amp-loud-volume-loudspeaker-941524661388ncz7t.png",
        name: "Speaker",
        cost: 50,
        quantity: 0,
    },
    {
        img: "https://www.masteringbox.com/wp-content/uploads/2017/08/pexels-photo-164829-1.jpeg",
        name: "Microphones",
        cost: 60,
        quantity: 0,
    },
    {
        img: "https://t4.ftcdn.net/jpg/16/64/40/65/360_F_1664406573_8F8ZTT6OqM7pmyRQ0S6ZOrx7GBVf2chp.jpg",
        name: "Whiteboards",
        cost: 70,
        quantity: 0,
    },

    {
        img: "https://inspirationfeed.com/wp-content/uploads/2017/03/Signage.jpg",
        name: "Signage",
        cost: 100,
        quantity: 0,
    },

  ],


  reducers: {
    incrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item) {
            item.quantity++;
        }
    },
    decrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item && item.quantity > 0) {
            item.quantity--;
        }
    },
  },
});

export const { incrementAvQuantity, decrementAvQuantity } = avSlice.actions;

export default avSlice.reducer;