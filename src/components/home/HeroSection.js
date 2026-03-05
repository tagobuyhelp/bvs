import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="bg-gradient-to-b from-success/10 via-white to-white"
    >
      <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center gap-8 px-6 py-10 md:flex-row md:py-14">

        <div className="flex-1 text-center md:text-left">
          <div className="hero-fade-in mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold tracking-wide text-primary">
            Blooming Valley School
          </div>
          <h1 className="hero-fade-in text-4xl font-heading font-bold leading-tight text-darkText sm:text-5xl lg:text-6xl">
            Blooming Minds, <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Rooted in Nature
            </span>
          </h1>
          <p className="hero-fade-in hero-fade-in-delay mt-6 text-lg font-medium text-darkText/80 sm:text-xl">
            A Concept School with Nature-Based, Activity-Driven Classrooms
            where children grow intellectually, emotionally, socially, and
            morally.
          </p>
          <div className="hero-fade-in hero-fade-in-delay-2 mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <Link
              href="https://docs.google.com/forms/d/e/1FAIpQLSfVv4N9ZGo-VXzvIYxJbK-WF-6RAuT5VRmovLxqaourc6eNkQ/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg"
            >
              Book Free Screening
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#zones"
              className="inline-flex items-center gap-2 rounded-full border border-secondary/40 px-6 py-2.5 text-sm font-medium text-darkText transition-all duration-200 hover:-translate-y-0.5 hover:border-success/60 hover:bg-success/10 hover:text-primary"
            >
              <Sparkles className="h-4 w-4 text-primary/80" />
              Explore Experiential Zones
            </Link>
          </div>
        </div>
        <div className="flex-1">
          <div className="hero-fade-in hero-fade-in-delay-2 relative mx-auto h-64 w-full max-w-xl overflow-hidden rounded-3xl border border-success/30 bg-black shadow-md md:h-80 lg:h-96">
            <video
              src="/videos/intro.mp4"
              className="h-full w-full object-cover"
              autoPlay
              loop
              muted
              playsInline
              controls
            />
          </div>
        </div>
      </div>
    </section>
  );
}

