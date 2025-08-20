import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Types
import type { PayloadAction } from "@reduxjs/toolkit";
import type { IUsersResponse } from "types/api/users";

// Api
import { fetchAllUsers } from "@api/users";

// Utils
import messages from "@utils/messages";

interface IInitialState extends IUsersResponse {
  loading: boolean;
  error: string | null;
}

const initialState: IInitialState = {
  users: [],
  limit: 0,
  skip: 0,
  total: 0,
  loading: false,
  error: null,
};

export const fetchUsers = createAsyncThunk<IUsersResponse>(
  "users/fetchUsers",
  async () => {
    const response = await fetchAllUsers();
    return response.data;
  },
);

export const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchUsers.fulfilled,
        (state, action: PayloadAction<IUsersResponse>) => {
          return {
            ...state,
            ...action.payload,
            loading: false,
            error: null,
          };
        },
      )
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false;
        state.error = messages.api.failure.default;
      });
  },
});

export default usersSlice.reducer;
