import { createSlice } from "@reduxjs/toolkit";

const now = new Date();

const initialState = {
  hcpName: "",
  interactionType: "Meeting",

  date: now.toISOString().split("T")[0],

  time: now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }),

  attendees: "",
  topicsDiscussed: "",
  materialsShared: "",
  samplesDistributed: "",
  sentiment: "",
  outcomes: "",
  followUpAction: "",
  notes: "",
};

const interactionSlice = createSlice({
  name: "interaction",
  initialState,
  reducers: {
    setInteractionData: (state, action) => {
      Object.keys(action.payload).forEach((key) => {
        const value = action.payload[key];

        if (value !== "" && value !== null && value !== undefined) {
          state[key] = value;
        }
      });
    },
  },
});

export const { setInteractionData } = interactionSlice.actions;
export default interactionSlice.reducer;