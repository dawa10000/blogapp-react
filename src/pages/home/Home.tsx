import EditorPick from "./EditorPick";
import { Herosection, HerosectionRight } from "./Herosection";
import Inspiration from "./Inspiration";
import Trending from "./Trending";
import DescribeCard from "./DescribeCard";
import PopularPosts from "./PopularPosts";
import ExploreTopics from "./ExploreTopics";
import Newsletter from "./Newsletter";
import LatestPosts from "./LatestPosts";

export const Blogs = [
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
      <section className="col-span-2 flex flex-col gap-10">
        <Herosection
          author="John Doe"
          title="Facts About Business That Will Help You Success"
          category="Fashion"
          updloadedDate="August 23, 2022"
        />

        <EditorPick />

        {/* AD Section */}
        <Trending />
        <Inspiration />
        <LatestPosts/>
      </section>

      {/* right side content */}
      <section className="flex flex-col gap-15">
        <HerosectionRight blogs={Blogs} />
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
        {/* Explore Topics */}
        <ExploreTopics />

        {/* Newsletter */}
        <Newsletter />
      </section>
    </main>
  );
};

export default Home;
