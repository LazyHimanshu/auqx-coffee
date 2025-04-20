
import React from "react";
import { Button } from "./ui/button";

const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen bg-coffee-dark text-white flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1920&auto=format&fit=crop" 
          alt="Coffee beans background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 hero-gradient"></div>
      </div>
      
      <div className="container mx-auto px-6 md:px-12 z-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="text-coffee-accent">Best Coffee</span>
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Make your day great with our special coffee!
            </h2>
            <p className="text-gray-300 mb-8 max-w-lg">
              A morning without coffee is like sleep. Our coffee beans come from every best field in the world and our cups make joy.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-coffee-accent hover:bg-coffee-accent transition-all duration-300 hover:shadow-lg hover:-translate-y-1 text-white">
                Order Now
              </Button>
              <Button variant="outline" className="border-coffee-accent text-coffee-accent hover:border-coffee-accent hover:text-coffee-accent transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                Contact Us
              </Button>
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop" 
              alt="Coffee cup with latte art" 
              className="max-w-full rounded-lg shadow-2xl animate-fade-in transition-all duration-500 hover:shadow-xl hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
