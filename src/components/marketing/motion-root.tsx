"use client";

import { useEffect } from "react";

/**
 * The only scroll script on the landing page. Elements marked `data-reveal` start visible in
 * the HTML; those still below the fold are hidden here and released as they enter, so the page
 * never depends on JavaScript to show its content. Scrubbed motion lives in landing.css.
 */
export function MotionRoot() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92
    );
    waiting.forEach((el) => el.classList.add("will-reveal"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          // Also release anything already scrolled past, e.g. after an anchor jump.
          if (!isIntersecting && boundingClientRect.top > 0) continue;
          target.classList.add("is-in");
          io.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    waiting.forEach((el) => io.observe(el));

    // Looping demos only run while they are on screen.
    const loops = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) target.classList.toggle("is-playing", isIntersecting);
    });
    document.querySelectorAll("[data-loop]").forEach((el) => loops.observe(el));

    return () => {
      io.disconnect();
      loops.disconnect();
      waiting.forEach((el) => el.classList.remove("will-reveal"));
    };
  }, []);
  return null;
}
