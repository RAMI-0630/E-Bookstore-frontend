import { useContext } from "react";
import { CartContext } from "./CartContextStore";

export const useCart = () => {
  const context = useContext(CartContext);
  return context;
};
