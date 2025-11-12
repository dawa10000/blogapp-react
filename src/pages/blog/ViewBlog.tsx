import { BiComment } from "react-icons/bi";
import DescribeCard from "../home/DescribeCard";
import PopularPosts from "../home/PopularPosts";
import { Link, useParams } from "react-router-dom";
import { BlogData } from "../home/Trending";

const ViewBlog = () => {
  const param = useParams();
  console.log("Param data", param);

  if (!param.slug) {
    return <p>Slug Not Found</p>;
  }

  const data = BlogData.find(
    (item) => item.title.split(" ").join("-") === param.slug
  );

  if (!data) {
    return <p>Blog Data not found</p>;
  }

  return (
    <>
      <main className="grid grid-cols-3 gap-5">
        {/* left side contentt */}
        <section className="col-span-2 flex flex-col gap-10">
          <BlogSection
            author={data.author}
            blogImage={data.blogImage}
            title={data.title}
            category={data.category}
            content={data.content}
          />
        </section>

        {/* right side content */}
        <section className="flex flex-col gap-15">
          {/* Descrie card */}
          <DescribeCard
            title="Katen"
            description="Hello, We’re content writer who is fascinated by content fashion, celebrity and lifestyle. We helps clients bring the right content to the right people."
          />
          {/* Popular Posts */}
          <PopularPosts
            header="Popular Posts"
            image="https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/thought-catalog-640705-unsplash-96x96.jpg"
            title="What Can You Do About Fashion Right Now"
            date="17 August 2022"
          />
        </section>
      </main>
    </>
  );
};

export default ViewBlog;

export const BlogSection = ({
  author,
  blogImage,
  category,
  content,
  title,
}: BlogCardType) => {
  return (
    <section className="flex flex-col gap-5 my-4">
      <div className="flex items-center gap-2 text-black/40 font-semibold">
        <Link to={"/"} className="hover:text-dot">
          Katen
        </Link>{" "}
        /{" "}
        <Link to={`/blog/category/${category}`} className="hover:text-dot">
          {category}
        </Link>{" "}
        / <p className="capitalize">{title}</p>
      </div>

      {/* blog content */}
      <div className="flex flex-col gap-6 my-4">
        <h1 className="text-4xl font-bold">{title}</h1>

        {/* author info */}
        <div className="flex items-center gap-2">
          <img
            src={author.image}
            alt="author-image"
            className="rounded-full object-cover w-8 h-8"
          />
          <div className="w-1 h-1 rounded-full bg-dot" />
          <p className="space-x-2 flex items-center text-black/40 font-medium">
            <span>{author.name}</span>
            <div className="w-1 h-1 rounded-full bg-dot" />
            <span>{author.created_at}</span>
          </p>
          <div className="w-1 h-1 rounded-full bg-dot" />
          {/* comment section */}
          <p className="text-black/40 font-medium flex items-center gap-1">
            <span>
              <BiComment className="h-6 w-4" />
            </span>{" "}
            <span>(0)</span>
          </p>
        </div>

        {/* blog content */}
        <div className="flex flex-col gap-5">
          <p className="text-base font-medium">{content}</p>
          <img
            src={blogImage}
            alt="Blog Image"
            className="block w-full h-full rounded-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
};
