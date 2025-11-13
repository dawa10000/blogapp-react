import { MoreHorizontal, Share2 } from "lucide-react";

const blogs = [
 {
  author: {
   name: "Katen Doe",
   image: "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/drop-the-label-movement-608463-unsplash-150x150.jpg",
   created_at: "August 23, 2022",
  },
  blogImage:"https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/evstratov_-U7stODj21DU-unsplash-330x250.jpg",
  title: "60 Things To Immediately Do About Building",
  content:
   "The European languages are members of the same family. Their separate existence is a myth....",
  category: "Trending",
  type: "image",
 },
 {
  author: {
   name: "Katen Doe",
   image: "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/drop-the-label-movement-608463-unsplash-150x150.jpg",
   created_at: "August 23, 2022",
  },
  blogImage:"https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/loren-gu-146832-unsplash-330x250.jpg",
  title: "Master The Art Of Nature With These",
  content:
   "The European languages are members of the same family. Their separate existence is a myth....",
  category: "Lifestyle",
  type: "video",
 },
 {
  author: {
   name: "Katen Doe",
   image: "https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/drop-the-label-movement-608463-unsplash-150x150.jpg",
   created_at: "August 23, 2022",
  },
  blogImage:"https://themeger.shop/wordpress/katen/wp-content/uploads/2022/08/drop-the-label-movement-608463-unsplash-330x250.jpg",
  title: "Facts About Business That Will Help You Success",
  content:
   "The European languages are members of the same family. Their separate existence is a myth....",
  category: "Fashion",
  type: "video",
 },
];

const LatestPosts = () => {
 return (
 <>
  {/* Section Header */}
  <div className="flex flex-col gap-1">
   <h1 className="text-2xl font-semibold">Latest Posts</h1>
 <div className="bg-dot w-20 h-1 rounded-full"></div>
  </div>
  <div className="flex flex-col gap-6 p-4 border border-gray-300 rounded-lg">
  {/* Blog List Container */}
  <div className="flex flex-col divide-y divide-gray-100">
   {blogs.map((blog, index) => (
    <div key={index}>
  <div className="flex py-6">
   <div className="w-2/5 max-w-[200px] pr-4">
  <div 
   className={`relative w-full overflow-hidden rounded-md 
    ${blog.type === 'video' ? 'aspect-[3/4]' : 'aspect-[5/4]'}`
  } 
  >
   <img 
    src={blog.blogImage} 
    alt={blog.title} 
    className={`absolute inset-0 w-full h-full object-cover 
     ${blog.type === 'blank' ? 'opacity-0' : 'opacity-100'}`
   }
   />
   <div className="absolute top-2 left-2 p-1 rounded-full bg-white/80">
    {blog.type === 'video' ? <div className="w-4 h-4 bg-red-500 rounded-full"></div> : <div className="w-4 h-4 bg-gray-600 rounded-full"></div>}
   </div>
  </div>
  </div>
  <div className="flex-1 min-w-0 pt-1">
  
   <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
    <img 
     src={blog.author.image} 
     alt="author" 
     className="w-6 h-6 rounded-full object-cover" 
    />
    <span className="font-semibold text-gray-700">{blog.author.name}</span>
    <span className="h-1 w-1 bg-gray-300 rounded-full"></span>
    <span className="text-red-500 font-medium">{blog.category}</span>
    <span className="h-1 w-1 bg-gray-300 rounded-full"></span>
    <span>{blog.author.created_at}</span>
   </div>
                  
  {/* Title */}
  <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-snug mb-2 hover:text-red-500 cursor-pointer">
   {blog.title}
  </h2>
    
  {/* Content */}
  <p className="text-gray-600 text-base mb-3">
   {blog.content}
  </p>

 {/* Action Icons */}
 <div className="flex items-center justify-between pt-2">
 {/* Share Icon */}
 <button className="text-gray-400 hover:text-red-500 cursor-pointer">
  <Share2 className="w-5 h-5" />
 </button>
 
 {/* Ellipsis/3-dot Icon */}
 <button className="text-gray-400 hover:text-red-500 cursor-pointer">
  <MoreHorizontal className="w-5 h-5" />
 </button>
</div>
  </div>
 </div>
 </div>
  ))}
  </div> 
  <hr className="text-gray-200"/>
  <div className="flex justify-center mt-6 mb-4">
        <button className="px-6 py-2 border border-gray-300 rounded-full text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Load more
        </button>
    </div>
  </div>
  </>
 )
}

export default LatestPosts;