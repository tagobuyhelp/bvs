import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";

export default function AdmissionsSection() {
  return (
    <section id="admissions" className="relative overflow-hidden border-t border-secondary/10 bg-gradient-to-b from-white to-success/5">
      <div className="pointer-events-none absolute -bottom-12 -right-12 -z-10 h-64 w-64 opacity-[0.05]">
        <Image
          src="/images/logo-png.png"
          alt=""
          fill
          className="object-contain grayscale"
        />
      </div>
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white/40 p-8 text-center backdrop-blur-sm sm:p-12">
          <h2 className="text-2xl font-heading font-semibold text-darkText sm:text-3xl">
            Admissions
          </h2>
          <p className="mt-4 text-darkText/80">
            Admissions are open. We welcome parents seeking a child-centered,
            holistic learning environment where children grow with confidence and joy.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfVv4N9ZGo-VXzvIYxJbK-WF-6RAuT5VRmovLxqaourc6eNkQ/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-6 py-2.5 text-sm font-medium text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5 hover:shadow-md"
            >
              <MapPin className="h-4 w-4" />
              Book Campus Visit
            </a>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfVv4N9ZGo-VXzvIYxJbK-WF-6RAuT5VRmovLxqaourc6eNkQ/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg"
            >
              Book Free Screening
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

