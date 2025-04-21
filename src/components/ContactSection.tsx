
import React from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-coffee-cream">
      <div className="container mx-auto px-6">
        <h2 className="section-title">CONTACT US</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          <div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-coffee-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-coffee-dark mb-1">Our Location</h3>
                  <p className="text-coffee-medium">123 Coffee Street, Berkeley, CA 94704</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Phone className="text-coffee-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-coffee-dark mb-1">Phone</h3>
                  <p className="text-coffee-medium">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Mail className="text-coffee-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-coffee-dark mb-1">Email</h3>
                  <p className="text-coffee-medium">lazyhim@coffeeshop.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="text-coffee-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-coffee-dark mb-1">Opening Hours</h3>
                  <p className="text-coffee-medium">Monday - Friday: 7:00 AM - 9:00 PM</p>
                  <p className="text-coffee-medium">Saturday - Sunday: 8:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-bold text-xl text-coffee-dark mb-6">Send us a message</h3>
            
            <form className="space-y-4">
              <div>
                <Input type="text" placeholder="Your Name" className="border-coffee-light focus:border-coffee-accent" />
              </div>
              
              <div>
                <Input type="email" placeholder="Your Email" className="border-coffee-light focus:border-coffee-accent" />
              </div>
              
              <div>
                <Input type="text" placeholder="Subject" className="border-coffee-light focus:border-coffee-accent" />
              </div>
              
              <div>
                <Textarea placeholder="Your Message" className="border-coffee-light focus:border-coffee-accent min-h-[150px]" />
              </div>
              
              <Button className="w-full bg-coffee-accent hover:bg-coffee-accent/90 text-white">
                <Send className="mr-2 h-4 w-4" /> Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
