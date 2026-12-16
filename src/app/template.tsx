"use client";

import { useEffect, useRef } from "react";
import { animate } from "motion/mini";

export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    const running = new Set<ReturnType<typeof animate>>();
    function reveal(node: Element, delay: number, rise: number) {
      const controls = animate(node, {
        opacity: [0, 1], transform: ["translateY(" + rise + "px)", "translateY(0)"],
      }, { delay, duration: 0.62, ease: [0.16, 1, 0.3, 1] });
      running.add(controls);
      controls.then(() => running.delete(controls));
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.top < 0 || entry.target.matches(":focus-within")) continue;
        reveal(entry.target, 0, 22);
        entry.target.querySelectorAll("[data-step], .bio p, .steps > div, .flow li")
          .forEach((el, i) => reveal(el, 0.045 * i, 14));
      }
    });
    root.querySelectorAll("[data-reveal], .work-info, .next-project").forEach(el => {
      if (el.getBoundingClientRect().top >= innerHeight) observer.observe(el);
    });
    function stop() {
      observer.disconnect();
      running.forEach(animation => animation.cancel());
      running.clear();
    }
    preference.addEventListener("change", stop, { once: true });
    return () => {
      preference.removeEventListener("change", stop);
      stop();
    };
  }, []);
  return <div ref={ref} className="page">{children}</div>;
}
