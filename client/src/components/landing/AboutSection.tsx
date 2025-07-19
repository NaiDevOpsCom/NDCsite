import { Button } from "@/components/ui/button";
import ReactPlayer from 'react-player';

export default function AboutSection() {
  const stats = [
    { value: "3000+", label: "Community Member", color: "text-primary" },
    { value: "100+", label: "Events", color: "text-green-500" },
    { value: "20+", label: "Partners", color: "text-purple-500" },
  ];
  return (
    <section id="about" className="py-20 bg-[#d3d3d3] dark:bg-[#000000E5] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-nairobi-dark dark:text-primary">About Us</h2>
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
          <div className="space-y-6 text-nairobi-dark dark:text-white">
            <h3 className="text-2xl font-semibold mb-4">Building a Stronger Tech Community Through DevOps.</h3>
            <p className="text-muted-foreground dark:text-white leading-relaxed">
            As part of Nairobi’s growing tech ecosystem, we’re fostering inclusive learning, collaboration, and innovation among DevOps engineers, developers, designers, students, and tech enthusiasts across Kenya and beyond.
            </p>
            
            <div className="mt-6 grid grid-cols-3 gap-6 dark:bg-[#FFFFFF99] rounded-xl p-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`text-2xl md:text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                  <div className="text-xs md:text-sm text-muted-foreground dark:text-white">{stat.label}</div>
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
