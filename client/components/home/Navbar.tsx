import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LANDING_CONTAINER } from "./layout";

const NAV_ITEMS = [
  { name: "Home", path: "/" },
  { name: "Product", path: "/product" },
  { name: "Template", path: "/template" },
  { name: "Services", path: "/services" },
  { name: "Resources", path: "/resources" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className={`${LANDING_CONTAINER} flex items-center justify-between h-14 sm:h-16 lg:h-[72px]`}>
        <Link to="/">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/a23c31422abf5acaf5b4af18024ee40d553385e1?width=310"
            alt="FlowixPro Logo"
            className="h-7 sm:h-8 w-auto max-w-[120px] sm:max-w-[150px]"
          />
        </Link>

        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`py-1 font-nunito text-base xl:text-[17px] font-semibold transition-colors duration-200 ${
                  isActive ? "text-[#1698AC]" : "text-neutral-600 hover:text-[#1698AC]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-1">
          <Link
            to="/coming-soon"
            className="px-4 xl:px-6 py-2.5 xl:py-3 font-semibold text-base xl:text-[17px] text-neutral-700 rounded-xl hover:bg-gray-50 transition-colors font-poppins text-center"
          >
            Login
          </Link>
          <Link
            to="/coming-soon"
            className="px-4 xl:px-6 py-2.5 xl:py-3 font-semibold text-base xl:text-[17px] text-white bg-brand-primary rounded-xl hover:bg-brand-primary/90 transition-colors font-poppins text-center"
          >
            Get Started
          </Link>
        </div>

        <button
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-0.5 bg-neutral-700 mb-1" />
          <div className="w-5 h-0.5 bg-neutral-700 mb-1" />
          <div className="w-5 h-0.5 bg-neutral-700" />
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 sm:px-6 py-4 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-2 rounded-lg font-nunito text-[17px] transition-all duration-150 ${
                  isActive
                    ? "text-[#1698AC] bg-[#F0FDFF] font-bold"
                    : "text-neutral-700 hover:text-[#1698AC] font-semibold"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          <div className="flex gap-3 pt-2">
            <Link
              to="/coming-soon"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center py-3 font-semibold text-neutral-700 border border-neutral-300 rounded-xl font-poppins"
            >
              Login
            </Link>
            <Link
              to="/coming-soon"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center py-3 font-semibold text-white bg-brand-primary rounded-xl font-poppins"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
