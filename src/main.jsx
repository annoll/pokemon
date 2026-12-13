import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./styles/tokens.css";
import "./styles/base.css";
import "./index.css";
import App from "./App.jsx";
import HomePage from "./pages/HomePage.jsx";
import PokemonPage from "./pages/PokemonPage.jsx";
import ExplorePage from "./pages/ExplorePage.jsx";
import TrainerPage from "./pages/TrainerPage.jsx";
import NotFound from "./pages/NotFound.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "pokemon/:id", element: <PokemonPage /> },
      { path: "explore", element: <ExplorePage /> },
      { path: "trainer", element: <TrainerPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
