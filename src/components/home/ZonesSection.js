"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Droplets, Mountain, Palette, Smile, Trees } from "lucide-react";

export default function ZonesSection() {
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
      id="zones"
      ref={sectionRef}
      className={`relative overflow-hidden border-t border-secondary/10 bg-gradient-to-b from-white via-accent/5 to-white transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-10"
        style={{
          backgroundImage:
            'url("/images/blooming-valley-forest-walkway-zone.jpeg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div
          className={`mx-auto max-w-3xl text-center transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: isVisible ? "0.05s" : "0s" }}
        >
          <div className="mb-6 flex justify-center">
            <svg
              viewBox="0 0 160 80"
              className={`h-20 w-44 text-primary/80 transition-all duration-700 ease-out ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="zones-gradient"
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
                width="30"
                height="24"
                rx="4"
                fill="url(#zones-gradient)"
              />
              <rect
                x="45"
                y="30"
                width="30"
                height="34"
                rx="4"
                fill="url(#zones-gradient)"
              />
              <rect
                x="80"
                y="35"
                width="30"
                height="29"
                rx="4"
                fill="url(#zones-gradient)"
              />
              <rect
                x="115"
                y="25"
                width="30"
                height="39"
                rx="4"
                fill="url(#zones-gradient)"
              />
              <path
                d="M12 60h131"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.7"
              />
              <circle cx="25" cy="36" r="2.5" fill="#ffffff" opacity="0.9" />
              <circle cx="64" cy="26" r="2.5" fill="#ffffff" opacity="0.9" />
              <circle cx="98" cy="29" r="2.5" fill="#ffffff" opacity="0.9" />
              <circle cx="132" cy="21" r="2.5" fill="#ffffff" opacity="0.9" />
            </svg>
          </div>
          <h2 className="text-2xl font-heading font-semibold text-darkText sm:text-3xl">
            Our Experiential Zones
          </h2>
        </div>
        <div className="mt-10 flex gap-6 overflow-x-auto pb-8 lg:grid lg:grid-cols-3 lg:pb-0">
          <div
            className={`group flex w-[280px] flex-shrink-0 flex-col overflow-hidden rounded-2xl border border-success/30 bg-white transition-all duration-700 ease-out hover:-translate-y-1 hover:border-success/60 hover:shadow-lg sm:w-[320px] lg:w-full ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.1s" : "0s" }}
          >
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src="/images/blooming-valley-forest-walkway-zone.jpeg"
                alt="Forest Zone"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-success/15 text-success-700">
                <Trees
                  className="h-5 w-5"
                  aria-hidden="true"
                  focusable="false"
                />
              </div>
              <h3 className="text-lg font-semibold text-darkText">Forest Zone</h3>
              <p className="mt-2 text-sm text-darkText/80">
                Encourages observation, curiosity, storytelling, and nature exploration.
              </p>
            </div>
          </div>
          <div
            className={`group flex w-[280px] flex-shrink-0 flex-col overflow-hidden rounded-2xl border border-accent/30 bg-white transition-all duration-700 ease-out hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg sm:w-[320px] lg:w-full ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.16s" : "0s" }}
          >
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src="/images/desert-zone.jpeg"
                alt="Desert Zone"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Mountain
                  className="h-5 w-5"
                  aria-hidden="true"
                  focusable="false"
                />
              </div>
              <h3 className="text-lg font-semibold text-darkText">Desert Zone</h3>
              <p className="mt-2 text-sm text-darkText/80">
                Supports sensory play, creativity, and hands-on discovery.
              </p>
            </div>
          </div>
          <div
            className={`group flex w-[280px] flex-shrink-0 flex-col overflow-hidden rounded-2xl border border-info/30 bg-white transition-all duration-700 ease-out hover:-translate-y-1 hover:border-info/60 hover:shadow-lg sm:w-[320px] lg:w-full ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.22s" : "0s" }}
          >
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src="/images/blooming-valley-holistic-learning-morality.jpeg"
                alt="Aquatic Zone"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-info/15 text-info-700">
                <Droplets
                  className="h-5 w-5"
                  aria-hidden="true"
                  focusable="false"
                />
              </div>
              <h3 className="text-lg font-semibold text-darkText">Aquatic Zone</h3>
              <p className="mt-2 text-sm text-darkText/80">
                Introduces water exploration and early scientific understanding.
              </p>
            </div>
          </div>
          <div
            className={`group flex w-[280px] flex-shrink-0 flex-col overflow-hidden rounded-2xl border border-secondary/30 bg-white transition-all duration-700 ease-out hover:-translate-y-1 hover:border-secondary/60 hover:shadow-lg sm:w-[320px] lg:w-full ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.28s" : "0s" }}
          >
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src="/images/blooming-valley-forest-walkway-zone.jpeg"
                alt="Clay Zone"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary/15 text-secondary-700">
                <Palette
                  className="h-5 w-5"
                  aria-hidden="true"
                  focusable="false"
                />
              </div>
              <h3 className="text-lg font-semibold text-darkText">Clay Zone</h3>
              <p className="mt-2 text-sm text-darkText/80">
                Builds fine motor skills, imagination, and artistic expression.
              </p>
            </div>
          </div>
          <div
            className={`group flex w-[280px] flex-shrink-0 flex-col overflow-hidden rounded-2xl border border-primary/30 bg-white transition-all duration-700 ease-out hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg sm:w-[320px] lg:col-span-2 lg:w-full ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isVisible ? "0.34s" : "0s" }}
          >
            <div className="relative h-48 w-full overflow-hidden lg:h-64">
              <Image
                src="/images/fun-zone.jpeg"
                alt="Fun Zone"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Smile
                  className="h-5 w-5"
                  aria-hidden="true"
                  focusable="false"
                />
              </div>
              <h3 className="text-lg font-semibold text-darkText">Fun Zone</h3>
              <p className="mt-2 text-sm text-darkText/80">
                Promotes physical strength, coordination, and social interaction.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
