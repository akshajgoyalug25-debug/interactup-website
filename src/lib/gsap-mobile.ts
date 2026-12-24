import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/**
 * Ensures GSAP ScrollTrigger is registered once with mobile-safe resize config,
 * and schedules debounced refreshes for fonts, window load, and orientation changes.
 */
export function initGsapScrollTrigger(): () => void {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    registered = true;
  }

  let active = true;
  let refreshTimer: number | undefined;

  const scheduleRefresh = (delayMs = 120) => {
    if (!active) return;
    if (refreshTimer !== undefined) {
      window.clearTimeout(refreshTimer);
    }
    refreshTimer = window.setTimeout(() => {
      if (active) ScrollTrigger.refresh();
    }, delayMs);
  };

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });
  }

  const onLoad = () => scheduleRefresh(80);
  const onOrientation = () => scheduleRefresh(180);

  window.addEventListener("load", onLoad);
  window.addEventListener("orientationchange", onOrientation);

  return () => {
    active = false;
    if (refreshTimer !== undefined) {
      window.clearTimeout(refreshTimer);
    }
    window.removeEventListener("load", onLoad);
    window.removeEventListener("orientationchange", onOrientation);
  };
}
