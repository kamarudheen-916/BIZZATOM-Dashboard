// src/App.tsx
import { Provider } from "react-redux";
import { store } from "@/store";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "@/routes";
import CustomToaster from "./shared/Toaster";
import GlobalLoader from "./shared/GlobalLoader";
import { PermissionProvider } from "@/contexts/PermissionContext";

export default function App() {
  return (
    <PermissionProvider>
      <Provider store={store}>
        <BrowserRouter>
          <GlobalLoader />
          <CustomToaster />
          <AppRoutes />
        </BrowserRouter>
      </Provider>
    </PermissionProvider>
  );
}
