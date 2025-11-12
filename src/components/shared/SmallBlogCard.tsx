import { Link } from "react-router-dom";

export const SmallBlog = ({
  authorImage,
  title,
  date,
  rect = false,
}: {
  authorImage: string;
  title: string;
  date: string;
  link?: string;
  rect?: boolean;
}) => {
  return (
    <div className="flex gap-4 items-start">
      <img
        src={authorImage}
        alt="author-image"
        className={` ${
          rect ? "rounded-lg w-28 h-16" : "rounded-full w-14 h-14"
        } object-cover`}
      />
      <div className="flex flex-col gap-1">
        <Link
          className="text-base font-bold hover:text-dot"
          to={`/blog/${title.split(" ").join("-")}`}
        >
          {title}
        </Link>
        <p className="text-sm text-gray-400 font-medium">{date}</p>
      </div>
    </div>
  );
};
