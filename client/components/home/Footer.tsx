import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaXTwitter,
} from "react-icons/fa6";
import { LANDING_CONTAINER } from "./layout";

const SOCIAL_LINKS = [
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@flowixpro?_r=1&_t=ZS-96rnwvQtldB",
    Icon: FaTiktok,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1BU2mTW12U/?mibextid=wwXIfr",
    Icon: FaFacebookF,
  },
  {
    label: "X",
    href: "https://x.com/flowixpro?s=21",
    Icon: FaXTwitter,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/flowixpro?igsh=MXRmOWRxeGw3aDNhZQ%3D%3D&utm_source=qr",
    Icon: FaInstagram,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/flowixpro/",
    Icon: FaLinkedinIn,
  },
];

const FOOTER_COLUMNS = [
  { title: "Product", links: ["Features", "Pricing", "Templates", "Demo"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
  { title: "Support", links: ["Documentation", "Help Center", "Contact", "Status"] },
];

export function Footer() {
  return (
    <footer className="bg-white text-neutral-900 py-10 sm:py-12 lg:py-16">
      <div className={LANDING_CONTAINER}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          <div className="sm:col-span-2 lg:col-span-2 flex flex-col gap-4 sm:gap-5">
            <Link to="/">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/a23c31422abf5acaf5b4af18024ee40d553385e1?width=310"
                alt="FlowixPro Logo"
                className="h-7 sm:h-8 w-auto max-w-[120px] sm:max-w-[150px]"
              />
            </Link>
            <p className="text-neutral-600 text-sm sm:text-base leading-6 max-w-xs">
              Turn messy client messages into clear, professional project scopes instantly. Built for modern freelancers.
            </p>
            <div className="flex flex-col gap-3">
              <h4 className="font-poppins font-semibold text-neutral-900 text-xs uppercase tracking-wider">
                Follow Us
              </h4>
              <div className="flex flex-wrap items-center gap-3">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`FlowixPro on ${label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 transition-colors duration-200 hover:text-neutral-900 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3 sm:gap-4">
              <h4 className="font-poppins font-semibold text-neutral-900 text-sm uppercase tracking-wider">{col.title}</h4>
              <div className="flex flex-col gap-2 sm:gap-3">
                {col.links.map((link) => (
                  <Link key={link} to="/coming-soon" className="text-neutral-600 hover:text-neutral-900 text-sm transition-colors">{link}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-neutral-200 mt-8 sm:mt-12 pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-neutral-500 text-sm">© 2026 FlowixPro. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link to="/privacy-policy" className="text-neutral-500 hover:text-neutral-900 text-sm transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-neutral-500 hover:text-neutral-900 text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
