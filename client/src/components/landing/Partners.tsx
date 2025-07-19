import { Card, CardContent } from "@/components/ui/card";
import { partnersData } from "@/data/partnersData";
import useEmblaCarousel from "embla-carousel-react";
import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight, Handshake } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Partners() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
    dragFree: true,
    containScroll: false,
  });

  // Autoplay functionality (auto-advance to next slide)
  useEffect(() => {
    if (!emblaApi) return;
    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 2000); // Adjust speed as needed
    return () => clearInterval(autoplay);
  }, [emblaApi]);

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  return (
    <section className="py-16 bg-muted dark:bg-[#023047] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Our Partners & Supporters</h2>
          <p> Collaborating to Grow Kenya’s DevOps and Tech Talent</p>
        </div>
        <div className="relative overflow-hidden" ref={emblaRef}>
          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md"
            onClick={scrollPrev}
            aria-label="Scroll left"
            style={{ left: '-2rem' }}
          >
            <ChevronLeft className="h-6 w-6 text-[#023047]" />
          </button>
          <div className="flex">
            {partnersData.map((partner, idx) => (
              <Card
                key={idx}
                className="w-44 h-44 flex-shrink-0 flex items-center justify-center p-4 border-0 mx-6 transition-transform duration-300 hover:scale-105 hover:shadow-xl group cursor-pointer"
                style={{ background: '#9E98B333' }}
                onClick={() => window.open(partner.website, '_blank', 'noopener,noreferrer')}
              >
                <CardContent className="flex flex-col items-center justify-center h-full w-full p-0">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-32 w-32 object-contain mb-2 filter grayscale group-hover:filter-none transition-all duration-300"
                    onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling && ((e.currentTarget.nextSibling as HTMLElement).style.display = 'block'); }}
                  />
                  <span style={{display: 'none'}} className="text-center text-sm text-foreground font-medium">{partner.name}</span>
                </CardContent>
              </Card>
            ))}
          </div>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md"
            onClick={scrollNext}
            aria-label="Scroll right"
            style={{ right: '-2rem' }}
          >
            <ChevronRight className="h-6 w-6 text-[#023047]" />
          </button>
        </div>
        <div className="flex justify-center mt-12">
          <Button
            className="bg-primary text-white flex items-center justify-center"
            style={{ width: '300px', height: '65px', borderRadius: '8px', gap: '10px' }}
            onClick={() => window.open('/partners', '_blank', 'noopener,noreferrer')}
          >
            <Handshake className="h-5 w-5 text-white" />
            <span style={{ fontWeight: 700, fontSize: '20px', lineHeight: '32px' }}>
              Partner with us
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
}
