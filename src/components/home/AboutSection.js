 "use client";

import { useEffect, useRef, useState } from "react";
import {
  Baby,
  Brain,
  GraduationCap,
  Heart,
  HeartHandshake,
  Leaf,
  Lightbulb,
  Scale,
  Sparkles,
} from "lucide-react";

export default function AboutSection() {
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
      id="about"
      ref={sectionRef}
      className={`relative overflow-hidden border-t border-secondary/10 bg-gradient-to-b from-white via-success/5 to-white transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-10"
        style={{
          backgroundImage:
            'url("/images/blooming-valley-garden-learning-space.jpeg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div
          className={`mx-auto max-w-3xl rounded-3xl bg-white/60 p-8 text-center backdrop-blur-sm transition-all duration-700 ease-out sm:p-12 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: isVisible ? "0.05s" : "0s" }}
        >
          <div className="mb-6 flex justify-center">
            <svg
              viewBox="0 0 120 120"
              className={`h-24 w-24 text-primary/80 transition-all duration-700 ease-out ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="about-orbit"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="url(#about-orbit)"
                stroke="currentColor"
                strokeWidth="1.5"
                opacity="0.9"
              />
              <path
                d="M30 70c12-18 24-26 30-26s18 8 30 26"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.8"
              />
              <circle cx="42" cy="54" r="3" fill="#ffffff" opacity="0.9" />
              <circle cx="78" cy="54" r="3" fill="#ffffff" opacity="0.9" />
              <path
                d="M52 80h16"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.9"
              />
              <Sparkles
                className="h-4 w-4"
                aria-hidden="true"
                style={{ transform: "translate(82px, 26px)" }}
              />
            </svg>
          </div>
          <h2 className="text-2xl font-heading font-semibold text-darkText sm:text-3xl">
            Our Mission & Vision
          </h2>
          <p className="mt-4 text-darkText/80">
            At Blooming Valley School, we believe every child is a seed of infinite
            potential—ready to bloom when nurtured with care, wisdom, and wonder. Our
            campus is a sanctuary for holistic learning where education flows
            naturally through experiences, values, emotions, and intellect.
          </p>
          <p className="mt-4 text-darkText/80">
            We provide a safe, joyful, and inspiring environment where children
            learn by exploring, questioning, creating, and connecting with the world
            around them.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className={`group rounded-2xl border border-success/30 bg-white/80 p-6 shadow-sm transition-all duration-700 ease-out hover:-translate-y-1 hover:border-success/60 hover:bg-success/5 hover:shadow-lg ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.12s" : "0s" }}
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-success/15 text-success-700">
              <Leaf
                className="h-5 w-5"
                aria-hidden="true"
                focusable="false"
              />
            </div>
            <h3 className="text-lg font-semibold text-darkText">
              Rooted in Nature
            </h3>
            <p className="mt-2 text-sm text-darkText/80">
              Learning in harmony with the natural world to foster environmental
              consciousness.
            </p>
          </div>
          <div
            className={`group rounded-2xl border border-primary/30 bg-white/80 p-6 shadow-sm transition-all duration-700 ease-out hover:-translate-y-1 hover:border-primary/60 hover:bg-primary/5 hover:shadow-lg ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.18s" : "0s" }}
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Scale
                className="h-5 w-5"
                aria-hidden="true"
                focusable="false"
              />
            </div>
            <h3 className="text-lg font-semibold text-darkText">
              Guided by Values
            </h3>
            <p className="mt-2 text-sm text-darkText/80">
              Instilling integrity, respect, and responsibility as core pillars of
              character.
            </p>
          </div>
          <div
            className={`group rounded-2xl border border-accent/30 bg-white/80 p-6 shadow-sm transition-all duration-700 ease-out hover:-translate-y-1 hover:border-accent/60 hover:bg-accent/5 hover:shadow-lg ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.24s" : "0s" }}
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Heart
                className="h-5 w-5"
                aria-hidden="true"
                focusable="false"
              />
            </div>
            <h3 className="text-lg font-semibold text-darkText">
              Emotional Well-being
            </h3>
            <p className="mt-2 text-sm text-darkText/80">
              Prioritizing emotional intelligence and mental health in early childhood.
            </p>
          </div>
          <div
            className={`group rounded-2xl border border-info/30 bg-white/80 p-6 shadow-sm transition-all duration-700 ease-out hover:-translate-y-1 hover:border-info/60 hover:bg-info/5 hover:shadow-lg ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.3s" : "0s" }}
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-info/15 text-info-700">
              <Brain
                className="h-5 w-5"
                aria-hidden="true"
                focusable="false"
              />
            </div>
            <h3 className="text-lg font-semibold text-darkText">
              Cognitive Growth
            </h3>
            <p className="mt-2 text-sm text-darkText/80">
              Nurturing critical thinking, curiosity, and intellectual development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
