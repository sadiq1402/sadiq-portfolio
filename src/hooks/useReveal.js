import {useEffect} from "react";

// Fades `.rv` elements up as they enter the viewport. Does nothing without
// IntersectionObserver or when the visitor prefers reduced motion.
export const useReveal = () => {
  useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") return undefined;

    const root = document.documentElement;
    root.classList.add("js-rv");

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          // elements already scrolled past (reload mid-page) must not stay hidden
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      {rootMargin: "0px 0px -5% 0px", threshold: 0.06}
    );
    document.querySelectorAll(".rv").forEach(el => io.observe(el));

    return () => {
      io.disconnect();
      root.classList.remove("js-rv");
    };
  }, []);
};
