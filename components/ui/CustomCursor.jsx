"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const wrapperRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const isVisibleRef = useRef(false);
  const hoverModeRef = useRef("default"); // default | pointer | card
  const [cursorText, setCursorText] = useState("");

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!hasFinePointer || prefersReducedMotion) {
      return;
    }

    document.body.classList.add("custom-cursor-active");

    const wrapper = wrapperRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;

    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.22, ease: "power2.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.22, ease: "power2.out" });

    const setVisible = (visible) => {
      if (isVisibleRef.current === visible || !wrapper) return;
      isVisibleRef.current = visible;
      wrapper.style.opacity = visible ? "1" : "0";
    };

    const handleMouseMove = (e) => {
      setVisible(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const specialCard = target.closest("[data-cursor]");
      const interactiveEl = target.closest("a, button, [role='button'], input, textarea, select");

      if (specialCard) {
        const text = specialCard.getAttribute("data-cursor") || "VIEW";
        if (hoverModeRef.current !== `card:${text}`) {
          hoverModeRef.current = `card:${text}`;
          setCursorText(text);
          gsap.to(ring, {
            scale: 2.1,
            backgroundColor: "rgba(199, 255, 74, 0.95)",
            borderColor: "transparent",
            duration: 0.25,
            overwrite: "auto",
          });
          gsap.to(dot, { opacity: 0, duration: 0.15, overwrite: "auto" });
        }
      } else if (interactiveEl) {
        if (hoverModeRef.current !== "pointer") {
          hoverModeRef.current = "pointer";
          setCursorText("");
          gsap.to(ring, {
            scale: 1.45,
            borderColor: "#C7FF4A",
            backgroundColor: "rgba(199, 255, 74, 0.1)",
            duration: 0.2,
            overwrite: "auto",
          });
          gsap.to(dot, { scale: 0.5, opacity: 1, duration: 0.15, overwrite: "auto" });
        }
      } else if (hoverModeRef.current !== "default") {
        hoverModeRef.current = "default";
        setCursorText("");
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(199, 255, 74, 0.4)",
          backgroundColor: "transparent",
          duration: 0.2,
          overwrite: "auto",
        });
        gsap.to(dot, { scale: 1, opacity: 1, duration: 0.15, overwrite: "auto" });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      style={{ opacity: 0 }}
      className="fixed inset-0 pointer-events-none z-[9999] transition-opacity duration-200 hidden md:block"
      aria-hidden="true"
    >
      {/* Central Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-accent pointer-events-none will-change-transform"
      />

      {/* Trailing Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 -ml-[18px] -mt-[18px] rounded-full border border-accent/40 pointer-events-none will-change-transform flex items-center justify-center"
      >
        {cursorText && (
          <span className="text-[9px] font-bold tracking-widest text-black uppercase select-none leading-none">
            {cursorText}
          </span>
        )}
      </div>
    </div>
  );
}
