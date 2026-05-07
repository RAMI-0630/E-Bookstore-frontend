import { useEffect } from "react";

export const useTitle = (title) => {
  useEffect(() => {
    document.title = `${title} - E-BookStore`;
  }, [title]);
  return null;
};
