
import React, { useState } from "react";
import { Coffee, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = [
    { text: "Home", to: "/" },
    { text: "About", to: "/#about" },
    { text: "Menu", to: "/#menu" },
    { text: "Testimonials", to: "/#testimonials" },
    { text: "Gallery", to: "/#gallery" },
    { text: "Contact", to: "/#contact" },
  ];

  return (
    <header className="bg-coffee-dark/90 text-white py-4 px-6 fixed w-full z-50 backdrop-blur-sm">
      <div className="container mx-auto flex justify-between items-center">
        <a href="/" className="flex items-center gap-2">
          <Coffee className="text-coffee-accent" />
          <span className="font-bold text-xl">Coffee</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a 
              key={item.text} 
              href={item.to}
              className="text-white hover:text-coffee-accent transition-colors"
            >
              {item.text}
            </a>
          ))}
        </nav>

        {/* Mobile Navigation Toggle */}
        <button 
          className="md:hidden text-white" 
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-coffee-dark/95 py-4 md:hidden backdrop-blur-sm">
            <nav className="flex flex-col items-center gap-4">
              {menuItems.map((item) => (
                <a 
                  key={item.text} 
                  href={item.to}
                  className="text-white hover:text-coffee-accent transition-colors py-2"
                  onClick={toggleMenu}
                >
                  {item.text}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
