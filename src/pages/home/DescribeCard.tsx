import { FaFacebook } from "react-icons/fa";

import { BsInstagram, BsTiktok, BsTwitter, BsYoutube } from "react-icons/bs";
import { PiPinterestLogo } from "react-icons/pi";
import { Link } from "react-router-dom";
type DescribeCardProps = {
  title: string;
  description: string;
};
const DescribeCard = ({ title, description }: DescribeCardProps) => {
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
    
    <section className="flex flex-col gap-5 border rounded-xl border-gray-300 h-fit p-6">
      <h1 className="font-bold text-4xl text-center flex items-baseline justify-center space-x-2">
        <p>{title}</p>
        <div className="w-3 h-3 rounded-full bg-dot" />
      </h1>
      <p className="text-gray-400 text-center">{description}</p>
      <div className="flex gap-8 pt-3 items-center justify-center">
        {/* social links */}
        <div className="flex items-center gap-4">
          {socialLinks.map((item: { icon: React.ReactNode; link: string }) => (
            <Link to={item.link} className="text-lg">
              {item.icon}
            </Link>
          ))}
        </div>
        </div>
    </section>
  );
};

export default DescribeCard;
