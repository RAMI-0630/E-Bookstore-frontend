import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { AllRoutes } from "./routes/AllRoutes";
import { CartProvider, FilterProvider } from "./context";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      <FilterProvider>
        <AllRoutes />
        <ToastContainer
          closeButton={false}
          autoClose={2000}
          position={"bottom-right"}
        />
      </FilterProvider>
    </CartProvider>
  </StrictMode>,
);
