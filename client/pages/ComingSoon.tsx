import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

export default function ComingSoon(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-[#F9FAFA]">

      <h1 className="text-4xl md:text-5xl font-bold text-neutral-800">
        Coming Soon!
      </h1>

      <p className="mt-4 text-lg md:text-xl text-neutral-600 max-w-xl">
        Stay tuned — we are building something amazing for you. This page is under development.
      </p>

      {/* Back Button */}
      <Link
        to="/"
        className="mt-6 px-6 py-3 bg-brand-primary text-white font-semibold rounded-xl hover:bg-brand-primary/90 transition"
      >
        ← Back to Home
      </Link>

      {/* Social Links */}
      <div className="mt-8 flex flex-col gap-3 items-center">
        <p className="font-semibold text-neutral-700">Follow us</p>

        <div className="flex gap-4 text-neutral-700">
          <a
            href="https://www.instagram.com/flowixpro"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition"
          >
            <FaInstagram size={22} />
          </a>

          <a
            href="https://www.linkedin.com/company/flowixpro/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition"
          >
            <FaLinkedinIn size={22} />
          </a>

          <a
            href="https://x.com/flowixpro?s=21"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black transition"
          >
            <FaXTwitter size={22} />
          </a>
        </div>
      </div>
    </div>
  );
}