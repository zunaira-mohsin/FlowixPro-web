import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Max 1440px canvas with fluid horizontal padding */
export const LANDING_CONTAINER =
  "w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16";

export const LANDING_SECTION =
  "bg-[#F9FAFA] py-8 sm:py-10 md:py-12 lg:py-14";

export const SECTION_HEADER =
  "flex flex-col items-center gap-4 sm:gap-5 md:gap-6 mx-auto text-center w-full max-w-[936px]";

export const SECTION_TITLE =
  "font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-2xl sm:text-3xl md:text-4xl xl:text-[40px] text-[#0C1322] leading-snug tracking-tight";

export const SECTION_SUBTITLE =
  "text-[#0C1322] text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed tracking-tight";

export const SECTION_STACK =
  "flex flex-col gap-8 sm:gap-10 md:gap-12";

type LayoutProps = {
  children: ReactNode;
  className?: string;
};

export function LandingSection({ children, className }: LayoutProps) {
  return <section className={cn(LANDING_SECTION, className)}>{children}</section>;
}

export function LandingContainer({ children, className }: LayoutProps) {
  return <div className={cn(LANDING_CONTAINER, className)}>{children}</div>;
}

export function SectionHeader({ children, className }: LayoutProps) {
  return <div className={cn(SECTION_HEADER, className)}>{children}</div>;
}
