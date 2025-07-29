import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqData = [
  {
    question: "Who can join the community?",
    answer: "Anyone interested in DevOps, whether you're a beginner or an experienced professional. Our community welcomes developers, operations engineers, system administrators, and anyone passionate about DevOps practices and culture."
  },
  {
    question: "Are events free?",
    answer: "Yes! Most of our events are completely free to attend. We believe in making DevOps knowledge accessible to everyone. Some special workshops or premium events may have a small fee, but we always announce this clearly in advance."
  },
  {
    question: "Are there membership fees?",
    answer: "No, joining the Nairobi DevOps Community is completely free. We're committed to building an inclusive community where everyone can participate regardless of their financial situation."
  },
  {
    question: "How often do you hold events?",
    answer: "We typically hold events monthly, including meetups, workshops, and networking sessions. We also organize special events like hackathons and conferences throughout the year."
  },
  {
    question: "Do I need to be experienced in DevOps to join?",
    answer: "Not at all! We welcome people at all skill levels. Whether you're just starting your DevOps journey or you're a seasoned professional, there's a place for you in our community."
  }
];

export default function FAQSection() {
  return (
    <section 
      id="faq" 
      className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Answers to the questions you're most likely to have—whether you're new to DevOps or already deep in the game. 
            We're here to make things clear, simple, and welcoming.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Illustration */}
          <div className="relative">
            <div className="relative w-full h-96 lg:h-[500px] flex items-center justify-center">
              {/* Main FAQ Illustration */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Speech Bubble */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-4xl font-bold">?!</span>
                </div>
                
                {/* FAQ Letters */}
                <div className="absolute top-20 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  <div className="w-16 h-20 bg-purple-500 rounded-lg shadow-lg flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">F</span>
                  </div>
                  <div className="w-16 h-20 bg-yellow-400 rounded-lg shadow-lg flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">A</span>
                  </div>
                  <div className="w-16 h-20 bg-purple-500 rounded-lg shadow-lg flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">Q</span>
                  </div>
                </div>

                {/* Human Figures */}
                <div className="absolute top-16 left-1/2 transform -translate-x-1/2 -ml-8">
                  <div className="w-8 h-8 bg-yellow-400 rounded-full"></div>
                  <div className="w-6 h-4 bg-blue-500 rounded-full mt-1"></div>
                </div>
                
                <div className="absolute top-16 left-1/2 transform -translate-x-1/2 ml-8">
                  <div className="w-8 h-8 bg-orange-400 rounded-full"></div>
                  <div className="w-6 h-4 bg-blue-500 rounded-full mt-1"></div>
                </div>

                {/* Magnifying Glass */}
                <div className="absolute top-32 -left-4">
                  <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white"></div>
                  <div className="w-2 h-6 bg-orange-400 rounded-full ml-6 mt-2"></div>
                </div>

                {/* Gears */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-4">
                  <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                  <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                  <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                </div>

                {/* Plants */}
                <div className="absolute bottom-4 -left-8">
                  <div className="w-3 h-6 bg-green-500 rounded-full"></div>
                  <div className="w-4 h-2 bg-green-600 rounded-full mt-1"></div>
                </div>
                
                <div className="absolute bottom-4 -right-8">
                  <div className="w-3 h-6 bg-green-500 rounded-full"></div>
                  <div className="w-4 h-2 bg-green-600 rounded-full mt-1"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - FAQ Accordion */}
          <div className="space-y-4">
            <Accordion type="single" collapsible className="w-full">
              {faqData.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
                >
                  <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                    <span className="text-gray-900 dark:text-white font-medium">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        {/* Browse Full FAQs Button */}
        <div className="text-center mt-16">
          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
            onClick={() => {
              // Navigate to full FAQ page or expand all FAQs
              const accordionItems = document.querySelectorAll('[data-state="closed"]');
              accordionItems.forEach((item, index) => {
                const trigger = item.querySelector('[role="button"]');
                if (trigger) {
                  setTimeout(() => {
                    (trigger as HTMLElement).click();
                  }, index * 200);
                }
              });
            }}
          >
            Browse Full FAQs
          </Button>
        </div>
      </div>
    </section>
  );
}

