"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Compass, Layers, Sparkles } from "lucide-react";

export default function About() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Headline reveal
      gsap.from(headlineRef.current, {
        scrollTrigger: {
          trigger: headlineRef.current,
          start: "top 92%",
          once: true,
          fastScrollEnd: true,
        },
        y: 24,
        opacity: 0,
        duration: 0.45,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Bio text reveal
      gsap.from(textRef.current, {
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 92%",
          once: true,
          fastScrollEnd: true,
        },
        y: 20,
        opacity: 0,
        duration: 0.45,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Philosophy cards stagger
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 94%",
            once: true,
            fastScrollEnd: true,
          },
          y: 24,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const philosophies = [
    {
      icon: Code2,
      number: "01",
      title: "Clean Architecture",
      desc: "Semantic HTML5, accessible standards, and modular React components.",
    },
    {
      icon: Sparkles,
      number: "02",
      title: "Purposeful Motion",
      desc: "Measured GSAP and Three.js animations that reinforce interface clarity.",
    },
    {
      icon: Layers,
      number: "03",
      title: "Performance & UX",
      desc: "Responsive layouts, consistent typography, and optimized Core Web Vitals.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 sm:py-28 bg-[#0A0A0A] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Decorative background grid and glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono tracking-widest text-text-secondary uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span>Professional Profile</span>
        </div>

        {/* Editorial Headline */}
        <div ref={headlineRef} className="max-w-5xl">
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold tracking-tightest leading-[1.04] text-text-primary uppercase">
            STRUCTURED CODE. <br />
            <span className="text-outline hover:text-accent transition-colors">
              REFINED
            </span>{" "}
            <span className="text-accent underline decoration-accent/30 decoration-2 underline-offset-8">
              INTERFACES.
            </span>
          </h2>
        </div>

        {/* Content Paragraphs & Interactive Abstract Badge */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div ref={textRef} className="lg:col-span-8 space-y-5 text-zinc-300 text-lg font-light leading-relaxed">
            <p className="text-text-primary font-normal text-xl sm:text-2xl leading-relaxed max-w-3xl">
              Frontend developer dedicated to engineering maintainable, accessible, and high-performing web applications.
            </p>
            <ul className="space-y-3 text-base sm:text-[17px]">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span><strong className="text-text-primary font-semibold">Interface Engineering:</strong> Component-driven React, Next.js, and Tailwind CSS architecture.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span><strong className="text-text-primary font-semibold">Interactive Systems:</strong> GSAP ScrollTrigger transitions and real-time Three.js scenes.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span><strong className="text-text-primary font-semibold">Full-Stack Integration:</strong> RESTful APIs, Node.js services, and MongoDB data modeling.</span>
              </li>
            </ul>
          </div>

          {/* Abstract Rotating Graphic Badge */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
              {/* Outer rotating text SVG */}
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full animate-[spin_20s_linear_infinite]"
              >
                <path
                  id="circlePath"
                  d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                  fill="none"
                />
                <text className="text-[10.5px] font-mono tracking-[0.2em] uppercase fill-text-secondary">
                  <textPath href="#circlePath" textLength="455">
                    FRONTEND ENGINEER &bull; WEB ARCHITECTURE &bull; MANEET 2026 &bull;
                  </textPath>
                </text>
              </svg>

              {/* Center icon */}
              <div className="absolute inset-10 rounded-full border border-accent/30 bg-white/[0.02] backdrop-blur-md flex items-center justify-center group shadow-[0_0_25px_rgba(199,255,74,0.12)]">
                <Compass className="w-8 h-8 text-accent group-hover:rotate-45 transition-transform duration-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy Cards Grid */}
        <div
          ref={cardsRef}
          className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {philosophies.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.number}
                className="group relative p-8 rounded-2xl border border-white/[0.08] bg-[#121212]/80 backdrop-blur-md hover:border-accent/40 hover:bg-[#191919] transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-text-muted tracking-widest">
                    PHILOSOPHY // {item.number}
                  </span>
                  <div className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-text-secondary group-hover:text-accent group-hover:border-accent/40 transition-colors">
                    <Icon size={18} />
                  </div>
                </div>

                <h3 className="text-xl font-heading font-bold text-text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-text-secondary text-sm font-light leading-relaxed">
                  {item.desc}
                </p>

                {/* Subtle bottom indicator */}
                <div className="mt-6 w-8 h-[2px] bg-white/10 group-hover:w-full group-hover:bg-accent transition-all duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
