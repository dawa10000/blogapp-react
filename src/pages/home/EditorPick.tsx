import BlogCard from "@/components/shared/BlogCard";
import { Blogs } from "./Home";
import { SmallBlog } from "@/components/shared/SmallBlogCard";
const BlogData: BlogCardType = {
  author: {
    created_at: "August 19, 2022",
    name: "Katen Doe",
    image:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
  },
  blogImage:
    "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/aleksander-vlad-Jym19Ty9Dc4-unsplash-750x540.jpg",
  title: "3 Easy Ways To Make Your iPhone Faster",
  content: `The European languages are members of the same family. Their separate
          existence is a myth. For science, music, sport, etc.`,
  category: "Nature",
};
const EditorPick = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold">Editor's Pick</h1>
        <div className="w-16 h-1 bg-dot rounded-full" />
      </div>
      <div className="border rounded-xl border-gray-300 h-fit p-6 grid grid-cols-2 gap-5">
        <BlogCard
          author={BlogData.author}
          blogImage={BlogData.blogImage}
          content={BlogData.content}
          title={BlogData.title}
          category={BlogData.category}
        />
        <div className="flex flex-col gap-8">
          {Blogs.slice(0, 4).map((blog, index) => (
            <>
              <SmallBlog
                key={index}
                rect={true}
                authorImage={blog.authorImage}
                date={blog.date}
                link="#"
                title={blog.title}
              />
              <hr />
            </>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EditorPick;
