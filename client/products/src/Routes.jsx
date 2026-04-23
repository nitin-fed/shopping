import { createBrowserRouter } from "react-router";
import { ProductList } from "./Componnets/ProductList";
import { AddProduct } from "./Componnets/AddProduct";
import { Login } from "./Componnets/Login";
import { Signup } from "./Componnets/Signup";
import { Layout } from "./Layout"; 

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: ProductList },
      { path: "products", Component: ProductList },
      { path: "add-product", Component: AddProduct },
      { path: "login", Component: Login },
      { path: "signup", Component: Signup },
    ],
  },
]);