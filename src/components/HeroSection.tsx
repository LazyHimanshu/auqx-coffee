
import React from "react";
import { Button } from "./ui/button";

const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen bg-coffee-dark text-white flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="/lovable-uploads/8a390cb7-11e9-491e-9db1-a30422e9558c.png" 
          alt="Coffee cup with coffee beans" 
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
              <Button className="bg-coffee-accent hover:bg-coffee-accent/90 text-white">
                Order Now
              </Button>
              <Button variant="outline" className="border-coffee-accent text-coffee-accent hover:bg-coffee-accent/10">
                Contact Us
              </Button>
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            <img 
              src="/lovable-uploads/8a390cb7-11e9-491e-9db1-a30422e9558c.png" 
              alt="Coffee cup with coffee beans" 
              className="max-w-full rounded-lg shadow-2xl animate-fade-in"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
