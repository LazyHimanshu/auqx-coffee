
import React from "react";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "./ui/hover-card";

const GallerySection: React.FC = () => {
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      alt: "Coffee beans being roasted",
      title: "Fresh Roasted Beans",
      description: "Our premium beans are roasted in house for the perfect flavor profile."
    },
    {
      src: "https://images.unsplash.com/photo-1525351484163-7529414344d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      alt: "Breakfast plate with eggs and toast",
      title: "Breakfast Special",
      description: "Start your day with our delicious breakfast selections paired with coffee."
    },
    {
      src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      alt: "Latte art in a coffee cup",
      title: "Artisan Latte",
      description: "Our baristas take pride in creating beautiful latte art with every cup."
    },
    {
      src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      alt: "Plate with pancakes and berries",
      title: "Sweet Treats",
      description: "Indulge in our homemade desserts and pastries, perfect with any coffee."
    },
    {
      src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      alt: "Iced coffee with cream",
      title: "Refreshing Iced Coffee",
      description: "Cool down with our specialty iced coffees, available year-round."
    },
    {
      src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      alt: "Pizza on a wooden board",
      title: "Artisan Pizza",
      description: "Our wood-fired pizzas use only the freshest local ingredients."
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-coffee-dark text-white">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-white">GALLERY</h2>
        <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
          Experience the warm ambiance and delicious offerings at our coffee shop through our gallery.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {galleryImages.map((image, index) => (
            <HoverCard key={index}>
              <HoverCardTrigger asChild>
                <div className="group overflow-hidden rounded-lg shadow-lg cursor-pointer transform transition-all duration-500 hover:-translate-y-2 hover:shadow-xl border border-coffee-accent/20 relative h-full">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={image.src} 
                      alt={image.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 p-4 w-full transform transition-transform duration-300 group-hover:translate-y-[-5px]">
                    <h3 className="text-xl font-bold text-white transition-all duration-300">{image.title}</h3>
                  </div>
                </div>
              </HoverCardTrigger>
              <HoverCardContent className="w-80 bg-coffee-dark text-white border border-coffee-accent/30 shadow-xl p-0 overflow-hidden">
                <div className="p-4">
                  <h3 className="text-lg font-bold text-coffee-accent mb-2">{image.title}</h3>
                  <p className="text-sm text-gray-300">{image.description}</p>
                </div>
              </HoverCardContent>
            </HoverCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
