import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { testimonials } from "@/data/testimonialsData";

export default function Testimonials() {
  return (
    <section className="py-20 bg-background dark:bg-[\#000000CC] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Members Say</h2>
          <p className="text-lg text-[\#023047] dark:text-[\#FFFFFFCC]">
            Real stories from people, Real community.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="transition-shadow shadow-sm hover:shadow-lg hover:shadow-gray-300"
              style={{ backgroundColor: "#FFFFFFB2" }}
            >
              <CardContent className="p-6">
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center">
                  <Avatar className={`${testimonial.avatarColor} text-white`}>
                    <AvatarFallback className={`${testimonial.avatarColor} text-white`}>
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="ml-3">
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
