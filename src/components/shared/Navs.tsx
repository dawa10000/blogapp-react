import { Link, useLocation } from "react-router-dom";

const Navs = ({ navs }: NavbarPropsType) => {
  const { pathname } = useLocation();
  return (
    <div className="flex items-center gap-4">
      {navs.map((nav) => (
        <Link
          to={nav.link}
          className={`${
            pathname === nav.link ? "bg-dot text-white" : ""
          } px-2 py-1 rounded-full w-20 text-center`}
        >
          {nav.label}
        </Link>
      ))}
    </div>
  );
};

export default Navs;
