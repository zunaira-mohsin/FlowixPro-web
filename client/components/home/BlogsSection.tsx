import { SectionHeader, SECTION_TITLE, SECTION_SUBTITLE, LandingSection, LandingContainer } from "./layout";
import { cn } from "@/lib/utils";
import React from "react";

// Updated data to match the image content exactly
const BLOGS = [
  { category: "Product Overview", title: "Introducing Flowix AI: Revolutionizing Project Scoping", price: "$0" },
  { category: "Feature Deep‑Dive", title: "AI‑Powered Scope Generation: How It Works", price: "$0" },
  { category: "Customer Success", title: "Case Study: Boosting Freelancer Productivity with Flowix AI", price: "$0" },
  { category: "Tips & Tricks", title: "Getting the Most Out of Flowix AI’s Design Tools", price: "$0" },
  { category: "Updates", title: "What’s New in Flowix AI v2.0?", price: "$0" },
  { category: "Community", title: "Join the Flowix AI Community: Forums & Events", price: "$0" }
];

// Grid breakdown to match the image perfectly:
// Row 1: Card 1 (Wide - span 2) | Card 2 (Tall - span 1) | Card 3 (Tall - span 1)
// Row 2: Card 4 (Tall - span 1) | Card 5 (Tall - span 1) | Card 6 (Wide - span 2)
const CARD_LAYOUTS = [
  {
    col: "md:col-span-2 md:row-span-1",
    bg: "bg-gradient-to-br from-teal-600/20 to-emerald-600/5 border border-teal-500/10",
    tag: "text-teal-700",
    title: "text-slate-900",
    button: "text-teal-700",
  },
  {
    col: "md:col-span-1 md:row-span-2", // Spans down 2 rows to match the image's vertical density
    bg: "bg-slate-950",
    tag: "text-slate-400",
    title: "text-white",
    button: "text-slate-900",
  },
  {
    col: "md:col-span-1 md:row-span-2",
    bg: "bg-gradient-to-br from-orange-200/60 to-amber-100/40",
    tag: "text-orange-800",
    title: "text-slate-900",
    button: "text-orange-800",
  },
  {
    col: "md:col-span-1 md:row-span-2",
    bg: "bg-gradient-to-br from-sky-200/50 to-blue-100/30",
    tag: "text-sky-800",
    title: "text-slate-900",
    button: "text-sky-800",
  },
  {
    col: "md:col-span-1 md:row-span-2",
    bg: "bg-gradient-to-br from-pink-200/60 to-rose-100/40",
    tag: "text-pink-800",
    title: "text-slate-900",
    button: "text-pink-800",
  },
  {
    col: "md:col-span-2 md:row-span-1",
    bg: "bg-gradient-to-br from-blue-400/20 to-sky-300/10 border border-blue-400/10",
    tag: "text-blue-800",
    title: "text-slate-900",
    button: "text-blue-800",
  },
];

export function BlogsSection() {
  return (
    <LandingSection>
      <LandingContainer className={cn("flex flex-col items-center gap-12 max-w-[1100px] mx-auto w-full")}>
        
        <SectionHeader>
          <h2 className={SECTION_TITLE}>Discover Our Inspiring Lifestyle Articles for Modern Living Everyday</h2>
          <p className={SECTION_SUBTITLE}>Explore expertly curated lifestyle pieces offering insights, trends, and practical tips to enrich your daily life and inspire creativity today.</p>
        </SectionHeader>

        {/* The 4-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full auto-rows-[160px]">
          {BLOGS.map((post, idx) => {
            const layout = CARD_LAYOUTS[idx];
            return (
              <div
                key={idx}
                className={cn(
                  "rounded-3xl p-7 flex flex-col justify-between shadow-sm",
                  layout.col,
                  layout.bg
                )}
              >
                <div>
                  <span className={cn("text-[10px] font-bold uppercase tracking-widest opacity-80", layout.tag)}>
                    {post.category}
                  </span>
                  <h3 className={cn("text-xl font-bold leading-tight mt-2 tracking-tight max-w-[85%]", layout.title)}>
                    {post.title}
                  </h3>
                </div>

                <button
                  className={cn(
                    "inline-flex items-center bg-white rounded-xl px-4 py-2 text-xs font-bold w-fit shadow-sm hover:scale-[1.02] transition-transform",
                    layout.button
                  )}
                >
                  Read More
                </button>
              </div>
            );
          })}
        </div>
        
      </LandingContainer>
    </LandingSection>
  );
}