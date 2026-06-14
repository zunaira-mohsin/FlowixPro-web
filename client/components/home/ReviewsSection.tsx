import { SectionHeader, SECTION_TITLE, SECTION_SUBTITLE, LandingSection, LandingContainer } from "./layout";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { Quote } from "lucide-react";
import React, { useEffect, useState } from "react";

// 12 reviews – Each review is exactly 15 words long
const REVIEWS = [
  {
    author: "Guy Hawkins",
    handle: "@guyhawkins",
    text: "Impressed by the total professionalism and incredible attention to every single detail on my project.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
  },
  {
    author: "Karla Lynn",
    handle: "@karlalynn98",
    text: "A completely seamless experience from start to final finish. I would highly recommend this tool.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
  },
  {
    author: "Jane Cooper",
    handle: "@janecooper",
    text: "Extremely reliable and highly trustworthy platform. It truly made my entire life so much easier.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
  },
  {
    author: "Alex Rivera",
    handle: "@alexrivera",
    text: "This software completely transformed our operational workflow and boosted our overall team productivity quite significantly.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80"
  },
  {
    author: "Mila Vance",
    handle: "@milavance",
    text: "I am absolutely blown away by how fast and efficient the client support system operates.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80"
  },
  {
    author: "Devon Lane",
    handle: "@devonlane",
    text: "The beautifully clean user interface makes onboarding new staff members an effortless task every time.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80"
  },
  {
    author: "Sarah Jenkins",
    handle: "@sjenkins",
    text: "Our marketing metrics improved dramatically within the first month of launching this incredible software platform.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80"
  },
  {
    author: "Marcus Brody",
    handle: "@marcusb",
    text: "An indispensable business tool that perfectly addresses every modern operational challenge we face daily now.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80"
  },
  {
    author: "Chloe Adams",
    handle: "@chloe_a",
    text: "The automated scheduling feature saves our management team hours of manual coordination work every week.",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&auto=format&fit=crop&q=80"
  },
  {
    author: "David Kim",
    handle: "@dk_design",
    text: "Never before have I encountered an analytical dashboard so thoroughly comprehensive yet simple to read.",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80"
  },
  {
    author: "Elena Rostova",
    handle: "@elenar",
    text: "This platform provides unmatched strategic value that consistently drives scalable revenue growth for our brand.",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80"
  },
  {
    author: "Tyler Cross",
    handle: "@tylercross",
    text: "We integrated their API smoothly in just minutes without encountering any technical complications or delays.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80"
  }
];

const chunkArray = (arr: typeof REVIEWS, size: number) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

export function ReviewsSection() {
  const [emblaApi, setEmblaApi] = useState<any>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [chunks, setChunks] = useState<Array<any>>([]);

  useEffect(() => {
    setChunks(chunkArray(REVIEWS, 3));
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    onSelect();
    return () => emblaApi.off('select', onSelect);
  }, [emblaApi]);

  return (
          <LandingSection className="bg-white py-20 animate-fade-in">
      <LandingContainer className="flex flex-col items-center gap-12 max-w-6xl mx-auto">
        
        {/* Header using shared SectionHeader component for consistent styling */}
        <SectionHeader>
          <h2 className={SECTION_TITLE}>What Our Satisfied Clients Say About Flowix AI Today</h2>
          <p className={SECTION_SUBTITLE}>Explore authentic testimonials from professionals worldwide, highlighting how Flowix AI transforms workflows, boosts productivity, and fuels creative success across projects.</p>
        </SectionHeader>

        <Carousel
          opts={{ loop: true }}
          className="w-full"
          setApi={setEmblaApi}
        >
          <CarouselContent>
            {chunks.map((group, idx) => (
              <CarouselItem key={idx} className="px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                  {group.map((review, i) => (
                    <div key={i} className="flex flex-col relative group h-full justify-between">
                      
                      {/* Main Quote Card with Custom Bottom Left "Cutout" logic */}
                      <div className="bg-[#f3f4f6]/70 rounded-[2rem] p-10 flex flex-col gap-6 text-left relative flex-grow pb-20">
                        
                        {/* Enlarged soft gray quote mark matching the image context */}
                        <Quote
                          className="w-12 h-12 text-slate-300/70 transform rotate-180"
                          fill="currentColor"
                          strokeWidth={0}
                        />
                        
                        <p className="text-lg font-medium text-slate-800 leading-snug tracking-tight max-w-[95%]">
                          {review.text}
                        </p>

                        {/* White block masking out the bottom-left corner creates the perfect alignment cutout */}
                        <div className="absolute bottom-0 left-0 w-[65%] h-16 bg-white rounded-tr-3xl" />
                      </div>

                      {/* Author Info layer placed precisely inside the cutout profile zone */}
                      <div className="absolute bottom-0 left-4 flex items-center gap-3 h-16 z-10">
                        <img
                          src={review.avatar}
                          alt={review.author}
                          className="w-11 h-11 rounded-full object-cover shadow-sm bg-slate-200 border border-white"
                        />
                        <div className="flex flex-col justify-center">
                          <p className="font-bold text-sm text-slate-900 leading-tight">
                            {review.author}
                          </p>
                          <p className="text-xs text-slate-400 font-medium mt-0.5">
                            {review.handle}
                          </p>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Minimalist Slide Pagination Indicators matched to the bottom display */}
          <div className="flex items-center justify-center w-full mt-10 gap-2">
            {emblaApi &&
              Array.from({ length: chunks.length }).map((_, i) => (
                <button
                  key={i}
                  className={cn(
                    "h-1 rounded-full transition-all duration-300",
                    i === selectedIndex ? "w-6 bg-slate-900" : "w-3 bg-slate-200"
                  )}
                  onClick={() => emblaApi.scrollTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
          </div>
        </Carousel>
      </LandingContainer>
    </LandingSection>
  );
}