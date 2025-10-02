import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import { Headline } from "./components/Headline";
import { HomePage } from "./pages/HomePage";
import { Article } from "./pages/Article";
import { SearchPage } from "./pages/SearchPage";
import { MainLayout } from "./Layout/MainLayout";
import { Error } from "./pages/Error";

const HomeLayout = () => (
  <>
    <Headline />
    <HomePage />
  </>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomeLayout />,
      },
      {
        path: "article/:author/:slug",
        element: <Article />,
      },
      {
        path: "searchPage",
        element: <SearchPage />,
      },
    ],
  },
  {
    path: "*",
    element: <Error />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
