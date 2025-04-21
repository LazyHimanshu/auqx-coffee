
import React from "react";
import { Star } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "./ui/carousel";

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
        
        <div className="mt-12 max-w-4xl mx-auto">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="pb-8">
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3 snap-center">
                  <div className="p-1">
                    <Card className="shadow-md transition-all duration-300 transform h-full bg-[#A97F47] border-coffee-accent/10 hover:shadow-xl hover:-translate-y-1">
                      <CardContent className="p-6 flex flex-col items-center text-center h-full">
                        <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-coffee-accent shadow-md transition-transform duration-300 hover:scale-105">
                          <img 
                            src={testimonial.avatar} 
                            alt={testimonial.name} 
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <h3 className="font-bold text-xl text-coffee-dark">{testimonial.name}</h3>
                        <p className="text-coffee-medium text-sm mb-4">{testimonial.role}</p>
                        <p className="text-gray-600 mb-4 italic">{testimonial.comment}</p>
                        <div className="flex gap-1 mt-auto">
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
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-4">
              <CarouselPrevious 
                className="static transform-none h-10 w-10 rounded-full bg-coffee-dark text-white hover:bg-coffee-dark/90 transition-all duration-300 hover:-translate-y-1"
              />
              <CarouselNext 
                className="static transform-none h-10 w-10 rounded-full bg-coffee-dark text-white hover:bg-coffee-dark/90 transition-all duration-300 hover:-translate-y-1"
              />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
