import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop – ensures the window scrolls to the top whenever the route changes.
 * It should be placed inside <BrowserRouter> but outside of <Routes>.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to the top-left corner whenever the pathname changes.
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [pathname]);

  // This component does not render any visible UI.
  return null;
}
