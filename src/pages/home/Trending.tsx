import BlogCard from "@/components/shared/BlogCard";
import { Blogs } from "./Home";
import { SmallBlog } from "@/components/shared/SmallBlogCard";
export const BlogData: BlogCardType[] = [
  {
    author: {
      created_at: "August 19, 2022",
      name: "Katen Doe",
      image:
        "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    },
    blogImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/evstratov_-U7stODj21DU-unsplash-330x250.jpg",
    title: "3 Easy Ways To Make Your iPhone Faster",
    content: `The European languages are members of the same family. Their separate
          existence is a myth. For science, music, sport, etc.`,
    category: "Inspriation",
  },
  {
    author: {
      created_at: "December 19, 2020",
      name: "John Doe",
      image:
        "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    },
    blogImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/aleksander-vlad-Jym19Ty9Dc4-unsplash-750x540.jpg",
    title: "Tourism world in nepal",
    content: `The European languages are members of the same family. Their separate
          existence is a myth. For science, music, sport, etc.`,
    category: "Nature",
  },
  {
    author: {
      created_at: "December 19, 2020",
      name: "Chris evans",
      image:
        "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    },
    blogImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/aleksander-vlad-Jym19Ty9Dc4-unsplash-750x540.jpg",
    title: "Top 10 fashion in the world",
    content: `The European languages are members of the same family. Their separate
          existence is a myth. For science, music, sport, etc.`,
    category: "Fashion",
  },
];
const Trending = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold">Trending</h1>
        <div className="w-16 h-1 bg-dot rounded-full" />
      </div>
      <div className="border rounded-xl border-gray-300 h-fit p-6 flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-5">
          {BlogData.map((blog, index) => (
            <div>
              <BlogCard
                key={index}
                author={blog.author}
                blogImage={blog.blogImage}
                content={blog.content}
                title={blog.title}
                category={blog.category}
              />
              <hr className="my-4" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2">
          {Blogs.slice(0, 4).map((blog, index) => (
            <div>
              <SmallBlog
                key={index}
                rect={true}
                authorImage={blog.authorImage}
                date={blog.date}
                link="#"
                title={blog.title}
              />
              <hr className="my-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Trending;
