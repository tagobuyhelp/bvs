import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function ProgramsSection() {
  return (
    <section id="programs" className="relative overflow-hidden border-t border-secondary/10 bg-gradient-to-b from-white to-accent/10">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 opacity-[0.03]">
        <Image
          src="/images/logo-png.png"
          alt=""
          fill
          className="object-contain grayscale"
        />
      </div>
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-heading font-semibold text-darkText sm:text-3xl">
            Programs
          </h2>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <div className="flex flex-col rounded-xl border border-secondary/20 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg">
              <h3 className="text-lg font-semibold text-darkText">
                Free Screening of Children
              </h3>
              <p className="mt-2 flex-1 text-darkText/80">
                A complimentary developmental screening designed to understand your
                child’s strengths and areas of growth before school entry.
              </p>
              <div className="mt-4">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSfVv4N9ZGo-VXzvIYxJbK-WF-6RAuT5VRmovLxqaourc6eNkQ/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg"
                >
                  Register Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="flex flex-col rounded-xl border border-secondary/20 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg">
              <h3 className="text-lg font-semibold text-darkText">
                Readiness Assessment of Children
              </h3>
              <p className="mt-2 flex-1 text-darkText/80">
                A gentle evaluation to determine whether your child is prepared for
                formal schooling.
              </p>
              <div className="mt-4">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSfVv4N9ZGo-VXzvIYxJbK-WF-6RAuT5VRmovLxqaourc6eNkQ/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg"
                >
                  Register Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="flex flex-col rounded-xl border border-secondary/20 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg">
              <h3 className="text-lg font-semibold text-darkText">
                Understanding the Holistic Concept
              </h3>
              <p className="mt-2 flex-1 text-darkText/80">
                An orientation program for parents to understand Blooming Valley
                School’s educational philosophy and approach.
              </p>
              <div className="mt-4">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSfVv4N9ZGo-VXzvIYxJbK-WF-6RAuT5VRmovLxqaourc6eNkQ/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg"
                >
                  Register Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
          <div className="hero-fade-in hero-fade-in-delay relative mx-auto h-64 w-full max-w-xl overflow-hidden rounded-3xl border border-success/30 bg-black shadow-md md:h-80 lg:h-96">
            <video
              src="/videos/class_room.mp4"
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

