import { useContext } from "react";
import { FilterContext } from "./FilterContextStore";

export const useFilter = () => {
  const context = useContext(FilterContext);
  return context;
};
