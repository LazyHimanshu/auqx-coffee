
import React from "react";
import { Coffee, Facebook, Instagram, Twitter } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-coffee-dark text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <div className="flex items-center mb-4 md:mb-0">
            <Coffee className="text-coffee-accent mr-2" />
            <span className="font-bold text-xl">Coffee</span>
          </div>
          
          <div className="flex space-x-4">
            <a href="#" className="text-white hover:text-coffee-accent transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-white hover:text-coffee-accent transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-white hover:text-coffee-accent transition-colors">
              <Twitter size={20} />
            </a>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          <p>© {currentYear} Coffee Shop. All rights reserved.</p>
          <div className="mt-2 flex justify-center space-x-4">
            <a href="#" className="hover:text-coffee-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-coffee-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
