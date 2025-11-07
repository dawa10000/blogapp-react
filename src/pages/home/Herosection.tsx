import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

type HerosectionImageProps = {
  category: string;
  title: string;
  author: string;
  updloadedDate: string;
};

const Herosection = ({
  category,
  title,
  author,
  updloadedDate,
}: HerosectionImageProps) => {
  return (
    <section className="flex flex-col gap-10">
      {/* top image section */}
      <div className="relative p-10 w-full rounded-xl bg-amber-200 min-h-[540px] flex items-end bg-no-repeat bg-center bg-cover bg-[url(https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/grant-ritchie-1154815-unsplash-750x540.jpg)] ">
        <div className="w-full h-full bg-gray-700 absolute top-0 right-0 rounded-xl z-10 opacity-60" />
        <div className="flex flex-col gap-4 items-start z-20">
          {/*category */}
          <p
            className={`bg-dot text-white px-2 py-1 rounded-full w-28 text-center`}
          >
            {category}
          </p>

          {/* title */}
          <h1 className="text-4xl font-extrabold text-white">{title}</h1>

          {/* author and date */}
          <p className="flex items-baseline gap-5 font-medium text-gray-300">
            <span className="hover:text-dot">{author}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
            <span className="hover:text-dot">{updloadedDate}</span>
          </p>
        </div>
      </div>
    </section>
  );
};

type HeroSectionRightProp = {
  blogs: {
    category: string;
    authorImage: string;
    title: string;
    date: string;
    link: string;
  }[];
};
const HerosectionRight = ({ blogs }: HeroSectionRightProp) => {
  const [params, setParams] = useSearchParams();
  const [currentTab, setCurrentTab] = useState(
    params.get("category") || "popular"
  );
  const tabs = ["popular", "recent"];
  console.log(params);

  //   add the search params in url
  useEffect(() => {
    const tabs = params.get("category");
    if (tabs !== currentTab) {
      const newSearchParams = new URLSearchParams(params);
      newSearchParams.set("category", currentTab);

      setParams(newSearchParams);
    }
  }, [currentTab, params, setParams]);
  return (
    <div className="p-6 rounded-xl border border-gray-300 min-h-[540px] overflow-y-scroll w-full flex flex-col gap-5">
      <div className="flex items-center justify-center gap-4">
        {tabs.map((tab, index) => (
          <button
            onClick={() => setCurrentTab(tab)}
            className={`px-4 py-2 min-w-28 rounded-full border border-gray-300 capitalize ${
              tab === currentTab ? "bg-dot text-white" : ""
            }`}
            key={index}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-start gap-6">
        {blogs
          .filter((item) => item.category === currentTab)
          .map((blog, index) => (
            <SmallBlog
              key={index}
              authorImage={blog.authorImage}
              date={blog.date}
              link={blog.link}
              title={blog.title}
            />
          ))}
      </div>
    </div>
  );
};

export const SmallBlog = ({
  authorImage,
  title,
  date,
  link,
}: {
  authorImage: string;
  title: string;
  date: string;
  link: string;
}) => {
  return (
    <div className="flex gap-4 items-start">
      <img
        src={authorImage}
        alt="author-image"
        className="w-14 h-14 rounded-full object-cover"
      />
      <div className="flex flex-col gap-1">
        <Link className="text-base font-bold hover:text-dot" to={link}>
          {title}
        </Link>
        <p className="text-sm text-gray-400 font-medium">{date}</p>
      </div>
    </div>
  );
};
export { Herosection, HerosectionRight };
