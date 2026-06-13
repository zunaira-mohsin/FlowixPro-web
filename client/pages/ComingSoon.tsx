import { useState } from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { Navbar, Footer } from "@/components/landing";
import { toast } from "sonner";
import { Mail, ArrowLeft, Sparkles } from "lucide-react";

export default function ComingSoon(): JSX.Element {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      toast.success("Thank you! You've been added to our waiting list.");
      setEmail("");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFA] font-poppins relative overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-[10%] left-[-10%] w-[300px] h-[300px] bg-[#1698AC]/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-[#1BBBD4]/10 rounded-full blur-[100px] pointer-events-none" />

      <Navbar />

      <div className="flex-grow flex flex-col items-center justify-center text-center px-6 py-16 sm:py-24 relative z-10">
        {/* Under Construction Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFF] border border-[#1698AC]/20 text-[#1698AC] text-xs font-semibold uppercase tracking-wider mb-6 animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          Under Development
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0C1322] max-w-2xl leading-tight">
          We are crafting <br />
          <span className="bg-gradient-to-r from-[#1698AC] to-[#1BBBD4] bg-clip-text text-transparent">
            something amazing
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-neutral-600 text-base sm:text-lg md:text-xl max-w-lg leading-relaxed font-nunito">
          We're working hard to finish the development of this page. Sign up below to be the first to know when it goes live!
        </p>

        {/* Newsletter Form */}
        <form onSubmit={handleSubmit} className="mt-8 w-full max-w-md bg-white p-2 rounded-2xl border border-neutral-100 shadow-lg flex flex-col sm:flex-row gap-2">
          <div className="relative flex-grow flex items-center">
            <Mail className="absolute left-3.5 text-neutral-400 w-5 h-5 pointer-events-none" />
            <input
              type="email"
              placeholder="Enter your email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-transparent text-neutral-800 rounded-xl focus:outline-none focus:ring-0 text-sm font-nunito placeholder:text-neutral-400"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto px-6 py-3 bg-[#1698AC] hover:bg-[#1698AC]/95 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-75 disabled:hover:scale-100 text-sm shadow-sm"
          >
            {isLoading ? "Subscribing..." : "Notify Me"}
          </button>
        </form>

        {/* Back to Home Button */}
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 hover:border-neutral-300 text-neutral-600 hover:text-neutral-800 text-sm font-semibold transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Social Links */}
        <div className="mt-12 flex flex-col gap-3.5 items-center">
          <p className="font-semibold text-neutral-500 text-xs uppercase tracking-wider">Follow our progress</p>

          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/flowixpro"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 hover:text-pink-500 hover:border-pink-200 transition-all duration-200 shadow-sm"
            >
              <FaInstagram size={18} />
            </a>

            <a
              href="https://www.linkedin.com/company/flowixpro/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 hover:text-blue-600 hover:border-blue-200 transition-all duration-200 shadow-sm"
            >
              <FaLinkedinIn size={18} />
            </a>

            <a
              href="https://x.com/flowixpro?s=21"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 hover:text-black hover:border-neutral-400 transition-all duration-200 shadow-sm"
            >
              <FaXTwitter size={18} />
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}