import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const revealSelector = [
  "main section",
  "main article",
  "main a.group",
  "main div.group",
].join(",");

function getRevealDelay(element: HTMLElement) {
  if (element.tagName.toLowerCase() === "section") {
    return 0;
  }

  const parent = element.parentElement;
  if (!parent) {
    return 0;
  }

  const siblings = Array.from(parent.children).filter((child) =>
    child.matches("article, a.group, div.group"),
  );
  const index = Math.max(0, siblings.indexOf(element));

  return Math.min(index, 5) * 70;
}

function PublicScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const root = document.querySelector("main");

    if (!root || prefersReducedMotion) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.12,
      },
    );

    const prepareElements = () => {
      const elements = Array.from(
        root.querySelectorAll<HTMLElement>(revealSelector),
      );

      elements.forEach((element) => {
        if (element.closest("[data-no-scroll-reveal]")) {
          return;
        }

        element.classList.add("scroll-reveal");
        element.style.setProperty(
          "--reveal-delay",
          `${getRevealDelay(element)}ms`,
        );
        observer.observe(element);
      });
    };

    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(prepareElements);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}

export default PublicScrollReveal;
