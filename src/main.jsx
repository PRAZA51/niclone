import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import "./index.css";
import Body from "./components/Body/Body";
import ComponentIndex from "./components/ComponentIndex/ComponentIndex";
import CollectionPage from "./components/CollectionPage/CollectionPage";
import Help from "./components/Help/Help";
import Login from "./components/Login/Login";
import SignUp from "./components/Sign Up/SignUp";
import { categoryPages } from "./data/navigation";
import Layout from "./Layout";

const componentModules = import.meta.glob("./components/**/*.jsx", {
  eager: true,
});

const excludedComponentRoutes = new Set([
  "./components/Body/Body.jsx",
  "./components/CollectionPage/CollectionPage.jsx",
  "./components/ComponentIndex/ComponentIndex.jsx",
  "./components/Footer/Footer.jsx",
  "./components/Header/Header.jsx",
]);

const formatSegment = (segment) =>
  segment
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/&/g, " & ")
    .replace(/sg$|sk$|sb$|fk$|clo$|c$/i, "")
    .replace(/\s+/g, " ")
    .trim();

const componentRoutes = Object.entries(componentModules)
  .filter(([filePath, module]) => {
    return !excludedComponentRoutes.has(filePath) && module.default;
  })
  .map(([filePath, module]) => {
    const parts = filePath
      .replace("./components/", "")
      .replace(".jsx", "")
      .split("/");

    const path = parts
      .map((part) =>
        part
          .replace(/&/g, "and")
          .replace(/\s+/g, "-")
          .replace(/([a-z])([A-Z])/g, "$1-$2")
          .toLowerCase(),
      )
      .join("/");

    return {
      Component: module.default,
      path,
      source: filePath.replace("./", "src/"),
      title: parts.map(formatSegment).join(" / "),
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title));

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Body />} />
      <Route
        path="all-pages"
        element={<ComponentIndex routes={componentRoutes} />}
      />
      <Route path="help" element={<Help />} />
      <Route path="signup" element={<SignUp />} />
      <Route path="login" element={<Login />} />
      {componentRoutes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={<route.Component />}
        />
      ))}
      {categoryPages.map((page) => (
        <Route
          key={page.path}
          path={page.path}
          element={<CollectionPage page={page} />}
        />
      ))}
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
