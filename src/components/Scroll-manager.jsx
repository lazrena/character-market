// Scroll-manager.jsx
import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export default function ScrollManager() {
  const location = useLocation();

  const navigationType = useNavigationType();

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace("#", "");
      document.getElementById(sectionId)?.scrollIntoView();

      return;
    }

    if (navigationType === "POP") return;

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location, navigationType]);

  return null;
}
