  // src/store/index.ts
  import { configureStore } from "@reduxjs/toolkit";
  import authReducer from "./authSlice";
  import loaderReducer from "./loaderSlice";  

  export const store = configureStore({
    reducer: { 
      auth: authReducer,
      loader: loaderReducer,
    },
  });

  export type RootState = ReturnType<typeof store.getState>;
  export type AppDispatch = typeof store.dispatch;
