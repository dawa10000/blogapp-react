import { Link } from "react-router-dom";

const BlogWithImage = ({
  data,
  small = true,
}: {
  data: BlogCardType;
  small?: boolean;
}) => {
  return (
    <div
      className={`relative w-full rounded-xl ${
        small ? "min-h-72 p-4" : "min-h-[540px] p-10"
      } flex items-end bg-no-repeat bg-center bg-cover hover:transition-transform duration-300 hover:scale-105`}
      style={{ backgroundImage: `url(${data.blogImage})` }}
    >
      <div className="w-full h-full bg-gray-700 absolute top-0 right-0 rounded-xl z-10 opacity-60" />
      <div className="flex flex-col gap-4 items-start z-20">
        {/*category */}
        <p
          className={`bg-dot text-white px-2 py-1 rounded-full w-28 text-center`}
        >
          {data.category}
        </p>

        {/* title */}
        <Link
          to={`/blog/${data.title.split(" ").join("-")}`}
          className={`${
            small ? "text-2xl font-bold" : "text-4xl font-extrabold"
          }  text-white`}
        >
          {data.title}
        </Link>

        {/* author and date */}
        <p className="flex items-baseline gap-5 font-medium text-gray-300">
          <span className="hover:text-dot">{data.author.name}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
          <span className="hover:text-dot">{data.author.created_at}</span>
        </p>
      </div>
    </div>
  );
};

export default BlogWithImage;
