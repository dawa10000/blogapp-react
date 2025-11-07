import { Herosection, HerosectionRight } from "./Herosection";

const Blogs = [
  {
    category: "recent",
    authorImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    title: "Facts About Business That Will Help You Success",
    date: "August 23, 2022",
    link: "#",
  },
  {
    category: "popular",
    authorImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    title: "Facts About Business That Will Help You Success",
    date: "August 23, 2022",
    link: "#",
  },
  {
    category: "popular",
    authorImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    title: "Facts About Business That Will Help You Success",
    date: "August 23, 2022",
    link: "#",
  },
  {
    category: "popular",
    authorImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    title: "Facts About Business That Will Help You Success",
    date: "August 23, 2022",
    link: "#",
  },
  {
    category: "popular",
    authorImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    title: "Facts About Business That Will Help You Success",
    date: "August 23, 2022",
    link: "#",
  },
  {
    category: "recent",
    authorImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    title: "Facts About Business That Will Help You Success",
    date: "August 23, 2022",
    link: "#",
  },
  {
    category: "recent",
    authorImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    title: "Facts About Business That Will Help You Success",
    date: "August 23, 2022",
    link: "#",
  },
  {
    category: "recent",
    authorImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    title: "Facts About Business That Will Help You Success",
    date: "August 23, 2022",
    link: "#",
  },
  {
    category: "recent",
    authorImage:
      "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/nick-arnot-321267-unsplash-360x360.jpg",
    title: "Facts About Business That Will Help You Success",
    date: "August 23, 2022",
    link: "#",
  },
];
const Home = () => {
  return (
    // overall page
    <main className="grid grid-cols-3 gap-5">
      {/* left side contentt */}
      <section className="col-span-2">
        <Herosection
          author="John Doe"
          title="Facts About Business That Will Help You Success"
          category="Fashion"
          updloadedDate="August 23, 2022"
        />
      </section>

      {/* right side content */}
      <section className="col-auto">
        <HerosectionRight blogs={Blogs} />
      </section>
    </main>
  );
};

export default Home;
