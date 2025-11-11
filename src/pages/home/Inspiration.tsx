import BlogWithImage from "@/components/shared/BlogWithImage";
import { BlogData } from "./Trending";

const Inspiration = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold">Inspiration</h1>
        <div className="w-16 h-1 bg-dot rounded-full" />
      </div>
      <div className="border rounded-xl border-gray-300 h-fit p-6 grid grid-cols-2 gap-5">
        {BlogData.map((item, index) => {
          const formattedData: { data: BlogCardType } = {
            data: {
              author: item.author,
              title: item.title,
              category: item.category,
              content: item.content,
              blogImage: item.blogImage,
            },
          };
          return <BlogWithImage key={index} data={formattedData.data} />;
        })}
      </div>
    </div>
  );
};

export default Inspiration;
