import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPageLayout from "./layout/LandingPageLayout";
import Home from "./pages/home/Home";
import Lifestyle from "./pages/lifestyle/Lifestyle";
import ViewBlog from "./pages/blog/ViewBlog";
import Category from "./pages/Category";

const App = () => {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <LandingPageLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/lifestyle",
          element: <Lifestyle />,
        },
        {
          path: "/blog/:slug",
          element: <ViewBlog />,
        },
        { path: "/blog/category/:categoryName", element: <Category /> },
      ],
    },
  ]);
  return <RouterProvider router={routes}></RouterProvider>;
};

export default App;
