import { type ReactNode, useEffect, useState } from "react";
import { type Location, useLocation } from "react-router";
import { RunningDuckling } from "../shared/components/Cygnet";
import "./page-fade.css";

// The page is fully covered at this moment. Half of the time in page-fade.css.
const coveredAfter = 400;

/** When the page changes, it fades out to a baby swan, then the new page fades in. */
export function PageFade({ children }: { children: (location: Location) => ReactNode }) {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const [fade, setFade] = useState(0);
  const changing = location.pathname !== shown.pathname;

  useEffect(() => {
    if (!changing) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(location);
      return;
    }
    setFade((count) => count + 1);
    const timer = setTimeout(() => setShown(location), coveredAfter);
    return () => clearTimeout(timer);
  }, [location, changing]);

  // The next page starts at its top, not where the last one was.
  useEffect(() => {
    if (!shown.hash) window.scrollTo(0, 0);
  }, [shown.pathname]);

  return (
    <>
      {children(changing ? shown : location)}
      {fade > 0 && (
        // A new key starts the fade again when the page changes during a fade.
        <div key={fade} className="page-fade" aria-hidden="true" onAnimationEnd={() => setFade(0)}>
          <RunningDuckling />
        </div>
      )}
    </>
  );
}
