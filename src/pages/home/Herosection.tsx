import BlogWithImage from "@/components/shared/BlogWithImage";
import { SmallBlog } from "@/components/shared/SmallBlogCard";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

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
  const authorValue = {
    name: author,
    created_at: updloadedDate,
    image: "",
  };
  const formattedData: { data: BlogCardType } = {
    data: {
      author: authorValue,
      title: title,
      category,
      content: "",
      blogImage:
        "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/grant-ritchie-1154815-unsplash-750x540.jpg",
    },
  };
  return (
    <section className="flex flex-col gap-10">
      {/* top image section */}
      <BlogWithImage data={formattedData.data} small={false} />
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

export { Herosection, HerosectionRight };
