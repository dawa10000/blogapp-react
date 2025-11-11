type PopularPostsProps = {
    header: string;
    image: string;
    title: string;
    date: string;
};
const PopularPosts = ({header, image, title, date}: PopularPostsProps) => {
  return (
    <div className="flex flex-col gap-5 border rounded-xl border-gray-300 h-fit p-6">
      <h1 className="font-bold text-2xl text-center">{header}</h1>
      <div className="w-16 h-1 bg-dot rounded-full" />
      <div className="flex col-auto gap-5 mt-4">
        <img
          className="w-20 h-20 rounded-full"
          src={image}
          alt=""
        />
        <div className="flex flex-col gap-2">
          <h1 className="font-bold">{title}</h1>
          <p className="text-gray-400">{date}</p>
        </div>
      </div>
      <div className="flex col-auto gap-5 mt-4">
        <img
          className="w-20 h-20 rounded-full"
          src={image}
          alt=""
        />
        <div className="flex flex-col gap-2">
          <h1 className="font-bold">{title}</h1>
          <p className="text-gray-400">{date}</p>
        </div>
      </div>
      <div className="flex col-auto gap-5 mt-4">
        <img
          className="w-20 h-20 rounded-full"
          src={image}
          alt=""
        />
        <div className="flex flex-col gap-2">
          <h1 className="font-bold">{title}</h1>
          <p className="text-gray-400">{date}</p>
        </div>
      </div>
    </div>
  );
}

export default PopularPosts
