import { OrderSuccess } from "./components/OrderSuccess";
import { OrderFail } from "./components/OrderFail";
import { useLocation, Navigate } from "react-router-dom";
import { useTitle } from "../../hooks/useTitle";
export const OrderPage = () => {
  const { state } = useLocation();
  useTitle("Order Summary");
  console.log(state);

  if (!state) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <main>
      {state.status ? (
        <OrderSuccess data={state.data} />
      ) : (
        <OrderFail data={state.data} />
      )}
    </main>
  );
};
