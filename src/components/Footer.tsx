
import React from "react";
import { Coffee, Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-coffee-dark text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center mb-4">
              <Coffee className="text-coffee-accent mr-2" size={24} />
              <span className="font-bold text-2xl">Coffee</span>
            </div>
            <p className="text-gray-400 mb-4">
              We are passionate about serving the finest coffee and creating a warm, welcoming space for our community.
            </p>
             <p className="pt-0 pb-5 text-sm text-gray-400">Made with ❤️ & ☕ by Himanshu Dhakal.</p>

            <div className="flex space-x-3">
              <a href="#" className="bg-coffee-medium/20 p-2 rounded-full text-white hover:bg-coffee-accent hover:text-white transition-colors duration-300">
                <Facebook size={16} />
              </a>
              <a href="#" className="bg-coffee-medium/20 p-2 rounded-full text-white hover:bg-coffee-accent hover:text-white transition-colors duration-300">
                <Instagram size={16} />
              </a>
              <a href="#" className="bg-coffee-medium/20 p-2 rounded-full text-white hover:bg-coffee-accent hover:text-white transition-colors duration-300">
                <Twitter size={16} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 relative inline-block">
              Quick Links
              <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-coffee-accent"></span>
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-coffee-accent transition-colors">About Us</a>
              </li>
              <li>
                <a href="#menu" className="text-gray-400 hover:text-coffee-accent transition-colors">Our Menu</a>
              </li>
              <li>
                <a href="#testimonials" className="text-gray-400 hover:text-coffee-accent transition-colors">Testimonials</a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 hover:text-coffee-accent transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-coffee-accent transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>
          
          {/* Opening Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4 relative inline-block">
              Opening Hours
              <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-coffee-accent"></span>
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start space-x-2">
                <Clock size={16} className="text-coffee-accent mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Monday - Friday</p>
                  <p className="text-white">7:00 AM - 9:00 PM</p>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Clock size={16} className="text-coffee-accent mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Saturday - Sunday</p>
                  <p className="text-white">8:00 AM - 10:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 relative inline-block">
              Contact Us
              <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-coffee-accent"></span>
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin size={16} className="text-coffee-accent mt-1 flex-shrink-0" />
                <span className="text-gray-400">123 Coffee Street, Berkeley, CA 94704</span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone size={16} className="text-coffee-accent mt-1 flex-shrink-0" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail size={16} className="text-coffee-accent mt-1 flex-shrink-0" />
                <span className="text-gray-400">lazyhim@coffeeshop.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-6 mt-4 text-center text-sm text-gray-400">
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
