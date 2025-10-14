// src/store/loaderSlice.ts
import { createSlice } from '@reduxjs/toolkit';

const loaderSlice = createSlice({
  name: 'loader',
  initialState: { loading: false, requestCount: 0 },
  reducers: {
    startLoading: (state) => {
      state.requestCount++;
      state.loading = true;
    },
    stopLoading: (state) => {
      state.requestCount = Math.max(state.requestCount - 1, 0);
      state.loading = state.requestCount > 0;
    },
  },
});

export const { startLoading, stopLoading } = loaderSlice.actions;
export default loaderSlice.reducer;
