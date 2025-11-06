import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const LandingPageLayout = () => {
  return (
    <div className="flex flex-col px-4 sm:px-6 lg:px-24 xl:px-44 py-4 lg:py-10">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default LandingPageLayout;
