import { Header } from "./Header";
import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";
import { ScrollToTop } from "../Others/ScrollToTop";

export const Layout = () => {
  return (
    <div className="App dark:bg-dark">
      <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};
