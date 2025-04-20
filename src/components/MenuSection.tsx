
import React from "react";
import { Card, CardContent } from "./ui/card";

interface MenuItem {
  title: string;
  description: string;
  image: string;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

const MenuSection: React.FC = () => {
  const menuCategories: MenuCategory[] = [
    {
      title: "Hot Beverages",
      items: [
        {
          title: "Espresso",
          description: "Strong and intense coffee shot, perfect for a quick energy boost",
          image: "https://tse1.explicit.bing.net/th/id/OIP.u73dfLB5Qz2l7QOQs9UOQAHaHa?rs=1&pid=ImgDetMain"
        },
        {
          title: "Cappuccino",
          description: "Perfect balance of espresso, steamed milk and foam",
          image: "https://images.unsplash.com/photo-1534778101976-62847782c213?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
        }
      ]
    },
    {
      title: "Cold Beverages",
      items: [
        {
          title: "Iced Latte",
          description: "Chilled espresso mixed with cold milk and ice for a refreshing experience",
          image: "data:image/jpeg;base64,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"
        },
        {
          title: "Cold Brew",
          description: "Slow-steeped for 12+ hours for a smooth, less acidic flavor",
          image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
        }
      ]
    },
    {
      title: "Refreshment",
      items: [
        {
          title: "Fruit Smoothie",
          description: "Blended fresh fruits with ice and yogurt",
          image: "https://images.unsplash.com/photo-1589734580748-6d13fb8b4ce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
        },
        {
          title: "Italian Soda",
          description: "Sparkling water with flavored syrup and a splash of cream",
          image: "https://images.unsplash.com/photo-1525373612132-b3e820b87cea?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
        }
      ]
    }
  ];

  const foodCategories: MenuCategory[] = [
    {
      title: "Special Combos",
      items: [
        {
          title: "Breakfast Combo",
          description: "Eggs, bacon, toast, and coffee of your choice",
          image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
        }
      ]
    },
    {
      title: "Dessert",
      items: [
        {
          title: "Chocolate Cake",
          description: "Rich and moist chocolate cake served with a scoop of ice cream",
          image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
        }
      ]
    },
    {
      title: "Burger & French Fries",
      items: [
        {
          title: "Classic Cheeseburger",
          description: "Juicy beef patty with melted cheese and fresh vegetables",
          image: "https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
        }
      ]
    }
  ];

  const renderMenuSection = (title: string, categories: MenuCategory[]) => (
    <div className="py-16 bg-coffee-dark text-white">
      <div className="container mx-auto px-6">
        <h3 className="text-2xl font-bold mb-10 text-center text-white">
          {title.toUpperCase()}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center group transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="w-40 h-40 rounded-full overflow-hidden mb-6 border-2 border-coffee-accent/50 shadow-lg transition-all duration-300 hover:shadow-xl">
                <img 
                  src={category.items[0].image} 
                  alt={category.items[0].title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
                    // Fallback image if the original doesn't load
                    e.currentTarget.src = "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=300&q=80";
                  }}
                />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2 transition-transform duration-300 group-hover:scale-105">
                {category.title}
              </h4>
              <p className="text-center mb-4 text-gray-300 transition-opacity duration-300 group-hover:text-white">
                {category.items[0].description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section id="menu">
      {renderMenuSection("Beverages", menuCategories)}
      {renderMenuSection("Food", foodCategories)}
    </section>
  );
};

export default MenuSection;
