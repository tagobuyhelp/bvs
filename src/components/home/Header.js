import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CalendarClock,
  GalleryVerticalEnd,
  Info,
  Phone,
  PhoneCall,
  School,
  Sparkles,
  Trees,
} from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-secondary/20 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-20 w-20 overflow-hidden transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:shadow-lg">
            <Image
              src="/images/logo-png.png"
              alt="Blooming Valley School logo"
              fill
              sizes="48px"
              className="object-contain p-0.5"
              priority
            />
          </div>
          
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-darkText/80 md:flex">
          <Link
            href="/"
            className="group flex items-center gap-1.5 transition-colors duration-200 hover:text-primary"
          >
            <School className="h-4 w-4 text-primary/80 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>Home</span>
          </Link>
          <Link
            href="#about"
            className="group flex items-center gap-1.5 transition-colors duration-200 hover:text-primary"
          >
            <Info className="h-4 w-4 text-primary/80 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>About</span>
          </Link>
          <Link
            href="#pillars"
            className="group flex items-center gap-1.5 transition-colors duration-200 hover:text-primary"
          >
            <Sparkles className="h-4 w-4 text-primary/80 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>Pillars</span>
          </Link>
          <Link
            href="#zones"
            className="group flex items-center gap-1.5 transition-colors duration-200 hover:text-primary"
          >
            <Trees className="h-4 w-4 text-primary/80 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>Zones</span>
          </Link>
          <Link
            href="#programs"
            className="group flex items-center gap-1.5 transition-colors duration-200 hover:text-primary"
          >
            <CalendarClock className="h-4 w-4 text-primary/80 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>Programs</span>
          </Link>
          <Link
            href="#gallery"
            className="group flex items-center gap-1.5 transition-colors duration-200 hover:text-primary"
          >
            <GalleryVerticalEnd className="h-4 w-4 text-primary/80 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>Gallery</span>
          </Link>
          <Link
            href="#contact"
            className="group flex items-center gap-1.5 transition-colors duration-200 hover:text-primary"
          >
            <Phone className="h-4 w-4 text-primary/80 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>Contact</span>
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="https://docs.google.com/forms/d/e/1FAIpQLSfVv4N9ZGo-VXzvIYxJbK-WF-6RAuT5VRmovLxqaourc6eNkQ/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-primary/30 px-4 py-2 text-sm font-medium text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5 hover:shadow-md md:inline-flex"
          >
            <PhoneCall className="h-4 w-4" />
            Enquire
          </Link>
          <Link
            href="https://docs.google.com/forms/d/e/1FAIpQLSfVv4N9ZGo-VXzvIYxJbK-WF-6RAuT5VRmovLxqaourc6eNkQ/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg"
          >
            Book Free Screening
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
