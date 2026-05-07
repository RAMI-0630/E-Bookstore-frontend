import { useReducer } from "react";
import { CartContext, cartInitialState } from "./CartContextStore";
import { cartReducer } from "../reducers";
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, cartInitialState);

  function addToCart(product) {
    const updatedList = state.cartList.concat(product);
    const updatedTotal = state.total + product.price;
    dispatch({
      type: "ADD_TO_CART",
      payload: { product: updatedList, total: updatedTotal },
    });
  }
  function removeFromCart(product) {
    const updatedList = state.cartList.filter((item) => item.id !== product.id);
    const updatedTotal = state.total - product.price;
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: { product: updatedList, total: updatedTotal },
    });
  }

  function clearCart() {
    dispatch({ type: "CLEAR_CART", payload: { product: [], total: 0 } });
  }

  const value = {
    cartList: state.cartList,
    total: state.total,
    addToCart,
    removeFromCart,
    clearCart,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
