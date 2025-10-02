// src/App.tsx
import { Provider } from "react-redux";
import { store } from "@/store";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "@/routes";
import CustomToaster from "./shared/Toaster";

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
         <CustomToaster /> 
        <AppRoutes />
      </BrowserRouter>
    </Provider>
  );
}
