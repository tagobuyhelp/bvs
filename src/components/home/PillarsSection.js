"use client";

import { useEffect, useRef, useState } from "react";
import { Brain, HeartHandshake, Leaf, Lightbulb, Sparkles } from "lucide-react";

export default function PillarsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) {
      return;
    }

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="pillars"
      ref={sectionRef}
      className={`relative overflow-hidden border-t border-secondary/10 bg-success/5 transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-5"
        style={{
          backgroundImage:
            'url("/images/blooming-valley-holistic-learning-morality.jpeg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div
          className={`mx-auto max-w-3xl rounded-3xl bg-white/40 p-8 text-center backdrop-blur-sm transition-all duration-700 ease-out sm:p-12 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: isVisible ? "0.05s" : "0s" }}
        >
          <div className="mb-6 flex justify-center">
            <svg
              viewBox="0 0 140 80"
              className={`h-20 w-40 text-primary/80 transition-all duration-700 ease-out ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="pillars-gradient"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <rect
                x="10"
                y="40"
                width="20"
                height="26"
                rx="3"
                fill="url(#pillars-gradient)"
              />
              <rect
                x="35"
                y="32"
                width="20"
                height="34"
                rx="3"
                fill="url(#pillars-gradient)"
              />
              <rect
                x="60"
                y="24"
                width="20"
                height="42"
                rx="3"
                fill="url(#pillars-gradient)"
              />
              <rect
                x="85"
                y="32"
                width="20"
                height="34"
                rx="3"
                fill="url(#pillars-gradient)"
              />
              <rect
                x="110"
                y="40"
                width="20"
                height="26"
                rx="3"
                fill="url(#pillars-gradient)"
              />
              <path
                d="M15 40c12-10 24-15 40-15s28 5 40 15"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.85"
              />
              <circle cx="40" cy="30" r="3" fill="#ffffff" opacity="0.9" />
              <circle cx="80" cy="30" r="3" fill="#ffffff" opacity="0.9" />
            </svg>
          </div>
          <h2 className="text-2xl font-heading font-semibold text-darkText sm:text-3xl">
            The 5 Pillars of Blooming Valley
          </h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div
            className={`group rounded-xl border border-secondary/20 bg-white p-6 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.1s" : "0s" }}
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Sparkles
                className="h-5 w-5"
                aria-hidden="true"
                focusable="false"
              />
            </div>
            <h3 className="text-lg font-semibold text-darkText">Monotheism</h3>
            <p className="mt-2 text-darkText/80">
              Believing in one Creator and living with gratitude.
            </p>
          </div>
          <div
            className={`group rounded-xl border border-secondary/20 bg-white p-6 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.16s" : "0s" }}
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <HeartHandshake
                className="h-5 w-5"
                aria-hidden="true"
                focusable="false"
              />
            </div>
            <h3 className="text-lg font-semibold text-darkText">Morality</h3>
            <p className="mt-2 text-darkText/80">
              Doing the right thing even when unseen.
            </p>
          </div>
          <div
            className={`group rounded-xl border border-secondary/20 bg-white p-6 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.2s" : "0s" }}
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Lightbulb
                className="h-5 w-5"
                aria-hidden="true"
                focusable="false"
              />
            </div>
            <h3 className="text-lg font-semibold text-darkText">Psychology</h3>
            <p className="mt-2 text-darkText/80">
              Understanding emotions, relationships, and self-awareness.
            </p>
          </div>
          <div
            className={`group rounded-xl border border-secondary/20 bg-white p-6 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.24s" : "0s" }}
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-info/10 text-info-700">
              <Brain className="h-5 w-5" aria-hidden="true" focusable="false" />
            </div>
            <h3 className="text-lg font-semibold text-darkText">
              Cognitive Growth
            </h3>
            <p className="mt-2 text-darkText/80">
              Developing thinking, reasoning, and problem-solving abilities.
            </p>
          </div>
          <div
            className={`group rounded-xl border border-secondary/20 bg-white p-6 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg md:col-span-2 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.28s" : "0s" }}
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-success/10 text-success-700">
              <Leaf className="h-5 w-5" aria-hidden="true" focusable="false" />
            </div>
            <h3 className="text-lg font-semibold text-darkText">
              Nature-Based Learning
            </h3>
            <p className="mt-2 text-darkText/80">
              Learning through direct interaction with nature.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
