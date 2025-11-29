// Footer.tsx

import { BsInstagram, BsLinkedin, BsTiktok, BsTwitter, BsWhatsapp, BsYoutube } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
  
  const images = [
    "https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500",
    "https://images.unsplash.com/photo-1762779943612-02464f850c54?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500",
    "https://plus.unsplash.com/premium_photo-1710846919262-0105a293c276?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxN3x8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=500",
    "https://images.unsplash.com/photo-1762117869403-6e40adbf9240?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyNXx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=500",
    "https://plus.unsplash.com/premium_photo-1676955432195-d744e29c60f7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0NXx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=500",
    "https://images.unsplash.com/photo-1762112800005-a61bacb1d15c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4N3x8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=500  "
   
  ];

   const socialLinks=[
      {
        icon:<FaFacebook/>,
        link:"#"
      },
      {
        icon:<BsTwitter/>,
        link:"#"
      },
      {
        icon:<BsInstagram/>,
        link:"#"
      },
      {
        icon:<BsYoutube/>,
        link:"#"
      },
      {
        icon:<BsLinkedin/>,
        link:"#"
      },
      {
        icon:<BsTiktok/>,
        link:"#"
      },
      {
        icon:<BsWhatsapp/>,
        link:"#"
      },
    ];

    const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  return (
    <footer className="bg-white/15 py-8 border-0 mt-12">
      <div className="flex justify-center gap-4 mb-6">
        {images.map((img, index) => (
          <div key={index} className="relative">
            <img
              src={img}
              alt={`footer-img-${index}`}
              className="w-50 h-50 object-cover rounded-lg  
              "
            />
           
          </div>
        ))}
      </div>

      <hr className="border-gray-300 mb-8 mt-4 w-full" />

      <div className="flex justify-center gap-6 mb-6">
        {socialLinks.map((item, index) => (
          <a
            key={index}
            
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            {item.icon}
          </a>
        ))}
      </div>

      <div className="text-center text-gray-500 text-sm">
         @KumariBlog 2025
      </div>

      <div className="text-center mt-4">
        <button
    onClick={handleScrollToTop}
 
        className="text-gray-500 text-lg hover:text-gray-900 transition-colors">
          ↑ Back to Top
        </button>
      </div>
    </footer>
  );
};

export default Footer;
