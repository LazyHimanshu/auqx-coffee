
import React from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  comment: string;
  rating: number;
  avatar: string;
}

const TestimonialsSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Coffee Enthusiast",
      comment: "Loved the mocha latte, possibly the best I've ever had! The atmosphere is so inviting - makes working from here a dream.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 2,
      name: "James Wilson",
      role: "Food Blogger",
      comment: "Their seasonal drinks are always innovative and delicious. I make it a point to stop by whenever I'm in town.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 3,
      name: "Michael Brown",
      role: "Morning Regular",
      comment: "I consider myself a coffee snob, but I can't get enough of their pour-over. It's worth every penny and the wait!",
      rating: 4,
      avatar: "https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&q=80"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-coffee-cream">
      <div className="container mx-auto px-6">
        <h2 className="section-title">TESTIMONIALS</h2>
        
        <div className="mt-12 relative">
          <div className="flex overflow-x-auto gap-6 pb-6 hide-scrollbar">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="flex-shrink-0 w-full md:w-96 bg-white shadow-md">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-20 h-20 rounded-full object-cover mb-4"
                  />
                  <h3 className="font-bold text-xl text-coffee-dark">{testimonial.name}</h3>
                  <p className="text-coffee-medium text-sm mb-4">{testimonial.role}</p>
                  <p className="text-gray-600 mb-4">{testimonial.comment}</p>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} 
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="flex justify-center gap-4 mt-6">
            <button 
              className="p-2 rounded-full bg-coffee-dark text-white hover:bg-coffee-accent transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              className="p-2 rounded-full bg-coffee-dark text-white hover:bg-coffee-accent transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
