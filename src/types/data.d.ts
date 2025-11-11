type NavbarPropsType = {
  title?: string;
  navs: {
    label: string;
    link: string;
  }[];
};

type BlogCardType = {
  category: string;
  blogImage: string;
  author: {
    image: string;
    name: string;
    created_at: string;
  };
  title: string;
  content: string;
};
