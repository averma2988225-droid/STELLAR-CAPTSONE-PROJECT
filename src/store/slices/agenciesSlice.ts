import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api, endpoints, NormalizedApiError } from "@/api/client";
import type { Agency } from "@/types";

interface AgenciesState {
  items: Agency[];
  loading: boolean;
  error: string | null;
  loaded: boolean;
}

const initialState: AgenciesState = { items: [], loading: false, error: null, loaded: false };

export const fetchAgencies = createAsyncThunk<Agency[], void, { rejectValue: string }>(
  "agencies/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get(endpoints.agencies(30, 0));
      return data.results as Agency[];
    } catch (e) {
      return rejectWithValue((e as NormalizedApiError).message);
    }
  }
);

const slice = createSlice({
  name: "agencies",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchAgencies.pending, (s) => {
      s.loading = true;
      s.error = null;
    });
    b.addCase(fetchAgencies.fulfilled, (s, a) => {
      s.loading = false;
      s.loaded = true;
      s.items = a.payload;
    });
    b.addCase(fetchAgencies.rejected, (s, a) => {
      s.loading = false;
      s.error = a.payload || "Failed to load agencies.";
    });
  },
});

export default slice.reducer;