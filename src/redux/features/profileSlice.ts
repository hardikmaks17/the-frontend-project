import { createSlice } from "@reduxjs/toolkit";

// Types
import type { PayloadAction } from "@reduxjs/toolkit";
import type { IAuthLoginResponse } from "types/api/auth";

const initialState: IAuthLoginResponse = {
  accessToken: "",
  refreshToken: "",
  id: 0,
  username: "",
  email: "",
  firstName: "Dummy",
  lastName: "",
  gender: "",
  image: "",
};

export const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    userDetails: (_state, action: PayloadAction<IAuthLoginResponse>) => {
      return action.payload;
    },
  },
});

export const { userDetails } = profileSlice.actions;

export default profileSlice.reducer;
