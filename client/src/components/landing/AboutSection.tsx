import { Button } from "@/components/ui/button";
import ReactPlayer from 'react-player';

export default function AboutSection() {
  const stats = [
    { value: "3000+", label: "Community Member", color: "text-primary" },
    { value: "100+", label: "Events", color: "text-green-500" },
    { value: "20+", label: "Partners", color: "text-purple-500" },
  ];
  return (
    <section id="about" className="py-20 bg-[#d3d3d3] dark:bg-[hsla(0,0%,0%,0.9)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-nairobi-dark mb-4">About Us</h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video Player on the Left */}
          <div className="relative">
            <div className="relative aspect-video bg-muted rounded-2xl overflow-hidden shadow-2xl">
              <ReactPlayer
                url="https://www.youtube.com/watch?v=TLbR9oIszas"
                width="100%"
                height="100%"
                controls={true}
                style={{ position: 'absolute', top: 0, left: 0 }}
                className="react-player"
              />
            </div>
          </div>
          
          {/* Text Content on the Right */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-nairobi-dark mb-4">Building a Stronger Tech Community Through DevOps.</h3>
            <p className="text-muted-foreground leading-relaxed">
            As part of Nairobi’s growing tech ecosystem, we’re fostering inclusive learning, collaboration, and innovation among DevOps engineers, developers, designers, students, and tech enthusiasts across Kenya and beyond.
            </p>
            {/* <p className="text-muted-foreground leading-relaxed">
              We organize regular meetups, workshops, and conferences that bring together industry experts, 
              emerging talents, and organizations looking to implement cutting-edge DevOps methodologies.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our community fosters collaboration, learning, and professional growth through hands-on workshops, 
              expert-led sessions, and networking opportunities that bridge the gap between theory and practice.
            </p> */}
            <div className="mt-6 grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`text-2xl md:text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                  <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-4 pt-4">
              <Button size="lg" onClick={() => { window.location.href = '/about'; }}>
                Get to Know Us
              </Button>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
