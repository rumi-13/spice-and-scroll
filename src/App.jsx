import { createBrowserRouter, createRoutesFromChildren, Route, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./pages/Layout"
import Menu from "./pages/Menu";
import About from "./pages/About";
import Cart from "./pages/Cart";

function App() {
  const router = createBrowserRouter(
    createRoutesFromChildren(
      <Route path="/" element={<Layout />}>
        <Route path="menu" element={<Menu />} />
        <Route path="about" element={<About />} />
        <Route path="cart" element={<Cart/>}/>
      </Route>
    )
  );

  return <RouterProvider router={router} />;
}

export default App;
