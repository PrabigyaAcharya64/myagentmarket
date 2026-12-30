"use client";

import { useEffect } from "react";

/** Fades in every [data-reveal] element that starts below the screen. */
export function RevealOnScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-reveal", "shown");
        observer.unobserve(target);
      }
    });

    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top < innerHeight) continue;
      element.setAttribute("data-reveal", "hidden");
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
