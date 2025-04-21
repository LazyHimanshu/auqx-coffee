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
          image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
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
          image: "https://thumbs.dreamstime.com/b/snacks-refreshments-sandwiches-cherry-tomatoes-cakes-other-reception-66427051.jpg"
        },
        {
          title: "Italian Soda",
          description: "Sparkling water with flavored syrup and a splash of cream",
          image: "https://thumbs.dreamstime.com/b/snacks-refreshments-sandwiches-cherry-tomatoes-cakes-other-reception-66427051.jpg"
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
    <div className="pt-6 pb-12 bg-coffee-dark text-white">
      <div className="container mx-auto px-6">
        <h3 className="text-2xl font-bold mb-10 text-center text-white">
          {title.toUpperCase()}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center group transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="w-40 h-40 rounded-full overflow-hidden mb-6 border-2 border-coffee-accent/50 shadow-lg transition-all duration-300">
                <img 
                  src={category.items[0].image} 
                  alt={category.items[0].title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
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
      <div className="pt-20 pb-6 bg-coffee-dark text-white">
        <h1 className="section-title mb-0 text-center text-white">OUR MENU</h1>
       <p className="text-center text-[#D1D5DB] max-w-xl mx-auto text-base pt-8">
    Savor the perfect cup of coffee, from bold espressos to creamy lattes, alongside delicious bites to complement every sip.
  </p>
      </div>
      {renderMenuSection("Beverages", menuCategories)}
      {renderMenuSection("Food", foodCategories)}
    </section>
  );
};

export default MenuSection;
