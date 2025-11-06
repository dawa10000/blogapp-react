import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPageLayout from "./layout/LandingPageLayout";
import Home from "./pages/home/Home";
import Lifestyle from "./pages/lifestyle/Lifestyle";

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
      ],
    },
  ]);
  return <RouterProvider router={routes}></RouterProvider>;
};

export default App;
