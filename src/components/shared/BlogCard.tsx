import { Link } from "react-router-dom";

const BlogCard = (data: BlogCardType) => {
  return (
    <div className="flex flex-col gap-6 rounded-xl ">
      {/* Image */}
      <div className="w-full h-56 relative">
        <img
          src={data.blogImage}
          alt="Blog Image"
          className="w-full h-full rounded-lg object-cover"
        />
        <span className="absolute top-2 left-2 w-fit px-3 py-0.5 rounded-full text-white bg-dot ">
          {data.category}
        </span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-2">
        <img
          src={data.author.image}
          alt="author-image"
          className="rounded-full object-cover w-8 h-8"
        />
        <p className="space-x-2 flex items-baseline text-black/40 font-medium">
          <span>{data.author.name}</span>
          <div className="w-1 h-1 rounded-full bg-dot" />
          <span>{data.author.created_at}</span>
        </p>
      </div>

      {/* Title + Content */}
      <div className="flex flex-col gap-2">
        <Link
          to={`/blog/${data.title.split(" ").join("-")}`}
          className="text-xl font-bold hover:text-dot"
        >
          {data.title}
        </Link>
        <p className="text-black/40">{data.content}</p>
      </div>
    </div>
  );
};

export default BlogCard;
