import { FaFacebook } from "react-icons/fa";
import Navs from "@/components/shared/Navs";
import { BsInstagram, BsTiktok, BsTwitter, BsYoutube } from "react-icons/bs";
import { PiPinterestLogo } from "react-icons/pi";
import { Link } from "react-router-dom";

const Navbar = () => {
  const socialLinks = [
    {
      icon: <FaFacebook />,
      link: "#",
    },
    {
      icon: <BsTwitter />,
      link: "#",
    },
    {
      icon: <BsInstagram />,
      link: "#",
    },
    {
      icon: <PiPinterestLogo />,
      link: "#",
    },
    {
      icon: <BsTiktok />,
      link: "#",
    },
    {
      icon: <BsYoutube />,
      link: "#",
    },
  ];

  return (
    <div className="flex justify-between items-baseline mb-10">
      {/* heading title */}
      <Link
        to={"/"}
        className="text-header-text lg:text-5xl md:text-4xl sm:text-3xl text-xl font-extrabold space-x-2 cursor-pointer flex items-baseline"
      >
        <p>Katen</p>
        <div className="w-3 h-3 rounded-full bg-dot" />
      </Link>

      {/* navs */}
      <Navs
        navs={[
          {
            label: "Home",
            link: "/",
          },
          {
            label: "Lifestyle",
            link: "/lifestyle",
          },
          {
            label: "Culture",
            link: "/culture",
          },
          {
            label: "Features",
            link: "/features",
          },
          { label: "Shop", link: "/shop" },
        ]}
      />

      {/* Social media + search */}
      <div className="flex gap-8 items-center">
        {/* social links */}
        <div className="flex items-center gap-4">
          {socialLinks.map((item: { icon: React.ReactNode; link: string }) => (
            <Link to={item.link} className="text-lg">
              {item.icon}
            </Link>
          ))}
        </div>

        {/* search */}
        <div>Search</div>
      </div>
    </div>
  );
};

export default Navbar;
