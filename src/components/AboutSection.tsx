
import React from "react";
import { Coffee, Facebook, Instagram, Twitter } from "lucide-react";

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-coffee-cream">
      <div className="container mx-auto px-6">
        <h2 className="section-title">ABOUT US</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 items-center">
          <div className="flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden bg-coffee-accent">
              <img 
                src="https://images.unsplash.com/photo-1577590835286-1cdd24c08fd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=700&q=80" 
                alt="Barista making coffee" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div>
            <p className="text-coffee-medium mb-6">
              At Coffee House in Berkeley, California, we pride ourselves on being a go-to destination for coffee lovers and conversation seekers alike. Our carefully selected beans and meticulously crafted drinks are served in a cozy and inviting atmosphere, where quality can be felt, smelled, and enjoyed with each cup.
            </p>
            
            <div className="flex gap-4 justify-start">
              <a href="#" className="text-coffee-dark hover:text-coffee-accent transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-coffee-dark hover:text-coffee-accent transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-coffee-dark hover:text-coffee-accent transition-colors">
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
