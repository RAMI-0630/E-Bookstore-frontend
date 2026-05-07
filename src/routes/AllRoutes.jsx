import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router";
import { RouterProvider } from "react-router/dom";
import {
  HomePage,
  Login,
  ProductDetail,
  ProductList,
  Register,
  CartPage,
  OrderPage,
  DashboardPage,
  PageNotFound,
} from "../pages";
import { Layout } from "../components";
import { ProtectedRoutes } from "./ProtectedRoutes";

export const AllRoutes = () => {
  const routes = createRoutesFromElements(
    <>
      {
        <Route path="/" Component={Layout}>
          <Route index Component={HomePage} />
          <Route path="products" Component={ProductList} />
          <Route path="products/:id" Component={ProductDetail} />
          <Route path="login" Component={Login} />
          <Route path="register" Component={Register} />
          {/* <Route
            path="cart"
            element={
              <ProtectedRoutes>
                <CartPage />
              </ProtectedRoutes>
            }
          /> */}
          <Route path="cart" Component={ProtectedRoutes}>
            <Route index Component={CartPage} />
          </Route>
          <Route path="order-summary" Component={ProtectedRoutes}>
            <Route index Component={OrderPage} />
          </Route>
          <Route path="dashboard" Component={ProtectedRoutes}>
            <Route index Component={DashboardPage} />
          </Route>
          <Route path="*" Component={PageNotFound} />
        </Route>
      }
    </>,
  );
  const router = createBrowserRouter(routes);
  return <RouterProvider router={router} />;
};
